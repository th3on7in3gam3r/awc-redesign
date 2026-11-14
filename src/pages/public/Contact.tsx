import React from 'react';
import { Link } from 'react-router-dom';
import { CHURCH_CONTACT, SERVICE_TIMES } from '../../constants';

/**
 * /contact — address, phone, email and service times, all tappable.
 * (Previously /contact fell through to the homepage.)
 */
const Contact: React.FC = () => {
  const cards = [
    {
      icon: 'fa-phone',
      label: 'Call us',
      value: CHURCH_CONTACT.phoneDisplay,
      href: CHURCH_CONTACT.phoneHref,
      action: 'Tap to call',
    },
    {
      icon: 'fa-envelope',
      label: 'Email us',
      value: CHURCH_CONTACT.email,
      href: `mailto:${CHURCH_CONTACT.email}`,
      action: 'Send an email',
    },
    {
      icon: 'fa-location-dot',
      label: 'Visit us',
      value: `${CHURCH_CONTACT.street}, ${CHURCH_CONTACT.cityLine}`,
      href: CHURCH_CONTACT.mapsUrl,
      action: 'Get directions',
      external: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-church-burgundy pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-church-burgundy via-church-burgundy to-[#2a0202]"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="text-church-gold font-black tracking-[0.4em] uppercase text-xs mb-5 block">We&rsquo;d Love To Hear From You</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-5 serif">Contact Us</h1>
          <p className="text-lg md:text-xl text-white/75 font-light max-w-2xl mx-auto">
            Questions, prayer needs or planning your first visit? Reach us any of these ways.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {cards.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex flex-col bg-white rounded-[2rem] p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-church-gold/30 transition-all"
              >
                <span className="w-14 h-14 rounded-2xl bg-church-gold/10 text-church-gold flex items-center justify-center text-xl mb-5 group-hover:bg-church-gold group-hover:text-white transition-colors">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true"></i>
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{c.label}</span>
                <span className={`mt-1 font-bold text-church-burgundy [overflow-wrap:anywhere] ${c.label === 'Email us' ? 'text-[15px]' : 'text-lg'}`}>{c.value}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-church-gold">
                  {c.action} <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-[2rem] p-7 border border-gray-100">
              <h2 className="text-2xl font-bold text-church-burgundy serif mb-4">Service Times</h2>
              <ul className="space-y-3">
                {SERVICE_TIMES.map((s) => (
                  <li key={s.day} className="flex items-baseline justify-between gap-4 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                    <span>
                      <span className="block font-bold text-church-burgundy">{s.day}</span>
                      <span className="text-sm text-slate-500">{s.type}</span>
                    </span>
                    <span className="font-bold text-church-gold whitespace-nowrap">{s.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-church-burgundy text-white rounded-[2rem] p-7">
              <h2 className="text-2xl font-bold serif mb-3">More ways to connect</h2>
              <p className="text-white/75 mb-5">Plan a visit, join a ministry, or get the AWC Connect app for prayer requests and church updates.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/visit" className="text-center bg-church-gold hover:bg-white text-church-burgundy px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-colors">Plan a Visit</Link>
                <Link to="/connect" className="text-center border border-white/30 hover:bg-white hover:text-church-burgundy px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-colors">Get Connected</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
