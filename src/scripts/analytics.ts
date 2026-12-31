// Visitor measurement: Google Analytics 4, property "Yachtsngulets.com" (the owner's account), plus the cookie notice.
// - Where the law asks for consent first (Europe, Turkey, Brazil, eastern Canada; judged by the visitor's time zone, and
//   any unknown time zone), Google Analytics loads only after "Accept". Elsewhere it loads at once and "Decline" stops it.
// - Browsers that send Global Privacy Control are never measured. Advertising features are always off.
// - Runs on the live domain only, and never on the private lead report.
const GA_ID = 'G-6ZP2VJ79JG';
const KEY = 'mirya-consent'; // 'yes' | 'no'
const w = window as any;

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const live = location.hostname === 'yachtsngulets.com' && !location.pathname.startsWith('/tr/talep-raporu/');
const refused = (navigator as any).globalPrivacyControl === true;

function mustAsk(): boolean {
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* unknown: ask */ }
  if (/^(US\/|Australia\/|Pacific\/(Auckland|Honolulu|Guam)$)/.test(tz)) return false;
  if (!tz.startsWith('America/')) return true;
  // Brazil (LGPD), Quebec (shares Toronto's time zone) and French territories ask first.
  return /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Santarem|Eirunepe|Noronha|Toronto|Montreal|Blanc-Sablon|Martinique|Guadeloupe|Cayenne|St_Barthelemy|Marigot|Miquelon)$/.test(tz);
}

let on = false;
function start() {
  if (on || !live || refused) return;
  on = true;
  w[`ga-disable-${GA_ID}`] = false;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  w.gtag('js', new Date());
  // The address goes without its #fragment.
  w.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname + location.search });
  const load = () => { const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`; document.head.append(s); };
  // After the page itself has loaded, so it does not slow the first view.
  if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true });
}
function stop() {
  on = false;
  w[`ga-disable-${GA_ID}`] = true;
  for (const c of document.cookie.split(';')) {
    const n = c.split('=')[0].trim();
    if (/^_ga(_|$)/.test(n)) for (const d of ['', `; domain=.${location.hostname}`]) document.cookie = `${n}=; path=/; max-age=0${d}`;
  }
}

/** Counts an event. Does nothing when the visitor is not being measured. Never pass names, emails or phone numbers. */
export function track(name: string, params: Record<string, string> = {}) {
  if (on) w.gtag('event', name, { ...params, transport_type: 'beacon' });
}

const choice = read();
if (choice === 'yes' || (choice === null && !mustAsk())) start();

// Which button, on which page: WhatsApp, phone and email links anywhere on the site.
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const name = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(a.href) ? 'whatsapp_click' : a.protocol === 'tel:' ? 'phone_click' : a.protocol === 'mailto:' ? 'email_click' : '';
  if (name) track(name, { page_path: location.pathname });
}, true);

// Cookie notice: shown once, after the page has settled. The privacy policy has a link (#cookie-settings) that reopens it.
const box = document.getElementById('ck');
if (box) {
  const show = () => { box.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('in'))); };
  const pick = (v: 'yes' | 'no') => {
    try { localStorage.setItem(KEY, v); } catch { /* storage blocked: the choice holds for this page only */ }
    if (v === 'yes') start(); else stop();
    box.classList.remove('in');
    window.setTimeout(() => { box.hidden = true; }, 450);
  };
  document.getElementById('ck-ok')?.addEventListener('click', () => pick('yes'));
  document.getElementById('ck-no')?.addEventListener('click', () => pick('no'));
  document.querySelectorAll('a[href="#cookie-settings"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); show(); }));
  if (choice === null) window.setTimeout(show, 1200);
}
