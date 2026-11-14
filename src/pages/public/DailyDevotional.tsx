import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  DevotionalDay,
  DevotionalWeek,
  fetchDevotionalWeek,
  formatDevotionalDate,
  shareDevotional,
  shiftDay,
} from '../../services/dailyDevotionalService';

const CONNECT_DAILY_URL = 'https://awc-connect.vercel.app/daily';

/** Shown only if the Vault feed can't be reached — undated, so it never looks stale. */
const FALLBACK: DevotionalDay = {
  day: '',
  source: 'starter',
  title: 'Walking in Divine Purpose',
  ref: 'Jeremiah 29:11',
  verseText: '"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."',
  body:
    "Life often takes us on unexpected detours. We plan for one destination but arrive at another. In moments of uncertainty, it's easy to feel lost or forgotten. But this scripture reminds us of a powerful truth: God is never surprised by our circumstances.\n\nBefore you were even born, God had a blueprint for your life. His plans aren't just for your survival; they are for your thriving. When the world offers confusion, God offers hope. When your future seems unclear, God promises a future filled with purpose.\n\nTrusting in His plan doesn't mean we'll always understand the 'why' or the 'how' right now. It means resting in the 'Who'. We serve a God who weaves every thread of our lives—the joys, the sorrows, the triumphs, and the trials—into a beautiful tapestry of grace.",
  question: null,
  prayer:
    "Lord, thank You that my life is held in Your hands. When I cannot trace Your hand, help me to trust Your heart. Open my eyes to see the hope You have set before me, and give me the courage to walk confidently in the plans You have for my life. In Jesus' name, Amen.",
  seriesTitle: null,
  authorName: null,
};

/**
 * /daily-devotional — today's devotional from AWC Vault (same as AWC Connect's
 * "Daily" tab), plus the rest of this week and earlier weeks as an archive.
 * ?day=YYYY-MM-DD opens a specific day.
 */
const DailyDevotional: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get('day') || '';
  const [week, setWeek] = useState<DevotionalWeek | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [shareNote, setShareNote] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchDevotionalWeek(requested || undefined)
      .then((w) => {
        if (!active) return;
        setWeek(w);
        setFailed(false);
      })
      .catch(() => active && setFailed(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [requested]);

  const today = week?.today || '';
  // Archive: only days up to today (future days stay hidden until they arrive).
  const pastDays = useMemo(() => (week ? week.days.filter((d) => d.day <= today) : []), [week, today]);
  const selected: DevotionalDay =
    (week && (week.days.find((d) => d.day === (requested || today)) || pastDays[pastDays.length - 1])) || FALLBACK;
  const isToday = selected.day && selected.day === today;
  const canGoBack = Boolean(week);
  const canGoForward = Boolean(week && shiftDay(week.monday, 7) <= today);

  const openDay = (day: string) => {
    setParams(day && day !== today ? { day } : {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onShare = async () => {
    const url = selected.day ? `${window.location.origin}/daily-devotional?day=${selected.day}` : window.location.href;
    const r = await shareDevotional(selected, url);
    setShareNote(r === 'copied' ? 'Link copied — paste it anywhere to share.' : '');
  };

  const eyebrow = failed ? 'Devotional' : isToday ? "Today's Devotional" : 'Devotional';

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <section className="relative min-h-[52vh] flex items-center justify-center overflow-hidden pt-28 pb-36">
        <div className="absolute inset-0 bg-church-burgundy/95"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="text-church-gold font-bold uppercase tracking-[0.4em] text-xs md:text-sm block mb-5">{eyebrow}</span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">{loading && !week ? 'Loading…' : selected.title}</h1>
          {selected.day ? <p className="text-white/80 text-lg md:text-xl font-light">{formatDevotionalDate(selected.day)}</p> : null}
          {week?.seriesTitle ? <p className="mt-2 text-church-gold/90 text-sm font-semibold">Series: {week.seriesTitle}</p> : null}
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-[3rem] shadow-xl p-8 md:p-16 -mt-28 relative z-20">
          {failed ? (
            <p className="mb-8 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              Today&rsquo;s devotional couldn&rsquo;t load right now, so here is an encouragement to read in the meantime. Please check back soon.
            </p>
          ) : null}

          <div className="bg-church-gold/5 rounded-3xl p-8 md:p-12 mb-12 border border-church-gold/10 text-center relative">
            <i className="fa-solid fa-quote-left text-4xl text-church-gold/20 absolute top-8 left-8"></i>
            {selected.verseText ? (
              <h2 className="text-2xl md:text-3xl font-serif italic text-church-burgundy leading-relaxed mb-6 relative z-10">{selected.verseText}</h2>
            ) : null}
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-church-gold/30"></div>
              <p className={`font-bold uppercase tracking-widest text-church-burgundy/70 ${selected.verseText ? 'text-xs' : 'text-lg'}`}>{selected.ref}</p>
              <div className="h-px w-8 bg-church-gold/30"></div>
            </div>
          </div>

          <div className="prose prose-lg prose-slate mx-auto mb-12">
            {selected.body.split(/\n{2,}/).map((p, i) => (
              <p
                key={i}
                className={i === 0 ? 'first-letter:text-5xl first-letter:font-serif first-letter:text-church-gold first-letter:mr-3 first-letter:float-left whitespace-pre-line' : 'whitespace-pre-line'}
              >
                {p}
              </p>
            ))}
          </div>

          {selected.question ? (
            <div className="bg-church-gold/5 rounded-3xl p-8 mb-8 border border-church-gold/10">
              <h3 className="text-church-burgundy font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                <i className="fa-solid fa-lightbulb"></i> Reflect
              </h3>
              <p className="text-slate-700 text-lg leading-relaxed">{selected.question}</p>
            </div>
          ) : null}

          {selected.prayer ? (
            <div className="bg-slate-50 rounded-3xl p-8 md:p-10 border-l-4 border-church-burgundy">
              <h3 className="text-church-burgundy font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                <i className="fa-solid fa-hands-praying"></i> Prayer
              </h3>
              <p className="text-slate-600 italic leading-relaxed text-lg">{selected.prayer}</p>
            </div>
          ) : null}

          {selected.authorName ? <p className="mt-8 text-sm text-slate-500 text-right">— {selected.authorName}</p> : null}

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-14 pt-12 border-t border-slate-100">
            <button
              type="button"
              onClick={() => void onShare()}
              className="bg-church-burgundy hover:bg-church-gold text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-lg flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-share-nodes"></i> Share Devotional
            </button>
            <a
              href={CONNECT_DAILY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-200 hover:border-church-gold text-slate-600 hover:text-church-gold px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-sm flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-mobile-screen-button"></i> Daily reminders in AWC Connect
            </a>
          </div>
          {shareNote ? <p className="mt-3 text-center text-sm text-slate-500">{shareNote}</p> : null}
        </div>

        {week ? (
          <div className="max-w-3xl mx-auto mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-serif font-bold text-church-burgundy">This Week</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!canGoBack}
                  onClick={() => openDay(shiftDay(week.monday, -7))}
                  className="min-h-[44px] px-4 rounded-full border border-slate-200 bg-white text-sm font-bold text-church-burgundy hover:border-church-gold disabled:opacity-40"
                >
                  <i className="fa-solid fa-arrow-left mr-1.5" aria-hidden="true"></i> Earlier week
                </button>
                {canGoForward ? (
                  <button
                    type="button"
                    onClick={() => openDay(shiftDay(week.monday, 7) >= today ? today : shiftDay(week.monday, 7))}
                    className="min-h-[44px] px-4 rounded-full border border-slate-200 bg-white text-sm font-bold text-church-burgundy hover:border-church-gold"
                  >
                    Later <i className="fa-solid fa-arrow-right ml-1.5" aria-hidden="true"></i>
                  </button>
                ) : null}
              </div>
            </div>
            <ul className="grid gap-2">
              {pastDays
                .slice()
                .reverse()
                .map((d) => {
                  const on = d.day === selected.day;
                  return (
                    <li key={d.day}>
                      <button
                        type="button"
                        onClick={() => openDay(d.day)}
                        aria-current={on ? 'true' : undefined}
                        className={`w-full text-left rounded-2xl border px-5 py-4 transition-colors ${on ? 'border-church-gold bg-church-gold/5' : 'border-slate-200 bg-white hover:border-church-gold/50'}`}
                      >
                        <span className="block text-xs font-bold uppercase tracking-widest text-church-gold">
                          {d.day === today ? 'Today' : formatDevotionalDate(d.day, { weekday: 'long', month: 'short', day: 'numeric' })}
                        </span>
                        <span className="block text-lg font-serif font-bold text-church-burgundy">{d.title}</span>
                        <span className="block text-sm text-slate-500">{d.ref}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ) : null}
      </section>
    </div>
  );
};

export default DailyDevotional;
