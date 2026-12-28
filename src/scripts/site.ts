import { fx, site } from '../data/site';

type Cur = keyof typeof fx;
const TR = document.documentElement.lang.startsWith('tr');
const SALE = /^\/(yachts-for-sale|tr\/satilik-tekneler)\//.test(location.pathname); // purchase prices, not charter rates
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
    el.title = c === 'EUR' ? '' : SALE ? (TR ? `Yaklaşık tutar. İstenen fiyat €${eur.toLocaleString('en-US')}.` : `Approximate. The asking price is €${eur.toLocaleString('en-US')}.`) : TR ? `Yaklaşık tutar. Sözleşmeler euro üzerinden yapılır (€${eur.toLocaleString('en-US')}).` : `Approximate. Charters are contracted in euros (€${eur.toLocaleString('en-US')}).`;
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

// Forms: post to Vercel functions (Brevo). If sending fails, the visitor gets WhatsApp and email instead.
// Lead source: remember the visit's landing page, external referrer, previous page and ad/UTM tags,
// so every form submission shows where the request came from. Stored only in this browser.
const SRC_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const;
try {
  const here = location.pathname + location.search;
  if (!sessionStorage.getItem('ld')) {
    sessionStorage.setItem('ld', here);
    const ref = document.referrer && new URL(document.referrer).host !== location.host ? document.referrer : '';
    sessionStorage.setItem('rf', ref);
  }
  const cur = sessionStorage.getItem('cur');
  if (cur && cur !== here) sessionStorage.setItem('pv', cur);
  sessionStorage.setItem('cur', here);
  const q = new URLSearchParams(location.search);
  if (SRC_KEYS.some((k) => q.get(k))) localStorage.setItem('src', JSON.stringify({ t: Date.now(), ...Object.fromEntries(SRC_KEYS.map((k) => [k, q.get(k) || ''])) }));
} catch { /* storage blocked: the page URL is still sent */ }
// Stable page ID, e.g. "yacht:maia", "route:bodrum-gokova", "tr/page:hakkimizda", "home".
function pageId(): string {
  const seg = location.pathname.split('/').filter(Boolean);
  const tr = seg[0] === 'tr' ? (seg.shift(), 'tr/') : '';
  const kinds: Record<string, string> = { boats: 'yacht', routes: 'route', rotalar: 'route', 'boat-category': 'category', blog: 'blog', 'yachts-for-sale': 'sale', 'satilik-tekneler': 'sale' };
  if (!seg.length) return tr + 'home';
  if (seg.length > 1 && kinds[seg[0]]) return tr + kinds[seg[0]] + ':' + seg.slice(1).join('/');
  return tr + 'page:' + seg.join('/');
}
function sourceInfo(): Record<string, string> {
  const o: Record<string, string> = { page: location.pathname + location.search, page_title: document.title, page_id: pageId() };
  try {
    o.previous_page = sessionStorage.getItem('pv') || '';
    o.landing_page = sessionStorage.getItem('ld') || '';
    o.referrer = sessionStorage.getItem('rf') || '';
    const src = JSON.parse(localStorage.getItem('src') || 'null');
    if (src && Date.now() - src.t < 90 * 864e5) for (const k of SRC_KEYS) if (src[k]) o[k] = src[k];
  } catch { /* ignore */ }
  return o;
}
function showSendError(el: HTMLElement) {
  const link = (href: string, text: string) => Object.assign(document.createElement('a'), { href, textContent: text });
  el.replaceChildren(
    TR ? 'Üzgünüz, gönderilemedi. Lütfen tekrar deneyin ya da bize ' : 'Sorry, that did not go through. Please try again, or reach us on ',
    link(`https://wa.me/${site.whatsapp}`, 'WhatsApp'),
    TR ? ' veya ' : ' or at ',
    link(`mailto:${site.email}`, site.email),
    TR ? ' üzerinden ulaşın.' : '.',
  );
}
async function send(form: HTMLFormElement, url: string, msgEl: HTMLElement | null, ok: string, extra: Record<string, string> = {}) {
  const data: Record<string, unknown> = { ...Object.fromEntries(new FormData(form).entries()), ...sourceInfo(), ...extra };
  data.form = form.dataset.kind ? form.dataset.kind : form.closest('.ymf') ? 'yacht page quick form' : form.dataset.form === 'newsletter' ? 'newsletter' : form.dataset.form === 'guide' ? 'guide' : 'quote form';
  data.tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error(String(r.status));
    return true;
  } catch {
    if (msgEl) showSendError(msgEl);
    return false;
  }
}
document.querySelectorAll<HTMLFormElement>('form[data-form="newsletter"]').forEach((f) => {
  // Bot guard (api/_ticket.js): fetch the ticket on the first real touch or key press; scripted events don't count.
  let ticket: Promise<string> | null = null;
  let since = 0;
  const human = (e: Event) => {
    if (!e.isTrusted || (ticket && Date.now() - since < 36e5)) return;
    since = Date.now();
    ticket = fetch('/api/subscribe/').then((r) => r.json()).then((j) => { since = Date.now(); return j.ticket as string; }).catch(() => { ticket = null; return ''; });
  };
  for (const ev of ['pointerdown', 'keydown', 'input']) f.addEventListener(ev, human);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const msg = f.querySelector<HTMLElement>('.nl-msg');
    const btn = f.querySelector<HTMLButtonElement>('button[type=submit]');
    if (btn) btn.disabled = true;
    const pass = (await ticket) ?? '';
    // A quick autofill and Enter is fine: wait until the ticket is old enough instead of refusing.
    if (pass) await new Promise((r) => setTimeout(r, Math.max(0, since + 2500 - Date.now())));
    const ok = await send(f, '/api/subscribe/', msg, '', { ticket: pass });
    if (btn) btn.disabled = false;
    if (ok) { if (msg) msg.textContent = TR ? 'Neredeyse tamam: onaylamak için lütfen e-postanızı kontrol edin.' : 'Almost there: please check your inbox to confirm.'; f.reset(); }
  });
});
document.querySelectorAll<HTMLFormElement>('form[data-form="guide"]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const msg = f.querySelector<HTMLElement>('.go-msg');
    const btn = f.querySelector<HTMLButtonElement>('button[type=submit]');
    if (btn) btn.disabled = true;
    const ok = await send(f, '/api/guide/', msg, '');
    if (btn) btn.disabled = false;
    if (ok && msg) {
      f.classList.add('done');
      msg.innerHTML = 'Thank you. The guide is on its way to your inbox. <a href="/guides/turkish-riviera-charter-guide.pdf" target="_blank" rel="noopener">Open it now</a>';
    }
  });
});
document.querySelectorAll<HTMLFormElement>('form[data-form="inquiry"]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const msg = f.querySelector<HTMLElement>('.q-msg');
    if (await send(f, '/api/inquiry/', msg, '')) location.href = TR ? '/tr/tesekkurler/' : '/thank-you/';
  });
});

// Mega menu with hover intent: opens after a short pause, stays put while the
// pointer travels into the panel, and swaps panels instantly (no re-fade)
// when moving between top items, so the menu does not flicker.
(() => {
  const nav = document.querySelector<HTMLElement>('.mnav');
  if (!nav) return;
  nav.classList.add('mjs');
  const items = [...nav.querySelectorAll<HTMLElement>(':scope > .mi')];
  let cur: HTMLElement | null = null;
  let tOpen = 0, tClose = 0;
  const show = (li: HTMLElement) => {
    clearTimeout(tClose); clearTimeout(tOpen);
    if (cur === li) return;
    if (cur) { nav.classList.add('sw'); cur.classList.remove('open'); }
    li.classList.add('open'); cur = li;
    requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('sw')));
  };
  const hide = () => { clearTimeout(tOpen); cur?.classList.remove('open'); cur = null; };
  for (const li of items) {
    li.addEventListener('mouseenter', () => {
      clearTimeout(tClose); clearTimeout(tOpen);
      tOpen = window.setTimeout(() => show(li), cur ? 110 : 160);
    });
    li.addEventListener('mouseleave', () => { clearTimeout(tOpen); tClose = window.setTimeout(hide, 320); });
    li.addEventListener('focusin', () => show(li));
  }
  nav.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget as Node)) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cur) { const t = cur.querySelector<HTMLElement>('.mt'); hide(); t?.blur(); } });
  window.addEventListener('pageshow', hide);
})();

// Cookie notice: shown once, after the page has settled; the choice is remembered in localStorage.
(() => {
  const box = document.getElementById('ck');
  const ok = document.getElementById('ck-ok');
  if (!box || !ok) return;
  const KEY = 'mirya-cookie-ok';
  try { if (localStorage.getItem(KEY)) return; } catch { /* storage blocked: still show */ }
  const show = () => { box.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('in'))); };
  window.setTimeout(show, 1200);
  ok.addEventListener('click', () => {
    try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
    box.classList.remove('in');
    window.setTimeout(() => { box.hidden = true; }, 450);
  });
})();
