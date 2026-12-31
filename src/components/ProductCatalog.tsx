import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CatalogCarouselItem,
  Lang,
  catalogCarouselItems,
} from '../data/appData';
import { Translations } from '../data/translations';

interface ProductCatalogProps {
  lang: Lang;
  t: Translations;
}

const TOTAL_ITEMS = catalogCarouselItems.length;
const EXTENDED_SLIDES: Array<CatalogCarouselItem & { cloneKey: string; realIndex: number }> = [
  ...catalogCarouselItems.map((item, i) => ({ ...item, cloneKey: `prev-${item.id}`, realIndex: i })),
  ...catalogCarouselItems.map((item, i) => ({ ...item, cloneKey: `curr-${item.id}`, realIndex: i })),
  ...catalogCarouselItems.map((item, i) => ({ ...item, cloneKey: `next-${item.id}`, realIndex: i })),
];

function getVisibleCount(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ lang, t }) => {
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [activeIndex, setActiveIndex] = useState<number>(TOTAL_ITEMS);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const hasDraggedRef = useRef<boolean>(false);
  const isLockedRef = useRef<boolean>(false);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => setVisibleCount(getVisibleCount());
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const normalizeIndex = useCallback((idx: number) => {
    let target = idx;
    if (target >= TOTAL_ITEMS * 2) {
      target = target - TOTAL_ITEMS;
    } else if (target < TOTAL_ITEMS) {
      target = target + TOTAL_ITEMS;
    }
    return target;
  }, []);

  const finishTransition = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    setActiveIndex((current) => {
      const wrapped = normalizeIndex(current);
      if (wrapped !== current) {
        setIsAnimating(false);
        return wrapped;
      }
      return current;
    });

    isLockedRef.current = false;
  }, [normalizeIndex]);

  useEffect(() => {
    if (!isAnimating) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }
  }, [isAnimating]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      if (isLockedRef.current) return;
      isLockedRef.current = true;
      setIsAnimating(true);
      setActiveIndex((prev) => {
        const next = prev + delta;
        if (next < 1 || next > TOTAL_ITEMS * 3 - visibleCount - 1) {
          return normalizeIndex(prev) + delta;
        }
        return next;
      });
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        finishTransition();
      }, 560);
    },
    [finishTransition, normalizeIndex, visibleCount]
  );

  const handleNext = useCallback(() => stepBy(1), [stepBy]);
  const handlePrev = useCallback(() => stepBy(-1), [stepBy]);

  const handleDotClick = (targetRealIndex: number) => {
    if (isLockedRef.current) return;
    setIsAnimating(true);
    setActiveIndex(TOTAL_ITEMS + targetRealIndex);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerStartXRef.current = e.clientX;
    hasDraggedRef.current = false;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }
    setDragOffset(dx);
  };

  const handlePointerEnd = () => {
    if (pointerStartXRef.current === null) return;
    const dx = dragOffset;
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (dx <= -50) {
      handleNext();
    } else if (dx >= 50) {
      handlePrev();
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % TOTAL_ITEMS));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + TOTAL_ITEMS) % TOTAL_ITEMS
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const currentRealIndex = ((activeIndex % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS;
  const slidePercent = (activeIndex * 100) / visibleCount;
  const trackTransform = isDragging
    ? `translateX(calc(-${slidePercent}% + ${dragOffset}px))`
    : `translateX(-${slidePercent}%)`;

  const activeLightboxItem =
    lightboxIndex !== null ? catalogCarouselItems[lightboxIndex] : null;

  return (
    <section id="belanja" className="bg-white py-16 sm:py-24 border-b border-[#e5e5e5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
            {t.catalog.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2">
            {t.catalog.title}
          </h2>
          <div className="w-10 h-[3px] rounded-full bg-[#f97316]" />
        </div>

        <div className="relative flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={lang === 'en' ? 'Previous item' : 'Geser ke kiri'}
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#e5e5e5] hover:border-[#0d0d0d] text-[#0d0d0d] flex items-center justify-center shadow-sm hover:shadow transition-all cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="flex-1 overflow-hidden select-none touch-pan-y"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={() => {
              if (pointerStartXRef.current !== null) handlePointerEnd();
            }}
          >
            <div
              ref={trackRef}
              onTransitionEnd={(e) => {
                if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
                finishTransition();
              }}
              className={`flex ${
                isAnimating && !isDragging
                  ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : 'transition-none'
              }`}
              style={{ transform: trackTransform }}
            >
              {EXTENDED_SLIDES.map((item) => {
                const title = lang === 'en' ? item.titleEn : item.title;
                const subtitle = lang === 'en' ? item.subtitleEn : item.subtitle;

                return (
                  <div
                    key={item.cloneKey}
                    className="shrink-0 w-full sm:w-1/2 lg:w-1/3 px-2 sm:px-2.5"
                  >
                    <article
                      onClick={() => {
                        if (hasDraggedRef.current) return;
                        setLightboxIndex(item.realIndex);
                      }}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-square rounded-2xl bg-[#f2f2f2] overflow-hidden flex items-center justify-center mb-4">
                        <img
                          src={item.imageUrl}
                          alt={title}
                          draggable={false}
                          loading="lazy"
                          className="w-full h-full object-contain mix-blend-multiply p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="px-0.5">
                        <h3 className="text-[15px] sm:text-base font-bold text-[#0d0d0d] leading-snug group-hover:text-[#f97316] transition-colors">
                          {title}
                        </h3>
                        <p className="text-xs text-[#737373] mt-1">{subtitle}</p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label={lang === 'en' ? 'Next item' : 'Geser ke kanan'}
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#e5e5e5] hover:border-[#0d0d0d] text-[#0d0d0d] flex items-center justify-center shadow-sm hover:shadow transition-all cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {catalogCarouselItems.map((item, idx) => {
            const isActive = idx === currentRealIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleDotClick(idx)}
                aria-label={`${lang === 'en' ? 'Go to slide' : 'Ke gambar'} ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-7 bg-[#0d0d0d]'
                    : 'w-2 bg-[#d4d4d4] hover:bg-[#a3a3a3]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={lang === 'en' ? 'Close preview' : 'Tutup pratinjau'}
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0d0d0d] flex items-center justify-center shadow cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-[#f2f2f2] aspect-[4/5] max-h-[72vh] w-full flex items-center justify-center overflow-hidden">
              <img
                src={activeLightboxItem.imageUrl}
                alt={lang === 'en' ? activeLightboxItem.titleEn : activeLightboxItem.title}
                className="w-full h-full object-contain mix-blend-multiply p-2"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + TOTAL_ITEMS) % TOTAL_ITEMS)
                }
                aria-label={lang === 'en' ? 'Previous image' : 'Gambar sebelumnya'}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0d0d0d] flex items-center justify-center shadow cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % TOTAL_ITEMS)}
                aria-label={lang === 'en' ? 'Next image' : 'Gambar berikutnya'}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0d0d0d] flex items-center justify-center shadow cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0d0d0d]">
                  {lang === 'en' ? activeLightboxItem.titleEn : activeLightboxItem.title}
                </h3>
                <p className="text-xs text-[#737373] mt-0.5">
                  {lang === 'en' ? activeLightboxItem.subtitleEn : activeLightboxItem.subtitle}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#525252] bg-[#f2f2f2] px-3 py-1.5 rounded-full whitespace-nowrap">
                {lightboxIndex + 1} / {TOTAL_ITEMS}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
