import React from 'react';
import { Translations } from '../data/translations';

interface AboutSectionProps {
  t: Translations;
  onOpenAbout?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t, onOpenAbout }) => {
  return (
    <section id="tentang" className="bg-[#0d0d0d] text-white py-16 sm:py-20 border-b border-[#2e2e2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#a3a3a3] mb-2">
            {t.about.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-3">
            {t.about.title}
          </h2>
          <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-4" />
          <p className="text-sm sm:text-base text-[#d4d4d4] leading-relaxed">
            {t.about.bodyBefore}
            <span className="text-white font-semibold">@peekmeapparel</span>
            {t.about.bodyAfter}
          </p>
          {onOpenAbout && (
            <button
              type="button"
              onClick={onOpenAbout}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171717] text-white text-xs font-bold uppercase tracking-wider border border-[#525252] hover:border-[#f97316] transition-colors cursor-pointer"
            >
              {t.about.readMoreBtn}
            </button>
          )}
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          {t.about.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#171717] rounded-2xl border border-[#2e2e2e] border-t-2 border-t-[#f97316] p-5"
            >
              <p className="text-2xl font-extrabold text-white tabular-nums">{stat.value}</p>
              <p className="text-xs text-[#a3a3a3] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
