
import React, { useState } from 'react';
import { MINISTRIES } from '../../constants';
import { Ministry } from '../../types';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/ui/SectionHeading';
import YouthMinistryDetail from '../../components/ministries/YouthMinistryDetail';
import WorshipArtsDetail from '../../components/ministries/WorshipArtsDetail';
import WomensMinistryDetail from '../../components/ministries/WomensMinistryDetail';
import PublicEventsDetail from '../../components/ministries/PublicEventsDetail';
import ChildrensMinistryDetail from '../../components/ministries/ChildrensMinistryDetail';

const Ministries: React.FC = () => {
  const [selectedMinistry, setSelectedMinistry] = useState<Ministry | null>(null);
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    setJoined(true);
    setTimeout(() => {
      setJoined(false);
      setSelectedMinistry(null);
    }, 3000);
  };

  if (selectedMinistry) {
    if (selectedMinistry.id === 'youth') {
      return (
        <YouthMinistryDetail
          onBack={() => setSelectedMinistry(null)}
          joined={joined}
          onJoin={handleJoin}
        />
      );
    }

    if (selectedMinistry.id === 'worship') {
      return (
        <WorshipArtsDetail
          onBack={() => setSelectedMinistry(null)}
          joined={joined}
          onJoin={handleJoin}
        />
      );
    }

    if (selectedMinistry.id === 'women') {
      return (
        <WomensMinistryDetail
          onBack={() => setSelectedMinistry(null)}
          joined={joined}
          onJoin={handleJoin}
        />
      );
    }

    if (selectedMinistry.id === 'outreach') {
      return (
        <PublicEventsDetail
          onBack={() => setSelectedMinistry(null)}
          joined={joined}
          onJoin={handleJoin}
        />
      );
    }

    if (selectedMinistry.id === 'children') {
      return (
        <ChildrensMinistryDetail
          onBack={() => setSelectedMinistry(null)}
          joined={joined}
          onJoin={handleJoin}
        />
      );
    }

    return (
      <div className="pt-32 pb-20 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={() => setSelectedMinistry(null)}
            className="mb-12 flex items-center gap-2 text-church-gold font-bold uppercase tracking-widest text-xs group"
          >
            <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Back to Ministries
          </button>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 animate-slide-up">
              <div className="w-20 h-20 bg-church-gold rounded-[2rem] flex items-center justify-center text-white text-3xl shadow-2xl shadow-church-gold/30">
                <i className={selectedMinistry.icon}></i>
              </div>
              <div>
                <span className="text-church-gold font-black tracking-[0.4em] uppercase text-xs mb-4 block">Get Involved</span>
                <h1 className="text-6xl font-bold text-church-burgundy serif leading-none mb-6">{selectedMinistry.name}</h1>
                <p className="text-xl text-slate-600 leading-relaxed font-light">
                  {selectedMinistry.description}
                </p>
              </div>

              <div className="space-y-6 pt-6">
                <div className="flex gap-4 items-start">
                  <div className="mt-1 text-church-gold"><i className="fa-solid fa-calendar-day"></i></div>
                  <div>
                    <h4 className="font-bold text-church-burgundy uppercase tracking-widest text-xs">Meeting Schedule</h4>
                    <p className="text-slate-500 text-sm">Every 2nd and 4th Saturday • 10:00 AM</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100 shadow-xl relative overflow-hidden">
                {joined ? (
                  <div className="text-center py-10 animate-fade-in">
                    <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-church-burgundy serif mb-2">Welcome to the Family!</h3>
                    <p className="text-slate-500">A ministry leader will reach out to you within 48 hours.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-church-burgundy serif mb-6">Join This Ministry</h3>
                    <form onSubmit={handleJoin} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input type="text" placeholder="Full Name" required className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-church-gold/20" />
                        <input type="email" placeholder="Email Address" required className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-church-gold/20" />
                      </div>
                      <div className="relative">
                        <select
                          required
                          defaultValue=""
                          className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-church-gold/20 appearance-none text-slate-600 font-medium"
                        >
                          <option value="" disabled>How did you hear about this ministry?</option>
                          <option value="service">Sunday Service Announcement</option>
                          <option value="social">Social Media (FB/Instagram)</option>
                          <option value="friend">Friend or Family Member</option>
                          <option value="website">Church Website</option>
                          <option value="community">Community Event</option>
                          <option value="other">Other</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-church-gold">
                          <i className="fa-solid fa-chevron-down text-xs"></i>
                        </div>
                      </div>
                      <button type="submit" className="w-full bg-church-burgundy text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-church-gold transition-all duration-500 shadow-lg">
                        Submit Application
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            <div className="relative animate-fade-in">
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl">
                <img src={selectedMinistry.imageUrl} className="w-full h-full object-cover" alt={selectedMinistry.name} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f1e5] min-h-screen">
      {/* Page header */}
      <section className="relative overflow-hidden bg-church-burgundy pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-church-burgundy via-church-burgundy to-[#2a0202]"></div>
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-church-gold/10 to-transparent pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <p className="text-church-gold font-bold uppercase tracking-[0.35em] text-[10px] mb-3">
            Discover Your Purpose
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white serif leading-tight mb-4">
            Our Ministries
          </h1>
          <p className="text-base md:text-lg text-white/70 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            Every member has a unique calling. Find where you belong and make an eternal impact in the Kingdom.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => {
                document.querySelector('.ministries-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="bg-church-gold hover:bg-white text-white hover:text-church-burgundy px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] transition-colors duration-300"
            >
              Explore Ministries
            </button>
            <Link
              to="/visit"
              className="border border-white/25 text-white hover:bg-white hover:text-church-burgundy px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] transition-colors duration-300 text-center"
            >
              Plan A Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="relative overflow-hidden bg-[#f8f1e5] pt-14 md:pt-20 pb-20 md:pb-24">
        <div className="relative max-w-6xl mx-auto px-4 md:px-6">
          <Link
            to="/leadership"
            className="flex items-center justify-between gap-4 rounded-2xl border border-[#ead9b8] bg-[#fffaf2] px-5 py-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <span>
              <span className="block text-[#a8842b] font-bold uppercase tracking-[0.22em] text-[10px]">Our Leadership</span>
              <span className="block font-serif font-bold text-church-burgundy text-lg">Meet our Pastor, First Lady and ministry leaders</span>
            </span>
            <span className="text-church-burgundy font-bold text-sm whitespace-nowrap">View <span aria-hidden="true">&rarr;</span></span>
          </Link>

          {/* Core Ministries */}
          <div className="ministries-section mt-16 md:mt-20 scroll-mt-28">
            <p className="text-center text-[#a8842b] font-bold uppercase tracking-[0.3em] text-xs mb-2">Get Involved</p>
            <SectionHeading title="Core Ministries" subtitle="Discover where your gifts and passions can make a difference in our community." />
            <div className="mt-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {MINISTRIES.map((ministry) => (
                  <button
                    key={ministry.id}
                    type="button"
                    onClick={() => setSelectedMinistry(ministry)}
                    className="group relative text-left aspect-[4/5] sm:aspect-[5/6] overflow-hidden rounded-2xl bg-church-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold focus-visible:ring-offset-2"
                  >
                    {ministry.imageUrl && (
                      <img
                        src={ministry.imageUrl}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        alt=""
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-church-burgundy via-church-burgundy/55 to-transparent" />
                    <div className="absolute inset-0 bg-church-burgundy/10 transition-colors duration-300 group-hover:bg-transparent" />
  
                    <div className="relative z-10 flex h-full flex-col justify-end p-5 md:p-6">
                      {ministry.icon && (
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-church-gold/15 text-church-gold text-sm backdrop-blur-sm">
                          <i className={ministry.icon} aria-hidden="true"></i>
                        </div>
                      )}
                      <h3 className="text-xl md:text-2xl font-bold text-white serif leading-snug mb-2">
                        {ministry.name}
                      </h3>
                      <p className="text-white/70 text-sm leading-relaxed line-clamp-2 mb-4 max-w-[28ch]">
                        {ministry.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-church-gold font-bold uppercase tracking-[0.18em] text-[10px]">
                        Explore
                        <i className="fa-solid fa-arrow-right text-[9px] transition-transform duration-300 group-hover:translate-x-1"></i>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discover Your Giftedness */}
      <section className="relative overflow-hidden border-t-4 border-church-gold bg-gradient-to-br from-[#7a1020] via-church-burgundy to-[#2a0202] py-12 md:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_120%,rgba(212,175,55,0.18),transparent_55%)]" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif font-bold text-white text-3xl md:text-4xl">Discover Your Giftedness</h2>
          <p className="mt-3 text-white/85 text-base md:text-lg">
            Use your God-given gifts to serve, lead, and make an eternal impact at AWC.
          </p>
          <button
            type="button"
            onClick={() => document.querySelector('.ministries-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs font-bold uppercase tracking-[0.14em] text-church-burgundy shadow-lg transition hover:brightness-110"
            style={{ backgroundImage: 'linear-gradient(180deg, #f6dc8c 0%, #d9b14f 70%, #b88f2f 100%)' }}
          >
            Find Your Place to Serve <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </section>

    </div>
  );
};

export default Ministries;
