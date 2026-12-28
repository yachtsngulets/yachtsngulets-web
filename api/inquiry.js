import { brevo, market, esc, isEmail, ids } from './_brevo.js';
import { leadRef, leadEmail } from './_leadmail.js';
import { leadTag } from './_stats.js';

async function optional(step, run) {
  try { await run(); } catch (e) { console.error(`inquiry: ${step} failed`, e); }
}

// Brevo rejects the whole contact when the phone number is invalid or already belongs to another contact,
// so a rejected contact is saved again without the number (the number is in the broker email anyway).
async function saveContact(d, m) {
  const name = String(d.name).split(' ');
  const contact = (extra) => ({
    email: d.email, updateEnabled: true,
    attributes: { FIRSTNAME: name[0], LASTNAME: name.slice(1).join(' '), MARKET: m, TIMEZONE: d.tz, STAGE: 'Inquiry', INTEREST: d.form === 'yacht sale' ? 'Buying a yacht' : d.style || (d.form === 'yacht finder' ? 'Three-yacht shortlist' : undefined), DESTINATION: d.destination, ...extra },
    listIds: ids(process.env.BREVO_LIST_INQUIRY),
  });
  if (!d.phone) return brevo('/contacts', contact());
  try { return await brevo('/contacts', contact({ SMS: d.phone })); } catch { return brevo('/contacts', contact()); }
}

// POST /api/inquiry  -> broker notification + Brevo contact (inquiry list) + guest confirmation.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true }); // honeypot
  // The full quote form always sends a "phone" key and requires it; the short forms on yacht, region and guide pages have no phone field.
  // The yacht finder has an optional WhatsApp field: blank is fine, a number must look like one.
  const finder = d.form === 'yacht finder';
  // So does the yachts-for-sale form.
  const sale = d.form === 'yacht sale';
  const phoneOk = !('phone' in d) || ((finder || sale) && !String(d.phone || '').trim()) || String(d.phone || '').replace(/\D/g, '').length >= 7;
  if (!isEmail(d.email) || !d.name || !phoneOk || d.consent !== 'yes') return res.status(400).json({ ok: false, error: 'invalid' });
  const m = market(d.tz);
  try {
    // 1. The broker email comes first: it is the lead itself, so nothing else may stop it.
    const ref = leadRef();
    const site = process.env.SITE_URL || 'https://yachtsngulets.com';
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const ua = String(req.headers['user-agent'] || '').slice(0, 300);
    const sender = { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' };
    const lead = {
      sender, to: String(process.env.BROKER_EMAIL || '').split(',').map((e) => e.trim()).filter(isEmail).map((email) => ({ email })), replyTo: { email: d.email, name: d.name },
      subject: `New request ${ref} from ${d.page_title ? String(d.page_title).split(' | ')[0] : d.page_id || 'the website'} · ${d.name} (${m}${d.lang === 'tr' ? ', TR' : ''})`,
      htmlContent: leadEmail(d, { ref, site, market: m, ip, ua }),
    };
    // The tag feeds the lead report (/api/stats). If Brevo ever refuses it, the lead still goes out without it.
    try { await brevo('/smtp/email', { ...lead, tags: [leadTag(d)] }); } catch (e) {
      if (!/ 400:/.test(e.message)) throw e;
      console.error('inquiry: tag refused', e);
      await brevo('/smtp/email', lead);
    }
    // 2. Everything below is secondary. A failure is logged, and the guest still sees a successful request.
    await optional('contact', () => saveContact(d, m));
    const first = esc(String(d.name).split(' ')[0]);
    const tr = d.lang === 'tr';
    await optional('guest confirmation', () => brevo('/smtp/email', {
      sender, to: [{ email: d.email, name: d.name }],
      subject: sale
        ? (tr ? 'Satılık tekne talebinizi aldık' : 'We have your enquiry about a yacht for sale')
        : finder
        ? (tr ? 'Üç yatınızı seçmeye başladık' : 'Your three hand-picked yachts are on their way')
        : (tr ? 'Talebinizi aldık. Yat önerileriniz yolda.' : 'We have your request. Your shortlist is on its way.'),
      htmlContent: sale
        ? (tr
          ? `<p>Merhaba ${first},</p><p>Teşekkür ederiz. ${d.yacht ? `<b>${esc(d.yacht)}</b> numaralı tekne hakkındaki` : 'Satılık tekne'} talebiniz bize ulaştı. 24 saat içinde size kişisel olarak yanıt vereceğiz.</p><p>Boy, bütçe veya kullanım amacı gibi eklemek istediğiniz bir şey olursa bu e-postayı yanıtlamanız yeterli.</p><p>Sevgiyle,<br>Mirya Yachting ekibi</p>`
          : `<p>Dear ${first},</p><p>Thank you. We have your enquiry about ${d.yacht ? `the yacht with reference <b>${esc(d.yacht)}</b>` : 'buying a yacht'}, and you will hear from us personally within 24 hours.</p><p>If you would like to add anything, such as size, budget or how you plan to use her, simply reply to this email.</p><p>Warm regards,<br>The Mirya Yachting team</p>`)
        : finder
        ? (tr
          ? `<p>Merhaba ${first},</p><p>Teşekkür ederiz. Danışmanınız ${esc(d.when || 'seçtiğiniz dönem')} için ${esc(d.guests || 'grubunuza')} uygun üç yatı şimdiden seçmeye başladı. Önerileri, her yat için dürüst notlarla birlikte 24 saat içinde göndereceğiz.</p><p>Eklemek istediğiniz bir şey olursa (özel bir gün, tercih ettiğiniz liman, beslenme tercihleri) bu e-postayı yanıtlamanız yeterli.</p><p>Sevgiyle,<br>Mirya Yachting ekibi</p>`
          : `<p>Dear ${first},</p><p>Thank you. Your broker is already looking through the fleet for ${esc(d.when || 'your dates')}, ${esc(d.guests || 'your group')}, and will send you three hand-picked yachts with candid notes on each within 24 hours.</p><p>If there is anything we should know (a special occasion, a favorite harbor, dietary preferences), simply reply to this email.</p><p>Warm regards,<br>The Mirya Yachting team</p>`)
        : tr
        ? `<p>Merhaba ${first},</p><p>Bize ulaştığınız için teşekkür ederiz. Talebiniz danışmanınızda; size özel yat önerilerini 24 saat içinde, çoğu zaman daha önce göndereceğiz.</p><p>Aklınıza bir şey gelirse bu e-postayı yanıtlamanız yeterli.</p><p>Sevgiyle,<br>Mirya Yachting ekibi</p>`
        : `<p>Dear ${first},</p><p>Thank you for reaching out. Your request is already with your broker, and you can expect a tailored shortlist of yachts within 24 hours, usually sooner.</p><p>If anything comes to mind in the meantime, simply reply to this email.</p><p>Warm regards,<br>The Mirya Yachting team</p>`,
    }));
    if (d.newsletter === 'yes' && process.env.BREVO_DOI_TEMPLATE_ID) {
      await optional('newsletter opt-in', () => brevo('/contacts/doubleOptinConfirmation', { email: d.email, includeListIds: ids(process.env.BREVO_LIST_NEWSLETTER), templateId: Number(process.env.BREVO_DOI_TEMPLATE_ID), redirectionUrl: `${process.env.SITE_URL || 'https://yachtsngulets.com'}${d.lang === 'tr' ? '/tr/tesekkurler/' : '/thank-you/'}` }));
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
