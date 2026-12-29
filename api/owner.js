import { brevo, esc, isEmail } from './_brevo.js';
import { ticketOk } from './_ticket.js';
import { sections } from './_ownerform.js';

const C = { navy: '#0B2B3C', gold: '#C9A96E', sand: '#F4EFE7', line: '#E3E8EA', muted: '#51656F' };
const text = (v, n = 1500) => (Array.isArray(v) ? v.slice(0, 20).map(String).join(', ') : String(v ?? '')).trim().slice(0, n);

export function ownerEmail(d, ref) {
  const digits = text(d.telefon, 40).replace(/\D/g, '');
  // "0532..." and "532..." are Turkish mobile numbers typed the local way.
  const wa = digits.replace(/^00/, '').replace(/^0(?=5\d{9}$)/, '90').replace(/^(?=5\d{9}$)/, '90');
  const body = sections.map((s) => {
    const rows = s.fields.map((x) => [x, text(d[x.id])]).filter(([, v]) => v)
      .map(([x, v]) => `<tr><td style="padding:9px 12px;border-top:1px solid ${C.line};width:38%;font-weight:700;vertical-align:top">${esc(x.label)}${x.hidden ? '<div style="color:#B3261E;font-size:12px">ilanda yayınlanmaz</div>' : ''}</td><td style="padding:9px 12px;border-top:1px solid ${C.line}">${esc(v).replace(/\n/g, '<br>')}${x.unit ? ` ${x.unit}` : ''}</td></tr>`).join('');
    if (!rows) return '';
    return `<tr><td colspan="2" style="padding:20px 12px 8px;font-size:17px;font-weight:700;color:${C.navy}">${s.h}${s.hidden ? ' <span style="background:#B3261E;color:#fff;font-size:12px;padding:3px 8px">İLANDA YAYINLANMAZ</span>' : ''}</td></tr>${rows}`;
  }).join('');
  return `<!doctype html><html lang="tr"><body style="margin:0;background:#EEF2F3;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;color:#1d2b33">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#fff;border:1px solid ${C.line}">
<tr><td style="background:${C.navy};padding:22px 24px;border-bottom:4px solid ${C.gold};color:#fff"><div style="font-size:22px;font-weight:700">Satılık tekne formu ${esc(ref)}</div><div style="color:#B9C8CF;margin-top:4px">Tekne sahibi formu, yachtsngulets.com${d.dil === 'en' ? ' (İngilizce sayfadan dolduruldu)' : ''}</div></td></tr>
<tr><td style="padding:16px 24px 0">${wa ? `<a href="https://wa.me/${wa}" style="display:inline-block;background:#1FA855;color:#fff;font-weight:700;padding:11px 18px;text-decoration:none">WhatsApp’tan yazın</a>` : ''}</td></tr>
<tr><td style="padding:4px 12px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table></td></tr>
<tr><td style="padding:14px 24px;background:${C.sand};color:${C.muted};font-size:12px">Tekne sahibi, bilgilerin tekne adı belirtilmeden ilanda kullanılmasına ve kendisiyle iletişime geçilmesine onay verdi.</td></tr>
</table></td></tr></table></body></html>`;
}

// POST /api/owner -> the owner's answers go to the brokers by email. Nothing is stored and no contact is created.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.company_website) return res.status(200).json({ ok: true }); // honeypot
  if (!ticketOk(d.ticket)) return res.status(403).json({ ok: false, error: 'ticket' });
  const missing = sections.flatMap((s) => s.fields).some((x) => x.req && !text(d[x.id]));
  if (missing || text(d.telefon).replace(/\D/g, '').length < 7 || (text(d.eposta) && !isEmail(text(d.eposta))) || d.onay !== 'yes') return res.status(400).json({ ok: false, error: 'invalid' });
  const now = new Date().toISOString();
  const ref = `ST-${now.slice(2, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  try {
    // The subject must not start with "New request": that prefix belongs to charter leads (api/_stats.js).
    await brevo('/smtp/email', {
      sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Mirya Yachting' },
      to: String(process.env.BROKER_EMAIL || '').split(',').map((e) => e.trim()).filter(isEmail).map((email) => ({ email })),
      ...(isEmail(text(d.eposta)) ? { replyTo: { email: text(d.eposta), name: text(d.sahip, 70) } } : {}),
      subject: `Satılık tekne formu ${ref}: ${text(d.tekne, 60).replace(/\s+/g, ' ')}`,
      htmlContent: ownerEmail(d, ref),
    });
    return res.status(200).json({ ok: true, ref });
  } catch (e) {
    console.error(e);
    return res.status(e.status || 500).json({ ok: false });
  }
}
