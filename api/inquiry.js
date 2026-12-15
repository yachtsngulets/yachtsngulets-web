import { brevo, market, esc, isEmail, ids } from './_brevo.js';

// POST /api/inquiry  -> Brevo contact (inquiry list) + broker notification + guest confirmation.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true }); // honeypot
  if (!isEmail(d.email) || !d.name || d.consent !== 'yes') return res.status(400).json({ ok: false, error: 'invalid' });
  const m = market(d.tz);
  try {
    await brevo('/contacts', {
      email: d.email, updateEnabled: true,
      attributes: { FIRSTNAME: String(d.name).split(' ')[0], LASTNAME: String(d.name).split(' ').slice(1).join(' '), SMS: d.phone || undefined, MARKET: m, TIMEZONE: d.tz, STAGE: 'Inquiry', INTEREST: d.style, DESTINATION: d.destination },
      listIds: ids(process.env.BREVO_LIST_INQUIRY),
    });
    const rows = ['destination', 'start', 'flexible', 'nights', 'yacht', 'adults', 'children', 'style', 'budget', 'message', 'name', 'email', 'phone', 'country', 'channel', 'tz', 'lang', 'page']
      .map((k) => `<tr><td style="padding:4px 12px 4px 0;color:#51656f">${k}</td><td>${esc(d[k])}</td></tr>`).join('');
    const sender = { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' };
    await brevo('/smtp/email', {
      sender, to: [{ email: process.env.BROKER_EMAIL }], replyTo: { email: d.email, name: d.name },
      subject: `New charter request: ${d.name} (${m}${d.lang === 'tr' ? ', TR' : ''}) · ${d.destination || ''} ${d.start || ''}`,
      htmlContent: `<h2>New charter request</h2><table>${rows}</table>`,
    });
    const first = esc(String(d.name).split(' ')[0]);
    const tr = d.lang === 'tr';
    await brevo('/smtp/email', {
      sender, to: [{ email: d.email, name: d.name }],
      subject: tr ? 'Talebinizi aldık. Yat önerileriniz yolda.' : 'We have your request. Your shortlist is on its way.',
      htmlContent: tr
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
