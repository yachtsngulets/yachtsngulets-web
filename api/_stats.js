// Lead statistics: every request is one broker email in Brevo's transactional log, which Brevo keeps
// indefinitely, so the log is the archive and no extra database is needed.
// Each broker email carries one tag, "lead|form|page_id|source|yacht", with no personal details in it.
import { createHmac, timingSafeEqual } from 'node:crypto';

const DAY = 864e5;
const FIRST_DAY = '2026-12-18'; // the new site went live
const PAGE = 2500;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const clean = (s, n) => String(s || '').replace(/[|,"[\]\\\s]+/g, ' ').trim().slice(0, n);

export const REPORT_SUBJECT = 'Talep raporu bağlantınız';

const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
export function leadSource(d) {
  if (d.gclid) return 'google-ads';
  if (d.utm_source) return clean(d.utm_source, 30).toLowerCase();
  if (d.fbclid) return 'facebook';
  const h = hostOf(d.referrer);
  if (!h) return 'direct';
  const known = h.match(/(?:^|\.)(google|bing|yahoo|duckduckgo|yandex|facebook|instagram|pinterest|youtube|chatgpt|perplexity)\.[a-z.]+$/);
  return known ? known[1] : clean(h, 30);
}
export const leadTag = (d) => ['lead', clean(d.form, 24), clean(d.page_id, 70), leadSource(d), clean(d.yacht, 40)].join('|');

// The report link is signed with the Brevo key, so there is no second secret to look after.
// Changing the Brevo key cancels old links; a new one can be requested on the report page.
export const reportKey = () => createHmac('sha256', String(process.env.BREVO_API_KEY)).update('lead-report-v1').digest('hex');
export function keyOk(given) {
  if (!process.env.BREVO_API_KEY) return false;
  const a = Buffer.from(String(given || '')), b = Buffer.from(reportKey());
  return a.length === b.length && timingSafeEqual(a, b);
}

async function events(query) {
  const all = [];
  for (let offset = 0; ; offset += PAGE) {
    const qs = new URLSearchParams({ event: 'requests', sort: 'asc', limit: PAGE, offset, ...query });
    const r = await fetch(`https://api.brevo.com/v3/smtp/statistics/events?${qs}`, { headers: { 'api-key': process.env.BREVO_API_KEY, accept: 'application/json' } });
    if (!r.ok) throw Object.assign(new Error(`Brevo events ${r.status}: ${await r.text()}`), { status: 502 });
    const page = (await r.json()).events || [];
    all.push(...page);
    if (page.length < PAGE) return all;
  }
}

// "New request YG-261227-AB12 from Maia: 39 m Yacht Charter · Jane Doe (North America, TR)"
const SUBJECT = /^New request (YG-\d{6}-\w{4}) from (.*?) · (.*) \(([^()]*?)(, TR)?\)$/;
export function toLead(e) {
  const m = SUBJECT.exec(e.subject || '');
  if (!m) return null;
  const [, ref, page, name, market, tr] = m;
  const tag = /lead\|[^"\]]*/.exec(String(e.tag || ''));
  const [, form = '', pageId = '', source = '', yacht = ''] = tag ? tag[0].split('|') : [];
  // The guest's name is never sent to the report; it only marks our own test requests.
  return { ref, date: e.date, page, pageId, form, source, yacht, market, lang: tr ? 'tr' : 'en', test: /\btest\b/i.test(name) };
}

export async function report(now = Date.now()) {
  const ranges = [];
  for (let t = Date.parse(FIRST_DAY); t <= now; t += 90 * DAY) ranges.push({ startDate: iso(t), endDate: iso(Math.min(t + 89 * DAY, now)) });
  const list = (await Promise.all(ranges.map(events))).flat();
  const own = (e) => !e.from || e.from === process.env.BREVO_SENDER_EMAIL;
  const leads = new Map(); // one request goes to several brokers: count it once
  const guide = [], newsletter = [];
  for (const e of list) {
    const lead = toLead(e);
    if (lead) { if (!leads.has(lead.ref)) leads.set(lead.ref, lead); }
    else if (own(e) && /^Your copy of The Turkish Riviera Charter Guide/.test(e.subject || '')) guide.push(e.date);
    else if (own(e) && /^Please confirm your subscription to Mirya Yachting/.test(e.subject || '')) newsletter.push(e.date);
  }
  return { updated: new Date(now).toISOString(), leads: [...leads.values()].sort((a, b) => (a.date < b.date ? 1 : -1)), guide, newsletter };
}

export async function linkSentRecently(now = Date.now()) {
  const list = await events({ startDate: iso(now - DAY), endDate: iso(now) });
  return list.some((e) => e.subject === REPORT_SUBJECT && now - Date.parse(e.date) < 10 * 60e3);
}
