import React from 'react';
import { Link } from 'react-router-dom';
import { CHURCH_CONTACT } from '../../constants';
import { CONNECT_INSTALL_PATH, CONNECT_URL } from '../../components/ui/connectApp';

/**
 * /connect — every way to get connected with AWC in one place.
 * (Previously /connect fell through to the homepage.)
 */
const Connect: React.FC = () => {
  const ways: { icon: string; title: string; text: string; to?: string; href?: string; cta: string }[] = [
    { icon: 'fa-mobile-screen-button', title: 'Get the AWC Connect app', text: 'Sermons, prayer requests, giving and event updates on your phone.', href: CONNECT_URL, cta: 'Open AWC Connect' },
    { icon: 'fa-location-dot', title: 'Plan your first visit', text: 'Service times, directions and what to expect on Sunday.', to: '/visit', cta: 'Plan a visit' },
    { icon: 'fa-people-group', title: 'Join a ministry', text: 'Find a place to serve, grow and build friendships.', to: '/ministries', cta: 'See ministries' },
    { icon: 'fa-calendar-days', title: 'Come to an event', text: 'Fellowship, worship nights and family celebrations.', to: '/events', cta: 'See events' },
    { icon: 'fa-comment-sms', title: 'Get text updates', text: 'Service reminders and church news by text message.', to: '/sms', cta: 'Text sign-up' },
    { icon: 'fa-envelope', title: 'Talk to us', text: `Call ${CHURCH_CONTACT.phoneDisplay} or email ${CHURCH_CONTACT.email}.`, to: '/contact', cta: 'Contact us' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-church-burgundy pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-church-burgundy via-church-burgundy to-[#2a0202]"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="text-church-gold font-black tracking-[0.4em] uppercase text-xs mb-5 block">Where Everybody Is Somebody</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-5 serif">Get Connected</h1>
          <p className="text-lg md:text-xl text-white/75 font-light max-w-2xl mx-auto">
            There&rsquo;s a place for you in the AWC family. Here&rsquo;s how to take your next step.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ways.map((w) => {
            const inner = (
              <>
                <span className="w-14 h-14 rounded-2xl bg-church-gold/10 text-church-gold flex items-center justify-center text-xl mb-5 group-hover:bg-church-gold group-hover:text-white transition-colors">
                  <i className={`fa-solid ${w.icon}`} aria-hidden="true"></i>
                </span>
                <h2 className="text-xl font-bold text-church-burgundy serif mb-2">{w.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed flex-1">{w.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-church-gold">
                  {w.cta} <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
                </span>
              </>
            );
            const cls = 'group flex flex-col bg-white rounded-[2rem] p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-church-gold/30 transition-all';
            return w.href ? (
              <a key={w.title} href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
            ) : (
              <Link key={w.title} to={w.to!} className={cls}>{inner}</Link>
            );
          })}
        </div>
        <p className="text-center text-slate-600 mt-10">
          New to the app?{' '}
          <Link to={CONNECT_INSTALL_PATH} className="font-bold text-church-burgundy underline underline-offset-4">See how to add AWC Connect to your phone</Link>
        </p>
      </section>
    </div>
  );
};

export default Connect;
