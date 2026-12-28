import { brevo, market, isEmail, ids } from './_brevo.js';
import { newTicket, ticketOk } from './_ticket.js';

// GET  /api/subscribe -> ticket for the bot guard (see _ticket.js).
// POST /api/subscribe -> Brevo double opt-in (contact joins the list only after confirming).
export default async function handler(req, res) {
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ ticket: newTicket() });
  }
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true }); // honeypot
  if (!ticketOk(d.ticket)) return res.status(403).json({ ok: false, error: 'ticket' });
  if (!isEmail(d.email)) return res.status(400).json({ ok: false, error: 'invalid' });
  try {
    await brevo('/contacts/doubleOptinConfirmation', {
      email: d.email,
      attributes: { MARKET: market(d.tz), TIMEZONE: d.tz, STAGE: 'Subscriber' },
      includeListIds: ids(process.env.BREVO_LIST_NEWSLETTER),
      templateId: Number(process.env.BREVO_DOI_TEMPLATE_ID),
      redirectionUrl: `${process.env.SITE_URL || 'https://yachtsngulets.com'}/thank-you/`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
