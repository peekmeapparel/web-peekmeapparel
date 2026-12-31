import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { WA_NUMBER } from '../data/appData';
import { Translations } from '../data/translations';

interface FaqPageProps {
  t: Translations;
  initialOpenId?: string | null;
  focusVersion?: number;
  onBackHome: () => void;
  onOpenGuide: () => void;
  onOpenStudio: () => void;
}

type FaqCategoryFilter = 'all' | 'order' | 'fabric' | 'printing' | 'production' | 'warranty';

const CATEGORY_ICONS: Record<Exclude<FaqCategoryFilter, 'all'>, React.FC<{ className?: string }>> = {
  order: ShoppingBag,
  fabric: Sparkles,
  printing: HelpCircle,
  production: Truck,
  warranty: ShieldCheck,
};

export const FaqPage: React.FC<FaqPageProps> = ({
  t,
  initialOpenId,
  focusVersion,
  onBackHome,
  onOpenGuide,
  onOpenStudio,
}) => {
  const fp = t.faqPage;
  const [activeCategory, setActiveCategory] = useState<FaqCategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(['moq', 'fabric-options']));

  useEffect(() => {
    if (!initialOpenId) return;
    setActiveCategory('all');
    setQuery('');
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(initialOpenId);
      return next;
    });
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`faq-item-${initialOpenId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [initialOpenId, focusVersion]);

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of fp.categories) map[c.id] = c.label;
    return map;
  }, [fp.categories]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: fp.items.length };
    for (const c of fp.categories) counts[c.id] = 0;
    for (const item of fp.items) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [fp.items, fp.categories]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fp.items.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = `${item.q} ${item.a} ${item.tip || ''} ${categoryLabelMap[item.category] || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [fp.items, activeCategory, query, categoryLabelMap]);

  const toggleId = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allShownOpen =
    filteredItems.length > 0 && filteredItems.every((item) => openIds.has(item.id));

  const handleToggleAll = () => {
    if (allShownOpen) {
      setOpenIds((prev) => {
        const next = new Set(prev);
        filteredItems.forEach((i) => next.delete(i.id));
        return next;
      });
    } else {
      setOpenIds((prev) => {
        const next = new Set(prev);
        filteredItems.forEach((i) => next.add(i.id));
        return next;
      });
    }
  };

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(fp.waConsultText)}`;

  return (
    <div className="bg-white text-[#0d0d0d] min-h-[75vh]">
      {/* 1. Editorial Hero Banner with Search */}
      <section className="relative bg-[#0d0d0d] text-white overflow-hidden border-b border-[#2e2e2e]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#a3a3a3] mb-4"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {fp.breadcrumbHome}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#737373]" />
            <span className="text-white font-semibold">{fp.breadcrumbFaq}</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
              {fp.heroTitle}
            </h1>
            <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-4" />
            <p className="text-sm sm:text-base text-[#d4d4d4] leading-relaxed max-w-2xl mb-8">
              {fp.heroSubtitle}
            </p>

            {/* Instant Search Bar */}
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-[#737373] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={fp.searchPlaceholder}
                aria-label={fp.searchPlaceholder}
                className="w-full rounded-xl bg-white text-[#0d0d0d] placeholder:text-[#737373] pl-11 pr-20 py-3.5 text-sm font-medium border border-[#d4d4d4] focus:outline-none focus:border-[#f97316]"
              />
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider text-[#525252] hover:bg-[#f2f2f2] hover:text-[#0d0d0d] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  {fp.clearSearch}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Highlights Strip */}
      <section className="bg-[#f8f8f8] border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {fp.highlights.map((h) => (
              <div
                key={h.label}
                className="bg-white rounded-2xl border border-[#d4d4d4] px-4 py-3.5 flex flex-col justify-center"
              >
                <span className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] leading-none mb-1 tabular-nums">
                  {h.value}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                  {h.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Filterable FAQ Accordion Content */}
      <section className="py-14 sm:py-20 border-b border-[#d4d4d4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#0d0d0d] text-white border-[#0d0d0d] border-b-2 border-b-[#f97316]'
                  : 'bg-[#f8f8f8] text-[#2e2e2e] border-[#d4d4d4] hover:border-[#0d0d0d]'
              }`}
            >
              {fp.allCategoryLabel} ({categoryCounts.all})
            </button>
            {fp.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0d0d0d] text-white border-[#0d0d0d] border-b-2 border-b-[#f97316]'
                      : 'bg-[#f8f8f8] text-[#2e2e2e] border-[#d4d4d4] hover:border-[#0d0d0d]'
                  }`}
                >
                  {cat.label} ({categoryCounts[cat.id] || 0})
                </button>
              );
            })}
          </div>

          {/* Count + Expand/Collapse All Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#d4d4d4]">
            <p className="text-xs font-semibold text-[#525252] tabular-nums">
              {fp.resultCount(filteredItems.length, fp.items.length)}
            </p>
            {filteredItems.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAll}
                className="text-xs font-bold uppercase tracking-wider text-[#0d0d0d] hover:text-[#f97316] transition-colors cursor-pointer"
              >
                {allShownOpen ? fp.collapseAll : fp.expandAll}
              </button>
            )}
          </div>

          {/* Accordion List or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#d4d4d4] flex items-center justify-center mx-auto mb-3">
                <HelpCircle className="w-7 h-7 text-[#737373]" />
              </div>
              <h2 className="text-lg font-extrabold text-[#0d0d0d] mb-1.5">{fp.emptyTitle}</h2>
              <p className="text-sm text-[#525252] max-w-md mx-auto mb-6">{fp.emptySub}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white text-[#0d0d0d] border border-[#0d0d0d] text-xs font-bold uppercase tracking-wider hover:bg-[#f2f2f2] cursor-pointer"
                >
                  {fp.clearSearch}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316]"
                >
                  <MessageCircle className="w-4 h-4 text-[#f97316]" />
                  {fp.ctaWa}
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item) => {
                const isOpen = openIds.has(item.id) || query.trim().length >= 2;
                const Icon = CATEGORY_ICONS[item.category];
                return (
                  <div
                    key={item.id}
                    id={`faq-item-${item.id}`}
                    className={`rounded-2xl overflow-hidden border transition-colors ${
                      isOpen
                        ? 'border-[#0d0d0d] bg-white shadow-sm'
                        : 'border-[#d4d4d4] bg-white hover:border-[#737373]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleId(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-[#f8f8f8] transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f97316] mb-1.5">
                          <Icon className="w-3.5 h-3.5" />
                          {categoryLabelMap[item.category]}
                        </span>
                        <p className="text-sm sm:text-[15px] font-bold text-[#0d0d0d] leading-snug">
                          {item.q}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#f97316] shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#f2f2f2] space-y-3.5">
                        <p className="text-sm text-[#2e2e2e] leading-relaxed">{item.a}</p>
                        {item.tip && (
                          <div className="rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] border-l-[3px] border-l-[#e4cea4] px-4 py-3 flex items-start gap-2.5">
                            <Lightbulb className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                            <p className="text-xs text-[#525252] leading-relaxed">
                              <strong className="text-[#0d0d0d] uppercase tracking-wider text-[10px] mr-1.5">
                                {fp.tipLabel}:
                              </strong>
                              {item.tip}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Bottom Support CTA Band */}
      <section className="bg-[#0d0d0d] text-white py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#e4cea4] mb-3">
            {fp.ctaKicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{fp.ctaTitle}</h2>
          <div className="w-10 h-[3px] rounded-full bg-[#f97316] mx-auto mb-4" />
          <p className="text-sm text-[#d4d4d4] max-w-2xl mx-auto mb-8 leading-relaxed">
            {fp.ctaSub}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {fp.ctaWa}
            </a>
            <button
              type="button"
              onClick={onOpenGuide}
              className="px-5 py-3 rounded-xl bg-white text-[#0d0d0d] hover:bg-[#e4cea4] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {fp.ctaGuide}
            </button>
            <button
              type="button"
              onClick={onOpenStudio}
              className="px-5 py-3 rounded-xl bg-[#171717] text-white border border-[#525252] hover:border-[#f97316] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {fp.ctaStudio}
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent text-[#d4d4d4] border border-[#525252] hover:border-white hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {fp.backToHome.replace(/^←\s*/, '')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
