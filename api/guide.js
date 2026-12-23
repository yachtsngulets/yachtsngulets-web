import { brevo, market, esc, isEmail, ids } from './_brevo.js';

// POST /api/guide -> "The Turkish Riviera Charter Guide" lead magnet (owner approved 2026-12-21).
// The visitor ticks a box agreeing to receive the guide and our newsletter, so the contact joins the
// Newsletter list (#8) directly, and gets an email with the download link straight away.
const PDF = '/guides/turkish-riviera-charter-guide.pdf';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true, url: PDF }); // honeypot
  if (!isEmail(d.email) || d.consent !== 'yes') return res.status(400).json({ ok: false, error: 'invalid' });
  const site = process.env.SITE_URL || 'https://yachtsngulets.com';
  const name = String(d.name || '').trim().slice(0, 80);
  const first = esc(name.split(' ')[0] || '');
  try {
    // Saving the contact must never stop the guest from getting the guide.
    try {
      await brevo('/contacts', {
        email: d.email, updateEnabled: true,
        attributes: { ...(name ? { FIRSTNAME: name.split(' ')[0], LASTNAME: name.split(' ').slice(1).join(' ') } : {}), MARKET: market(d.tz), TIMEZONE: d.tz },
        listIds: ids(process.env.BREVO_LIST_NEWSLETTER),
      });
    } catch (e) { console.error('guide: contact failed', e); }
    const C = { navy: '#0B2B3C', gold: '#C9A96E', coral: '#F2694A', ink: '#1d2b33', mute: '#51656F' };
    const btn = (href, label, bg) => `<a href="${href}" style="display:inline-block;background:${bg};color:#fff;font-weight:700;font-size:14px;letter-spacing:1px;padding:13px 22px;text-decoration:none;text-transform:uppercase">${label}</a>`;
    await brevo('/smtp/email', {
      sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' },
      to: [{ email: d.email, ...(name ? { name } : {}) }],
      subject: 'Your copy of The Turkish Riviera Charter Guide',
      htmlContent: `<!doctype html><html><body style="margin:0;background:#EEF2F3;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2F3"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff">
  <tr><td style="background:${C.navy};padding:22px 28px;border-bottom:4px solid ${C.gold}">
    <div style="font-size:11px;letter-spacing:3px;color:${C.gold};font-weight:700">MIRYA YACHTING</div>
    <div style="font-size:22px;color:#fff;margin-top:6px">The Turkish Riviera Charter Guide</div>
  </td></tr>
  <tr><td style="padding:26px 28px 8px;font-size:15px;line-height:1.65;color:${C.ink}">
    <p>${first ? `Dear ${first},` : 'Hello,'}</p>
    <p>Thank you for your interest. Your guide is ready: ten pages on when to go, where to sail, how to choose the right yacht and what the rate really covers, written by the team that has sailed this coast since 2011.</p>
    <p style="margin:24px 0">${btn(site + PDF, 'Download the guide', C.coral)}</p>
    <p>When you are ready to talk specifics, tell us your dates, your group and a rough budget, and your broker will hand-select three yachts for you within 24 hours, with candid notes on each.</p>
    <p style="margin:20px 0">${btn(site + '/all-boats/#yacht-finder', 'Pick three yachts for me', C.navy)}</p>
    <p>Or simply reply to this email. A real person reads every message.</p>
    <p>Warm regards,<br>The Mirya Yachting team</p>
  </td></tr>
  <tr><td style="padding:14px 28px 24px;font-size:12px;line-height:1.6;color:${C.mute}">You are receiving this because you asked for our guide on ${esc(site.replace(/^https?:\/\//, ''))} and agreed to our occasional newsletter. You can unsubscribe at any time from any newsletter.</td></tr>
</table></td></tr></table></body></html>`,
    });
    return res.status(200).json({ ok: true, url: PDF });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
