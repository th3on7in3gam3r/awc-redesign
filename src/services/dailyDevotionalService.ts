/**
 * Daily devotional from AWC Vault (the same feed as AWC Connect's "Daily" tab).
 * Public — no sign-in. Days the Pastor hasn't written use the Vault's starter
 * devotionals, so every day has one. Same-origin path via the /vault rewrite.
 */

export interface DevotionalDay {
  day: string; // YYYY-MM-DD
  source: 'church' | 'starter';
  title: string;
  ref: string;
  verseText: string | null;
  body: string;
  question: string | null;
  prayer: string | null;
  seriesTitle: string | null;
  authorName: string | null;
}

export interface DevotionalWeek {
  today: string;
  monday: string;
  seriesTitle: string | null;
  days: DevotionalDay[];
}

const DAILY_API = '/vault/api/vault?resource=daily&action=week';
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

function clean(v: unknown, max: number): string {
  return String(v ?? '').slice(0, max);
}

function toDay(raw: any): DevotionalDay | null {
  const day = String(raw?.day || '').slice(0, 10);
  if (!DAY_RE.test(day)) return null;
  const title = clean(raw?.title, 160).trim();
  const body = clean(raw?.body, 6000).trim();
  if (!title || !body) return null;
  return {
    day,
    source: raw?.source === 'church' ? 'church' : 'starter',
    title,
    ref: clean(raw?.ref, 120),
    verseText: raw?.verseText ? clean(raw.verseText, 1500) : null,
    body,
    question: raw?.question ? clean(raw.question, 500) : null,
    prayer: raw?.prayer ? clean(raw.prayer, 800) : null,
    seriesTitle: raw?.seriesTitle ? clean(raw.seriesTitle, 160) : null,
    authorName: raw?.authorName ? clean(raw.authorName, 100) : null,
  };
}

/** The Mon–Sun week holding `date` (default: today at the church). */
export async function fetchDevotionalWeek(date?: string): Promise<DevotionalWeek> {
  const url = date && DAY_RE.test(date) ? `${DAILY_API}&date=${date}` : DAILY_API;
  const res = await fetch(url, { credentials: 'omit', headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Daily devotional request failed (${res.status})`);
  const data = await res.json();
  const days = (Array.isArray(data?.days) ? data.days : []).map(toDay).filter(Boolean) as DevotionalDay[];
  const today = DAY_RE.test(String(data?.today || '')) ? String(data.today) : days[0]?.day || '';
  if (!days.length || !today) throw new Error('No devotionals returned');
  return {
    today,
    monday: DAY_RE.test(String(data?.monday || '')) ? String(data.monday) : days[0].day,
    seriesTitle: data?.seriesTitle ? clean(data.seriesTitle, 160) : null,
    days,
  };
}

/** "Saturday, November 14, 2026" for a YYYY-MM-DD day (no timezone shift). */
export function formatDevotionalDate(day: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}

export function shiftDay(day: string, days: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days, 12)).toISOString().slice(0, 10);
}

/** Share text for a devotional (Web Share on phones, clipboard elsewhere). */
export async function shareDevotional(d: Pick<DevotionalDay, 'title' | 'ref'>, url: string): Promise<'shared' | 'copied' | 'failed'> {
  const text = `${d.title}${d.ref ? ` (${d.ref})` : ''} — today's devotional from Anointed Worship Center`;
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: d.title, text, url });
      return 'shared';
    } catch {
      return 'failed';
    }
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
