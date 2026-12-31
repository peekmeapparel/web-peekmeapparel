import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Translations } from '../data/translations';

interface FaqSectionProps {
  t: Translations;
  onOpenFaq?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t, onOpenFaq }) => {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0]));

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <section id="faq" className="bg-[#f8f8f8] py-16 sm:py-24 border-b border-[#d4d4d4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
            {t.faq.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2.5">
            {t.faq.title}
          </h2>
          <div className="w-10 h-[3px] rounded-full bg-[#f97316] mx-auto" />
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndices.has(idx);
            return (
              <div
                key={idx}
                className={`faq-item bg-white rounded-2xl overflow-hidden border border-[#d4d4d4] ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-[#0d0d0d] cursor-pointer hover:bg-[#f8f8f8] transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown className="faq-chevron w-4 h-4 text-[#f97316] shrink-0 transition-transform" />
                </button>
                <div className="faq-content px-5">
                  <p className="text-sm text-[#525252] pb-4 leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        {onOpenFaq && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={onOpenFaq}
              className="px-6 py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer"
            >
              {t.faq.openAllBtn}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
