import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { CONNECT_DISPLAY, CONNECT_FEATURES, CONNECT_INSTALL_PATH, CONNECT_URL, detectPlatform } from './connectApp';

/**
 * AWC Connect promo for the Home page — a short introduction and one clear
 * call to action. The iPhone / Android install steps live on /connect/install.
 */
const ConnectAppPromo: React.FC = () => {
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    setIsPhone(detectPlatform() !== null);
  }, []);

  return (
    <section id="connect-app" className="py-16 md:py-20 bg-church-burgundy relative overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-church-gold/10 to-transparent"></div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
          <div className="text-white space-y-7">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img src="/images/awc-connect-icon.png" alt="" className="w-12 h-12 rounded-2xl shadow-lg ring-2 ring-church-gold/60" />
                <div>
                  <span className="text-church-gold font-black tracking-[0.3em] uppercase text-xs block">AWC Connect</span>
                  <span className="inline-flex items-center gap-1.5 mt-1 text-[11px] font-bold uppercase tracking-wider text-white bg-church-gold/90 px-2.5 py-0.5 rounded-full">
                    <i className="fa-solid fa-star text-[9px]"></i> Free · iPhone &amp; Android
                  </span>
                </div>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold serif mb-4 leading-tight">Church in Your Pocket</h2>
              <p className="text-lg text-white/85 font-light leading-relaxed max-w-xl">
                Watch sermons, send prayer requests, give securely and get event updates — all in the AWC Connect app. No app store needed.
              </p>
            </div>

            <ul className="flex flex-wrap gap-2.5 max-w-xl">
              {CONNECT_FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm">
                  <i className={`${f.icon} text-church-gold text-xs`} aria-hidden="true"></i>
                  {f.label}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={CONNECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-church-gold hover:bg-white text-church-burgundy font-black text-lg px-8 py-4 rounded-2xl shadow-2xl shadow-black/30 transition-all"
              >
                <i className="fa-solid fa-mobile-screen-button text-xl" aria-hidden="true"></i>
                Open AWC Connect
                <i className="fa-solid fa-arrow-right text-sm transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
              </a>
              <Link
                to={CONNECT_INSTALL_PATH}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] text-base font-bold text-church-gold hover:text-white underline underline-offset-4 transition-colors"
              >
                <i className="fa-solid fa-circle-question" aria-hidden="true"></i>
                How to add it to your phone
              </Link>
            </div>
          </div>

          {/* Computers: a QR to scan with a phone. Phones skip it (you can't scan your own screen). */}
          {!isPhone ? (
            <div className="hidden md:flex flex-col items-center bg-white rounded-[2rem] shadow-2xl p-6 w-[260px] justify-self-center">
              <p className="text-church-burgundy text-xs font-black uppercase tracking-[0.25em] mb-1">Scan with your phone</p>
              <p className="text-gray-500 text-xs mb-4">Open your camera and point it here</p>
              <div className="bg-white p-3 rounded-xl ring-1 ring-gray-100">
                <QRCode value={CONNECT_URL} size={180} level="M" bgColor="#FFFFFF" fgColor="#000000" title="Scan to open AWC Connect" />
              </div>
              <span className="mt-4 text-church-burgundy text-sm font-bold">{CONNECT_DISPLAY}</span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default ConnectAppPromo;
