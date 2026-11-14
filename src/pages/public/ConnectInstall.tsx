import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { CONNECT_DISPLAY, CONNECT_URL, INSTALL_STEPS, Platform, detectPlatform } from '../../components/ui/connectApp';

/** /connect/install — big, step-by-step help for adding AWC Connect to an iPhone or Android phone. */
const ConnectInstall: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('ios');
  const [isPhone, setIsPhone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const detected = detectPlatform();
    if (detected) {
      setPlatform(detected);
      setIsPhone(true);
    }
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(CONNECT_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', CONNECT_URL);
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'AWC Connect', text: 'Get the AWC Connect app — church in your pocket.', url: CONNECT_URL });
      } catch {
        /* cancelled */
      }
      return;
    }
    void copyLink();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-church-burgundy pt-32 pb-14 md:pt-40 md:pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-church-burgundy via-church-burgundy to-[#2a0202]"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <img src="/images/awc-connect-icon.png" alt="" className="w-16 h-16 rounded-2xl mx-auto mb-5 ring-2 ring-church-gold/60" />
          <h1 className="text-4xl md:text-6xl font-bold text-white serif mb-4">Add AWC Connect to Your Phone</h1>
          <p className="text-lg text-white/75 font-light">It takes about a minute, and thereIt takes about a minute. No app store, no password to remember.rsquo;s no app store needed.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-6">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-gray-100 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-church-burgundy serif">Which phone do you have?</h2>
              <div className="flex bg-gray-100 rounded-full p-1 text-sm font-bold" role="tablist" aria-label="Choose your phone">
                {(['ios', 'android'] as Platform[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="tab"
                    aria-selected={platform === p}
                    onClick={() => setPlatform(p)}
                    className={`min-h-[44px] px-5 rounded-full transition-colors ${platform === p ? 'bg-church-burgundy text-white' : 'text-church-burgundy'}`}
                  >
                    <i className={`fa-brands ${p === 'ios' ? 'fa-apple' : 'fa-android'} mr-2`} aria-hidden="true"></i>
                    {p === 'ios' ? 'iPhone' : 'Android'}
                  </button>
                ))}
              </div>
            </div>

            <ol className="space-y-5">
              {INSTALL_STEPS[platform].map((step, i) => (
                <li key={i} className="flex items-start gap-4 text-lg text-slate-700">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-church-gold text-church-burgundy font-black flex items-center justify-center">{i + 1}</span>
                  <span className="pt-1.5 leading-snug">
                    <i className={`${step.icon} text-church-gold mr-2`} aria-hidden="true"></i>
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
            <p className="text-base text-slate-500 mt-6">The AWC Connect icon will appear on your home screen like any other app.</p>

            <a
              href={CONNECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 w-full bg-church-gold hover:bg-church-burgundy hover:text-white text-church-burgundy font-black text-lg px-8 py-5 rounded-2xl transition-colors"
            >
              <i className="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
              Open AWC Connect
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {!isPhone ? (
              <div className="bg-white rounded-[2rem] p-6 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-church-burgundy text-xs font-black uppercase tracking-[0.25em] mb-1">On a computer?</p>
                <p className="text-gray-500 text-sm mb-4">Scan this with your phone&rsquo;s camera</p>
                <QRCode value={CONNECT_URL} size={170} level="M" bgColor="#FFFFFF" fgColor="#000000" title="Scan to open AWC Connect" />
              </div>
            ) : null}
            <div className={`bg-white rounded-[2rem] p-6 border border-gray-100 ${isPhone ? 'sm:col-span-2' : ''}`}>
              <p className="text-church-burgundy text-xs font-black uppercase tracking-[0.25em] mb-2">Share it with family</p>
              <p className="font-mono text-slate-600 mb-4 break-all">{CONNECT_DISPLAY}</p>
              <button
                type="button"
                onClick={() => void (isPhone ? share() : copyLink())}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-xl bg-church-burgundy text-white font-bold"
              >
                <i className={`fa-solid ${copied ? 'fa-check' : isPhone ? 'fa-share-nodes' : 'fa-link'}`} aria-hidden="true"></i>
                {copied ? 'Link copied!' : isPhone ? 'Share the link' : 'Copy the link'}
              </button>
            </div>
          </div>

          <p className="text-center text-slate-600">
            Still stuck? <Link to="/contact" className="font-bold text-church-burgundy underline underline-offset-4">Contact us</Link> and we&rsquo;ll help you set it up.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ConnectInstall;
