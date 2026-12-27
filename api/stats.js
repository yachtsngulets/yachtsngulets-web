import { brevo, isEmail } from './_brevo.js';
import { keyOk, reportKey, report, linkSentRecently, REPORT_SUBJECT } from './_stats.js';

// GET  /api/stats  (Authorization: Bearer <report key>) -> lead statistics without personal details.
// POST /api/stats  -> emails the private report link to the brokers only, at most once every 10 minutes.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  try {
    if (req.method === 'GET') {
      if (!keyOk(String(req.headers.authorization || '').replace(/^Bearer /, ''))) return res.status(401).json({ ok: false });
      return res.status(200).json({ ok: true, ...(await report()) });
    }
    if (req.method !== 'POST') return res.status(405).json({ ok: false });
    if (!(await linkSentRecently())) {
      const site = process.env.SITE_URL || 'https://yachtsngulets.com';
      const link = `${site}/tr/talep-raporu/#${reportKey()}`;
      const to = [...new Set([...String(process.env.BROKER_EMAIL || '').split(',').map((e) => e.trim()), process.env.BREVO_SENDER_EMAIL])].filter(isEmail);
      await brevo('/smtp/email', {
        sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' },
        to: to.map((email) => ({ email })),
        subject: REPORT_SUBJECT,
        htmlContent: `<p>Merhaba,</p><p>yachtsngulets.com talep raporu: <a href="${link}">raporu aç</a></p><p>Bu bağlantı size özeldir. Sayfayı yer imlerine ekleyip her zaman güncel rakamları görebilirsiniz. Bağlantıya sahip olan herkes raporu açabilir, bu yüzden ekip dışında paylaşmayın.</p><p>Mirya Yachting</p>`,
      });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
