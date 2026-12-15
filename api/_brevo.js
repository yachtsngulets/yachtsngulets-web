// Shared helpers for Brevo (server-side only; the API key never reaches the browser).
const BASE = 'https://api.brevo.com/v3';

export async function brevo(path, body) {
  const key = process.env.BREVO_API_KEY;
  if (!key) throw Object.assign(new Error('BREVO_API_KEY not set'), { status: 503 });
  const r = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok && r.status !== 204) throw Object.assign(new Error(`Brevo ${path} ${r.status}: ${await r.text()}`), { status: 502 });
  return r.status === 204 ? null : r.json().catch(() => null);
}

const SOUTH = /America\/(Sao_Paulo|Argentina|Buenos_Aires|Santiago|Bogota|Lima|Caracas|Montevideo|Asuncion|La_Paz|Guayaquil|Recife|Fortaleza|Belem|Manaus|Bahia|Cuiaba|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Santarem|Campo_Grande|Punta_Arenas|Cayenne|Paramaribo|Guyana)/;
export function market(tz = '') {
  if (SOUTH.test(tz)) return 'South America';
  if (tz.startsWith('America/')) return 'North America';
  if (tz.startsWith('Australia/') || tz.startsWith('Pacific/Auckland')) return 'Australia & NZ';
  if (tz.startsWith('Europe/')) return 'Europe';
  return 'Other';
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const isEmail = (s) => typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length < 200;
export const ids = (v) => String(v || '').split(',').map(Number).filter(Boolean);
