import React from 'react';

/** Centered serif heading with gold rules (Leadership / Ministries). */
export const SectionHeading: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="text-center">
    <div className="flex items-center justify-center gap-4 md:gap-6">
      <span className="h-[2px] w-8 sm:w-24 md:w-40 bg-gradient-to-r from-transparent to-church-gold" aria-hidden="true" />
      <h2 className="font-serif font-bold text-church-burgundy text-[1.75rem] sm:text-3xl md:text-[2.6rem] leading-tight whitespace-nowrap">{title}</h2>
      <span className="h-[2px] w-8 sm:w-24 md:w-40 bg-gradient-to-l from-transparent to-church-gold" aria-hidden="true" />
    </div>
    {subtitle && <p className="mt-2 text-slate-600 text-base md:text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeading;
