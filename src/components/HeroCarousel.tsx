import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../data/appData';
import { Translations } from '../data/translations';
import { drawWeavePreview } from '../lib/mockupEngine';

interface HeroCarouselProps {
  t: Translations;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ t }) => {
  const [currentHero, setCurrentHero] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const slideMeta = heroSlides[currentHero];
  const slideCopy = t.heroSlides[currentHero];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (canvasRef.current) {
      drawWeavePreview(canvasRef.current, slideMeta.color, slideMeta.weave, slideMeta.weight, 1);
    }
  }, [slideMeta]);

  const goPrev = () => setCurrentHero((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () => setCurrentHero((prev) => (prev + 1) % heroSlides.length);

  return (
    <>
      <section id="home" className="relative bg-[#0d0d0d] text-white overflow-hidden">
        <div className="absolute inset-0 hero-knit-bg opacity-60 pointer-events-none" />

        <div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 sm:py-20 lg:py-24"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-6" role="tablist" aria-label="Hero Slides">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === currentHero}
                    onClick={() => setCurrentHero(i)}
                    className={`h-[4px] rounded-full transition-all cursor-pointer ${
                      i === currentHero ? 'w-10 bg-[#f97316]' : 'w-6 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              <div className="min-h-[210px] sm:min-h-[235px] flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#d4d4d4] mb-3">
                  {slideCopy.kicker}
                </p>
                <h1
                  className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.2] mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {slideCopy.title}
                </h1>
                <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-4" />
                <p className="text-sm sm:text-base text-[#d4d4d4] leading-relaxed max-w-xl mb-8">
                  {slideCopy.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={slideMeta.ctaHref}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-[#0d0d0d] text-xs sm:text-sm font-bold uppercase tracking-wider border border-white hover:border-[#f97316] hover:bg-[#f2f2f2] transition-all whitespace-nowrap shrink-0"
                >
                  {slideCopy.ctaText}
                </a>
                <a
                  href="#belanja"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#d4d4d4] hover:text-white border-b border-transparent hover:border-[#f97316] pb-1 transition-all whitespace-nowrap shrink-0"
                >
                  {t.heroSecondaryCta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[440px]">
                <div className="aspect-[4/3] rounded-2xl bg-[#171717] border border-[#2e2e2e] overflow-hidden shadow-2xl relative">
                  <canvas
                    ref={canvasRef}
                    width={520}
                    height={390}
                    className="w-full h-full block object-cover"
                    aria-label={slideCopy.badge}
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-[#0d0d0d]/85 backdrop-blur-sm border border-[#2e2e2e] border-l-[3px] border-l-[#f97316] px-4 py-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {slideCopy.badge}
                    </span>
                    <span className="text-[10px] font-mono text-[#f97316]">MACRO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goPrev}
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/40 bg-black/40 text-white hover:border-[#f97316] flex items-center justify-center transition-all cursor-pointer"
          aria-label={t.heroPrevAria}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/40 bg-black/40 text-white hover:border-[#f97316] flex items-center justify-center transition-all cursor-pointer"
          aria-label={t.heroNextAria}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      <div className="bg-[#f8f8f8] border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold text-[#2e2e2e]">
          {t.highlights.map((text) => (
            <div key={text} className="flex items-center gap-2.5">
              <span className="w-1.5 h-4 rounded-full bg-[#f97316] shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
