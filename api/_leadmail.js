// Branded broker notification for a new charter request (table layout + inline styles for Outlook/Gmail).
import { esc } from './_brevo.js';

const C = { navy: '#0B2B3C', lagoon: '#1F8F95', gold: '#C9A96E', sand: '#F4EFE7', line: '#E3E8EA', muted: '#51656F', mint: '#EAF5F4', wa: '#1FA855' };
const FORMS = { 'yacht finder': 'Pick three yachts for me', 'yacht page quick form': 'Yacht page inquiry', 'quote form': 'Quote request', 'yacht sale': 'Yacht for sale enquiry', newsletter: 'Newsletter' };

export function leadRef(now = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `YG-${String(now.getUTCFullYear()).slice(2)}${p(now.getUTCMonth() + 1)}${p(now.getUTCDate())}-${rnd}`;
}

export function leadEmail(d, { ref, site, market, ip, ua, now = new Date() }) {
  const abs = (p) => (p && String(p).startsWith('/') ? site + p : p || '');
  const link = (u, t) => `<a href="${esc(u)}" style="color:${C.lagoon};text-decoration:underline">${esc(t || u)}</a>`;
  const digits = String(d.phone || '').replace(/[^\d]/g, '');
  const first = String(d.name || '').split(' ')[0];
  const sale = d.form === 'yacht sale'; // a purchase, not a charter
  const waText = encodeURIComponent(d.lang === 'tr' ? `Merhaba ${first}, Mirya Yachting'den yazıyorum. Talebiniz için teşekkürler.` : `Hello ${first}, this is Mirya Yachting. Thank you for your ${sale ? 'enquiry about a yacht for sale' : 'charter request'}.`);
  const mailSubj = encodeURIComponent(d.lang === 'tr' ? (sale ? 'Satılık tekne talebiniz' : 'Yat kiralama talebiniz') : sale ? 'Your yacht purchase enquiry' : 'Your yacht charter request');
  const btn = (href, label, bg) => `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:#fff;font-weight:700;font-size:14px;padding:11px 18px;border-radius:6px;text-decoration:none;margin:0 8px 8px 0">${label}</a>`;

  const fields = [
    ['Full name', d.name && esc(d.name)],
    ['Phone / WhatsApp', digits && `${link('tel:+' + digits, d.phone)} &nbsp;<a href="https://wa.me/${digits}?text=${waText}" style="color:${C.wa};font-weight:700;text-decoration:none">WhatsApp &rarr;</a>`],
    ['Email', d.email && link('mailto:' + d.email, d.email)],
    [sale ? 'Yacht (reference)' : 'Yacht / route', d.yacht && esc(d.yacht)],
    ['Destination', d.destination && esc(d.destination)],
    ['When', d.when && esc(d.when)],
    ['Guests', d.guests && esc(d.guests)],
    ['Start date', d.start && esc(d.start)],
    ['Dates flexible?', d.flexible && esc(d.flexible)],
    ['Nights', d.nights && esc(d.nights)],
    ['Adults', d.adults && esc(d.adults)],
    ['Children', d.children && esc(d.children)],
    ['Style', d.style && esc(d.style)],
    ['Planned use', d.use && esc(d.use)],
    ['Budget', d.budget && esc(d.budget)],
    ['Country', d.country && esc(d.country)],
    ['Preferred contact', d.channel && esc(d.channel)],
    ['Message', d.message && esc(d.message).replace(/\n/g, '<br>')],
    ['Newsletter', d.newsletter === 'yes' ? 'Yes, wants updates' : ''],
    ['Privacy consent', d.consent === 'yes' ? 'I agree' : ''],
  ].filter(([, v]) => v);
  const fieldRows = fields.map(([k, v]) => `
    <tr><td style="background:#F5F7F8;border-top:1px solid ${C.line};padding:9px 12px;font-weight:700;font-size:13px;color:${C.navy}">${k}</td></tr>
    <tr><td style="padding:11px 12px 13px 30px;font-size:14px;line-height:1.55;color:#1d2b33">${v}</td></tr>`).join('');

  const when = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(now);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].filter((k) => d[k]).map((k) => `${k.slice(4)}=${esc(d[k])}`).join(' · ');
  const meta = [
    ['Received', `${when} (Turkey time)`],
    ['Page ID', d.page_id && esc(d.page_id)],
    ['Page before that', d.previous_page && link(abs(d.previous_page))],
    ['First page of the visit', d.landing_page && link(abs(d.landing_page))],
    ['Came from', d.referrer ? link(d.referrer) : 'Direct visit or no referrer'],
    ['Campaign (UTM)', utm],
    ['Google Ads click', d.gclid ? 'Yes (gclid)' : ''],
    ['Meta ad click', d.fbclid ? 'Yes (fbclid)' : ''],
    ['Visitor market', `${esc(market)}${d.tz ? ' · ' + esc(d.tz) : ''}`],
    ['Site language', d.lang === 'tr' ? 'Turkish' : 'English'],
    ['Device / browser', ua && esc(ua)],
    ['IP address', ip && esc(ip)],
  ].filter(([, v]) => v).map(([k, v]) => `<b style="color:${C.navy}">${k}:</b> ${v}`).join('<br>');

  const pageUrl = abs(d.page);
  const formName = FORMS[d.form] || 'Charter request';
  return `<!doctype html><html><body style="margin:0;background:#EEF2F3;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2F3"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#fff;border:1px solid ${C.line}">
  <tr><td style="background:${C.navy};padding:22px 24px 18px;border-bottom:4px solid ${C.gold}">
    <div style="font-size:11px;letter-spacing:3px;color:${C.gold};font-weight:700">MIRYA YACHTING</div>
    <div style="font-size:22px;color:#fff;font-weight:700;margin-top:6px">New ${sale ? 'yacht purchase enquiry' : 'charter request'} ${esc(ref)}</div>
    <div style="font-size:13px;color:#B9C8CF;margin-top:4px">${formName} · yachtsngulets.com</div>
  </td></tr>
  <tr><td style="padding:20px 24px 4px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:${C.mint};border-left:4px solid ${C.lagoon};padding:12px 16px">
      <div style="font-size:11px;letter-spacing:2px;color:${C.muted};font-weight:700">SENT FROM PAGE${d.page_id ? ` · <span style="color:${C.lagoon}">${esc(d.page_id)}</span>` : ''}</div>
      <div style="font-size:17px;color:${C.navy};font-weight:700;margin:4px 0">${esc(d.page_title || d.page || 'Unknown page')}</div>
      ${pageUrl ? `<div style="font-size:13px">${link(pageUrl)}</div>` : ''}
    </td></tr></table>
  </td></tr>
  <tr><td style="padding:14px 24px 6px">
    ${btn(`mailto:${d.email}?subject=${mailSubj}`, 'Reply by email', C.navy)}${digits ? btn(`https://wa.me/${digits}?text=${waText}`, 'WhatsApp', C.wa) : ''}
  </td></tr>
  <tr><td style="padding:6px 24px 8px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-top:0">${fieldRows}</table>
  </td></tr>
  <tr><td style="padding:14px 24px 22px;font-size:12px;line-height:1.7;color:${C.muted}">${meta}</td></tr>
</table></td></tr></table></body></html>`;
}
