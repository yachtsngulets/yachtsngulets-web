import { fx } from '../data/site';

type Cur = keyof typeof fx;
const TR = document.documentElement.lang.startsWith('tr');
const sym: Record<Cur, string> = { EUR: '€', USD: 'US$', AUD: 'A$', GBP: '£' };

function guessCurrency(): Cur {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz.startsWith('America/')) return 'USD';
  if (tz.startsWith('Australia/')) return 'AUD';
  if (tz === 'Europe/London') return 'GBP';
  if (TR) return 'EUR';
  return 'EUR';
}
function store(k: string, v?: string) {
  try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; }
  return null;
}
function renderPrices(c: Cur) {
  document.querySelectorAll<HTMLElement>('[data-eur]').forEach((el) => {
    const eur = Number(el.dataset.eur);
    const v = Math.round((eur * fx[c]) / 50) * 50;
    el.textContent = `${sym[c]}${v.toLocaleString('en-US')}`;
    el.title = c === 'EUR' ? '' : TR ? `Yaklaşık tutar. Sözleşmeler euro üzerinden yapılır (€${eur.toLocaleString('en-US')}).` : `Approximate. Charters are contracted in euros (€${eur.toLocaleString('en-US')}).`;
  });
}
const sel = document.getElementById('cur') as HTMLSelectElement | null;
const cur = ((store('cur') as Cur) || guessCurrency()) as Cur;
if (sel) {
  sel.value = cur;
  sel.addEventListener('change', () => { store('cur', sel.value); renderPrices(sel.value as Cur); });
}
renderPrices(cur);

// Office hours in the visitor's own time zone (office: 09:00 to 21:00 Istanbul, UTC+3).
document.querySelectorAll<HTMLElement>('[data-hours]').forEach((el) => {
  const f = (h: number) => {
    const d = new Date(Date.UTC(2027, 0, 15, h - 3, 0));
    return d.toLocaleTimeString(TR ? 'tr-TR' : 'en-US', { hour: 'numeric', minute: '2-digit' });
  };
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (tz && tz !== 'Europe/Istanbul') el.textContent = TR ? `sizin saatinizle ${f(9)}–${f(21)}` : `${f(9)} to ${f(21)} your time`;
});

// Hero video: load only after first paint, on decent connections, without reduced motion.
const v = document.querySelector<HTMLVideoElement>('video[data-src]');
if (v) {
  const conn = (navigator as any).connection;
  const slow = conn && (conn.saveData || /2g/.test(conn.effectiveType || ''));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!slow && !calm) {
    addEventListener('load', () => {
      const small = matchMedia('(max-width: 760px)').matches && v.dataset.mobile;
      v.src = (small ? v.dataset.mobile : v.dataset.src) as string;
      v.play().then(() => v.classList.add('on')).catch(() => {});
    });
  }
}

// Forms: post to Vercel functions (Brevo). In the static preview the API is absent, so we say so.
async function send(form: HTMLFormElement, url: string, msgEl: HTMLElement | null, ok: string) {
  const data = Object.fromEntries(new FormData(form).entries());
  data.page = location.pathname;
  data.tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error(String(r.status));
    return true;
  } catch {
    if (msgEl) msgEl.textContent = TR ? 'Taslak önizleme: form henüz bağlı değil, hiçbir şey gönderilmedi.' : 'Draft preview: the form is not connected yet, so nothing was sent.';
    return false;
  }
}
document.querySelectorAll<HTMLFormElement>('form[data-form="newsletter"]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const msg = f.querySelector<HTMLElement>('.nl-msg');
    if (await send(f, '/api/subscribe', msg, '')) { if (msg) msg.textContent = TR ? 'Neredeyse tamam: onaylamak için lütfen e-postanızı kontrol edin.' : 'Almost there: please check your inbox to confirm.'; f.reset(); }
  });
});
document.querySelectorAll<HTMLFormElement>('form[data-form="inquiry"]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const msg = f.querySelector<HTMLElement>('.q-msg');
    if (await send(f, '/api/inquiry', msg, '')) location.href = TR ? '/tr/tesekkurler/' : '/thank-you/';
  });
});
