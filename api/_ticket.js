// Bot guard for the newsletter form. The page asks for a signed, time-stamped ticket when a person first
// touches the form; a sign-up without one, or sent within seconds of it, gets no confirmation email.
import { createHmac, timingSafeEqual } from 'node:crypto';

const MIN_AGE = 2000;
const MAX_AGE = 2 * 3600e3;
const sign = (t) => createHmac('sha256', String(process.env.BREVO_API_KEY)).update(`form-ticket-v1:${t}`).digest('hex');

export const newTicket = (now = Date.now()) => `${now}.${sign(now)}`;
export function ticketOk(ticket, now = Date.now()) {
  if (!process.env.BREVO_API_KEY) return false;
  const [t, sig = ''] = String(ticket || '').split('.');
  const a = Buffer.from(sig), b = Buffer.from(sign(t));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  const age = now - Number(t);
  return age >= MIN_AGE && age <= MAX_AGE;
}
