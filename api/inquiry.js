import { brevo, market, esc, isEmail, ids } from './_brevo.js';
import { leadRef, leadEmail } from './_leadmail.js';

// POST /api/inquiry  -> Brevo contact (inquiry list) + broker notification + guest confirmation.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true }); // honeypot
  const finder = d.form === 'yacht finder'; // short form: phone optional
  const phoneOk = /^\d{7,}$/.test(String(d.phone || '').replace(/\D/g, ''));
  if (!isEmail(d.email) || !d.name || !(phoneOk || (finder && !d.phone)) || d.consent !== 'yes') return res.status(400).json({ ok: false, error: 'invalid' });
  const m = market(d.tz);
  try {
    await brevo('/contacts', {
      email: d.email, updateEnabled: true,
      attributes: { FIRSTNAME: String(d.name).split(' ')[0], LASTNAME: String(d.name).split(' ').slice(1).join(' '), SMS: (finder ? (/^\+\d/.test(String(d.phone || '')) ? d.phone : undefined) : d.phone) || undefined, MARKET: m, TIMEZONE: d.tz, STAGE: 'Inquiry', INTEREST: d.style || (finder ? 'Three-yacht shortlist' : undefined), DESTINATION: d.destination },
      listIds: ids(process.env.BREVO_LIST_INQUIRY),
    });
    const ref = leadRef();
    const site = process.env.SITE_URL || 'https://yachtsngulets.com';
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const ua = String(req.headers['user-agent'] || '').slice(0, 300);
    const sender = { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' };
    await brevo('/smtp/email', {
      sender, to: String(process.env.BROKER_EMAIL || '').split(',').map((e) => e.trim()).filter(isEmail).map((email) => ({ email })), replyTo: { email: d.email, name: d.name },
      subject: `New request ${ref} from ${d.page_title ? String(d.page_title).split(' | ')[0] : d.page_id || 'the website'} · ${d.name} (${m}${d.lang === 'tr' ? ', TR' : ''})`,
      htmlContent: leadEmail(d, { ref, site, market: m, ip, ua }),
    });
    const first = esc(String(d.name).split(' ')[0]);
    const tr = d.lang === 'tr';
    await brevo('/smtp/email', {
      sender, to: [{ email: d.email, name: d.name }],
      subject: finder
        ? (tr ? 'Üç yatınızı seçmeye başladık' : 'Your three hand-picked yachts are on their way')
        : (tr ? 'Talebinizi aldık. Yat önerileriniz yolda.' : 'We have your request. Your shortlist is on its way.'),
      htmlContent: finder
        ? (tr
          ? `<p>Merhaba ${first},</p><p>Teşekkür ederiz. Danışmanınız ${esc(d.when || 'seçtiğiniz dönem')} için ${esc(d.guests || 'grubunuza')} uygun üç yatı şimdiden seçmeye başladı. Önerileri, her yat için dürüst notlarla birlikte 24 saat içinde göndereceğiz.</p><p>Eklemek istediğiniz bir şey olursa (özel bir gün, tercih ettiğiniz liman, beslenme tercihleri) bu e-postayı yanıtlamanız yeterli.</p><p>Sevgiyle,<br>Mirya Yachting ekibi</p>`
          : `<p>Dear ${first},</p><p>Thank you. Your broker is already looking through the fleet for ${esc(d.when || 'your dates')}, ${esc(d.guests || 'your group')}, and will send you three hand-picked yachts with candid notes on each within 24 hours.</p><p>If there is anything we should know (a special occasion, a favorite harbor, dietary preferences), simply reply to this email.</p><p>Warm regards,<br>The Mirya Yachting team</p>`)
        : tr
        ? `<p>Merhaba ${first},</p><p>Bize ulaştığınız için teşekkür ederiz. Talebiniz danışmanınızda; size özel yat önerilerini 24 saat içinde, çoğu zaman daha önce göndereceğiz.</p><p>Aklınıza bir şey gelirse bu e-postayı yanıtlamanız yeterli.</p><p>Sevgiyle,<br>Mirya Yachting ekibi</p>`
        : `<p>Dear ${first},</p><p>Thank you for reaching out. Your request is already with your broker, and you can expect a tailored shortlist of yachts within 24 hours, usually sooner.</p><p>If anything comes to mind in the meantime, simply reply to this email.</p><p>Warm regards,<br>The Mirya Yachting team</p>`,
    });
    if (d.newsletter === 'yes' && process.env.BREVO_DOI_TEMPLATE_ID) {
      await brevo('/contacts/doubleOptinConfirmation', { email: d.email, includeListIds: ids(process.env.BREVO_LIST_NEWSLETTER), templateId: Number(process.env.BREVO_DOI_TEMPLATE_ID), redirectionUrl: `${process.env.SITE_URL || 'https://yachtsngulets.com'}${d.lang === 'tr' ? '/tr/tesekkurler/' : '/thank-you/'}` });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
