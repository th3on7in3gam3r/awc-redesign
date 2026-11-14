import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DevotionalDay, fetchDevotionalWeek, formatDevotionalDate, shareDevotional } from '../../services/dailyDevotionalService';

/** If the feed can't load: an undated encouragement, not labelled "daily". */
const FALLBACK_VERSE = {
  text: '"But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint."',
  ref: 'Isaiah 40:31',
};

function excerpt(body: string, max = 220): string {
  const first = body.split(/\n{2,}/)[0].trim();
  if (first.length <= max) return first;
  return `${first.slice(0, first.lastIndexOf(' ', max)).trim()}…`;
}

/** Homepage "Daily Inspiration": today's devotional from AWC Vault (same as AWC Connect's Daily). */
const DailyInspiration: React.FC = () => {
  const [today, setToday] = useState<DevotionalDay | null>(null);
  const [failed, setFailed] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    let active = true;
    fetchDevotionalWeek()
      .then((w) => {
        if (!active) return;
        const d = w.days.find((x) => x.day === w.today) || null;
        setToday(d);
        if (!d) setFailed(true);
      })
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  const onShare = async () => {
    if (!today) return;
    const r = await shareDevotional(today, `${window.location.origin}/daily-devotional?day=${today.day}`);
    setNote(r === 'copied' ? 'Link copied!' : '');
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#fafafa]">
      <div className="absolute top-0 right-0 w-96 h-96 bg-church-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-church-burgundy/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <span className="text-church-gold font-bold uppercase tracking-[0.4em] text-[10px] block mb-3">
          {failed ? 'Verse of Encouragement' : 'Daily Inspiration'}
        </span>
        {today ? <p className="text-slate-500 text-sm font-semibold mb-6">{formatDevotionalDate(today.day)}</p> : <div className="mb-6" />}

        <div className="mb-8">
          <i className="fa-solid fa-quote-left text-4xl text-church-gold/20"></i>
        </div>

        {today ? (
          <>
            <h2 className="text-3xl md:text-5xl font-serif text-church-burgundy leading-tight mb-4">{today.title}</h2>
            {today.verseText ? (
              <p className="text-xl md:text-2xl font-serif italic text-church-burgundy/80 leading-relaxed mb-6 max-w-3xl mx-auto">{today.verseText}</p>
            ) : (
              <p className="text-lg text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto">{excerpt(today.body)}</p>
            )}
            <div className="flex items-center justify-center gap-3 mb-12">
              <div className="h-px w-12 bg-church-gold/30"></div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{today.ref}</p>
              <div className="h-px w-12 bg-church-gold/30"></div>
            </div>
          </>
        ) : failed ? (
          <>
            <h2 className="text-3xl md:text-5xl font-serif italic text-church-burgundy leading-relaxed mb-8">{FALLBACK_VERSE.text}</h2>
            <div className="flex items-center justify-center gap-3 mb-12">
              <div className="h-px w-12 bg-church-gold/30"></div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{FALLBACK_VERSE.ref}</p>
              <div className="h-px w-12 bg-church-gold/30"></div>
            </div>
          </>
        ) : (
          <div className="h-40 flex items-center justify-center" role="status" aria-label="Loading today's devotional">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-church-gold rounded-full animate-spin"></div>
          </div>
        )}

        <div className="flex justify-center gap-4 flex-wrap">
          {today ? (
            <button
              type="button"
              onClick={() => void onShare()}
              className="bg-white border border-slate-200 hover:border-church-gold text-slate-600 hover:text-church-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm flex items-center gap-2"
            >
              <i className="fa-solid fa-share-nodes"></i> {note || 'Share'}
            </button>
          ) : null}
          <Link
            to="/daily-devotional"
            className="bg-church-burgundy hover:bg-church-gold text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-lg flex items-center gap-2"
          >
            <i className="fa-solid fa-book-open"></i> {today ? "Read Today's Devotional" : 'Read a Devotional'}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DailyInspiration;
