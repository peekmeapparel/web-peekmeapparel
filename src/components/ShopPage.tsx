import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ImagePlus,
  Minus,
  Plus,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ALL_FITS,
  ALL_PATTERNS,
  ALL_SIZES,
  ColorFamilyId,
  ColorPattern,
  FINISHING_METHODS,
  FabricType,
  FinishingMethod,
  FitType,
  GarmentSize,
  Lang,
  ProductId,
  ProductItem,
  ProductVariant,
  ShopFilterPreset,
  WA_NUMBER,
  colorFamiliesData,
  fabricSpecs,
} from '../data/appData';
import { Translations, translateFinishingLabel } from '../data/translations';
import { renderMockupToCanvas, resolveSilhouetteId } from '../lib/mockupEngine';

type SortOption = 'recommended' | 'styleAsc' | 'styleDesc' | 'nameAsc' | 'nameDesc' | 'popular';

interface VariantCanvasThumbProps {
  product: ProductItem;
  colorHex: string;
  width: number;
  height: number;
  bg?: 'light' | 'studio';
  className?: string;
}

const VariantCanvasThumb: React.FC<VariantCanvasThumbProps> = ({
  product,
  colorHex,
  width,
  height,
  bg = 'light',
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    renderMockupToCanvas(ref.current, {
      productId: product.id,
      silhouetteId: resolveSilhouetteId(product.id, product.categoryKey),
      product,
      fabricType: product.defaultFabric,
      weight: '24s',
      colorHex,
      mode: 'textured',
      bg,
      area: product.areas[0] || 'Dada Tengah',
      showGuide: false,
      visorColor: '#5c1e26',
      strapColor: '#1d4ed8',
    });
  }, [product, colorHex, bg]);

  return <canvas ref={ref} width={width} height={height} className={className} />;
};

interface FilterAccordionProps {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const FilterAccordion: React.FC<FilterAccordionProps> = ({
  title,
  open,
  onToggle,
  children,
}) => (
  <div className="border-b border-[#d4d4d4] py-4">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="w-full flex items-center justify-between text-sm font-bold text-[#0d0d0d] cursor-pointer hover:text-[#f97316] transition-colors"
    >
      <span>{title}</span>
      {open ? <Minus className="w-4 h-4 shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
    </button>
    {open && <div className="mt-3.5">{children}</div>}
  </div>
);

interface ShopPageProps {
  lang: Lang;
  t: Translations;
  products: ProductItem[];
  localOverrides: Record<string, string>;
  initialPreset: ShopFilterPreset;
  presetVersion: number;
  onBackHome: () => void;
  onOpenDetail: (productId: ProductId) => void;
  onOpenManager: () => void;
  onImageLoad?: (productId: ProductId, img: HTMLImageElement) => void;
}

interface FilterState {
  category: 'all' | ProductItem['categoryKey'];
  productId: ProductId | null;
  sizes: GarmentSize[];
  fits: FitType[];
  fabrics: FabricType[];
  colorFamilies: ColorFamilyId[];
  patterns: ColorPattern[];
  printings: FinishingMethod[];
  searchQuery: string;
}

function getProductFabrics(p: ProductItem): FabricType[] {
  return p.supportedFabrics && p.supportedFabrics.length > 0
    ? p.supportedFabrics
    : [p.defaultFabric];
}

function getProductColorFamilies(p: ProductItem): ColorFamilyId[] {
  const customFams = p.variants.filter((v) => v.id.startsWith('uv-')).map((v) => v.family);
  return Array.from(new Set([...p.colorFamilies, ...customFams]));
}

function getProductPatterns(p: ProductItem): ColorPattern[] {
  const customPats = p.variants.filter((v) => v.id.startsWith('uv-')).map((v) => v.pattern);
  return Array.from(new Set([...p.colorPatterns, ...customPats]));
}

function matchesFilters(
  p: ProductItem,
  f: FilterState,
  ignore?: keyof FilterState
): boolean {
  if (ignore !== 'productId' && f.productId && p.id !== f.productId) return false;
  if (ignore !== 'category' && f.category !== 'all' && p.categoryKey !== f.category) return false;
  if (ignore !== 'sizes' && f.sizes.length > 0 && !f.sizes.some((s) => p.sizes.includes(s))) {
    return false;
  }
  if (ignore !== 'fits' && f.fits.length > 0 && !f.fits.includes(p.fit)) return false;
  if (ignore !== 'fabrics' && f.fabrics.length > 0) {
    const fams = getProductFabrics(p);
    if (!f.fabrics.some((fb) => fams.includes(fb))) return false;
  }
  if (ignore !== 'colorFamilies' && f.colorFamilies.length > 0) {
    const cFams = getProductColorFamilies(p);
    if (!f.colorFamilies.some((cf) => cFams.includes(cf))) return false;
  }
  if (ignore !== 'patterns' && f.patterns.length > 0) {
    const pats = getProductPatterns(p);
    if (!f.patterns.some((pt) => pats.includes(pt))) return false;
  }
  if (
    ignore !== 'printings' &&
    f.printings.length > 0 &&
    !f.printings.some((pr) => p.printingMethods.includes(pr))
  ) {
    return false;
  }
  if (ignore !== 'searchQuery' && f.searchQuery.trim()) {
    const q = f.searchQuery.toLowerCase().trim();
    const colorFamLabels = p.colorFamilies
      .map((cf) => {
        const def = colorFamiliesData.find((d) => d.id === cf);
        return def ? `${def.labelId} ${def.labelEn}` : cf;
      })
      .join(' ');
    const variantColors = p.variants.map((v) => `${v.colorName} ${v.pattern}`).join(' ');
    const haystack = [
      p.name,
      p.styleId,
      p.category,
      p.material,
      p.materialEn,
      p.printing,
      p.portfolio,
      p.portfolioEn,
      p.fit,
      colorFamLabels,
      variantColors,
    ]
      .join(' ')
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  lang,
  t,
  products,
  localOverrides,
  initialPreset,
  presetVersion,
  onBackHome,
  onOpenDetail,
  onOpenManager,
  onImageLoad,
}) => {
  const [showFilters, setShowFilters] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductItem['categoryKey']>('all');
  const [selectedProductId, setSelectedProductId] = useState<ProductId | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<GarmentSize[]>([]);
  const [selectedFits, setSelectedFits] = useState<FitType[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<FabricType[]>([]);
  const [selectedColorFamilies, setSelectedColorFamilies] = useState<ColorFamilyId[]>([]);
  const [selectedPatterns, setSelectedPatterns] = useState<ColorPattern[]>([]);
  const [selectedPrintings, setSelectedPrintings] = useState<FinishingMethod[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [presetLabel, setPresetLabel] = useState<string | null>(null);

  // Accordion open state
  const [openSections, setOpenSections] = useState({
    size: true,
    fit: true,
    fabric: true,
    colorFamily: true,
    colorPattern: true,
    printing: true,
  });

  // Per-card manual active variant index & expanded swatches toggle
  const [activeVariantMap, setActiveVariantMap] = useState<Record<string, number>>({});
  const [expandedSwatches, setExpandedSwatches] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Sync preset whenever user navigates from mega menu
  useEffect(() => {
    setSelectedCategory(initialPreset.category || 'all');
    setSelectedProductId(initialPreset.productId || null);
    setSelectedSizes([]);
    setSelectedFits(initialPreset.fit ? [initialPreset.fit] : []);
    setSelectedFabrics(initialPreset.fabric ? [initialPreset.fabric] : []);
    setSelectedColorFamilies(initialPreset.colorFamily ? [initialPreset.colorFamily] : []);
    setSelectedPatterns(initialPreset.colorPattern ? [initialPreset.colorPattern] : []);
    setSelectedPrintings(initialPreset.printing ? [initialPreset.printing] : []);
    setSearchQuery(initialPreset.searchQuery || '');
    setPresetLabel(initialPreset.label || null);
    setActiveVariantMap({});
  }, [initialPreset, presetVersion]);

  // Reset manual swatch picks when color/pattern filters change so matching variant previews immediately
  useEffect(() => {
    setActiveVariantMap({});
  }, [selectedColorFamilies, selectedPatterns]);

  // Close sort dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const toggleItem = <T,>(
    item: T,
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setPresetLabel(null);
    setSelectedProductId(null);
    setter((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedProductId(null);
    setSelectedSizes([]);
    setSelectedFits([]);
    setSelectedFabrics([]);
    setSelectedColorFamilies([]);
    setSelectedPatterns([]);
    setSelectedPrintings([]);
    setSearchQuery('');
    setPresetLabel(null);
    setActiveVariantMap({});
  };

  const activeFilters: FilterState = useMemo(
    () => ({
      category: selectedCategory,
      productId: selectedProductId,
      sizes: selectedSizes,
      fits: selectedFits,
      fabrics: selectedFabrics,
      colorFamilies: selectedColorFamilies,
      patterns: selectedPatterns,
      printings: selectedPrintings,
      searchQuery,
    }),
    [
      selectedCategory,
      selectedProductId,
      selectedSizes,
      selectedFits,
      selectedFabrics,
      selectedColorFamilies,
      selectedPatterns,
      selectedPrintings,
      searchQuery,
    ]
  );

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedProductId ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    selectedSizes.length +
    selectedFits.length +
    selectedFabrics.length +
    selectedColorFamilies.length +
    selectedPatterns.length +
    selectedPrintings.length;

  // Dynamic faceted counts: each facet counts matching products given all OTHER active filters
  const counts = useMemo(() => {
    const sizeCounts: Record<string, number> = {};
    const fitCounts: Record<string, number> = {};
    const fabricCounts: Record<string, number> = {};
    const colorFamilyCounts: Record<string, number> = {};
    const patternCounts: Record<string, number> = {};
    const printingCounts: Record<string, number> = {};

    for (const p of products) {
      if (matchesFilters(p, activeFilters, 'sizes')) {
        for (const s of p.sizes) sizeCounts[s] = (sizeCounts[s] || 0) + 1;
      }
      if (matchesFilters(p, activeFilters, 'fits')) {
        fitCounts[p.fit] = (fitCounts[p.fit] || 0) + 1;
      }
      if (matchesFilters(p, activeFilters, 'fabrics')) {
        for (const fb of getProductFabrics(p)) {
          fabricCounts[fb] = (fabricCounts[fb] || 0) + 1;
        }
      }
      if (matchesFilters(p, activeFilters, 'colorFamilies')) {
        for (const cf of getProductColorFamilies(p)) {
          colorFamilyCounts[cf] = (colorFamilyCounts[cf] || 0) + 1;
        }
      }
      if (matchesFilters(p, activeFilters, 'patterns')) {
        for (const pt of getProductPatterns(p)) {
          patternCounts[pt] = (patternCounts[pt] || 0) + 1;
        }
      }
      if (matchesFilters(p, activeFilters, 'printings')) {
        for (const pr of p.printingMethods) {
          printingCounts[pr] = (printingCounts[pr] || 0) + 1;
        }
      }
    }
    return {
      sizeCounts,
      fitCounts,
      fabricCounts,
      colorFamilyCounts,
      patternCounts,
      printingCounts,
    };
  }, [products, activeFilters]);

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => matchesFilters(p, activeFilters));
    const sorted = [...list];
    if (sortBy === 'styleAsc') sorted.sort((a, b) => a.styleId.localeCompare(b.styleId));
    else if (sortBy === 'styleDesc') sorted.sort((a, b) => b.styleId.localeCompare(a.styleId));
    else if (sortBy === 'nameAsc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'nameDesc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === 'popular') sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [products, activeFilters, sortBy]);

  const sortOptions: Array<{ value: SortOption; label: string }> = [
    { value: 'recommended', label: t.shopPage.sortRecommended },
    { value: 'styleAsc', label: t.shopPage.sortStyleAsc },
    { value: 'styleDesc', label: t.shopPage.sortStyleDesc },
    { value: 'nameAsc', label: t.shopPage.sortNameAsc },
    { value: 'nameDesc', label: t.shopPage.sortNameDesc },
    { value: 'popular', label: t.shopPage.sortPopular },
  ];

  const activeSortLabel =
    sortOptions.find((o) => o.value === sortBy)?.label || t.shopPage.sortRecommended;

  const pageTitle = presetLabel
    ? presetLabel
    : selectedProductId
    ? products.find((p) => p.id === selectedProductId)?.name || t.shopPage.allProductsTitle
    : selectedCategory !== 'all'
    ? t.catalog.categories[selectedCategory]
    : t.shopPage.allProductsTitle;

  const getProductVariantImage = (
    product: ProductItem,
    variant: ProductVariant,
    originalIndex: number
  ) => {
    if (originalIndex === 0 && localOverrides[product.file]) {
      return localOverrides[product.file];
    }
    return variant.imageUrl || '';
  };

  // Determine the auto-selected variant index for a product based on active color/pattern filters
  const getInitialVariantIndex = (product: ProductItem): number => {
    if (selectedColorFamilies.length > 0 || selectedPatterns.length > 0) {
      const exactIdx = product.variants.findIndex((v) => {
        const famOk =
          selectedColorFamilies.length === 0 || selectedColorFamilies.includes(v.family);
        const patOk = selectedPatterns.length === 0 || selectedPatterns.includes(v.pattern);
        return famOk && patOk;
      });
      if (exactIdx !== -1) return exactIdx;

      const famIdx = product.variants.findIndex(
        (v) => selectedColorFamilies.length > 0 && selectedColorFamilies.includes(v.family)
      );
      if (famIdx !== -1) return famIdx;

      const patIdx = product.variants.findIndex(
        (v) => selectedPatterns.length > 0 && selectedPatterns.includes(v.pattern)
      );
      if (patIdx !== -1) return patIdx;
    }
    return 0;
  };

  // Build active filter chips for clear user visibility
  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  if (searchQuery.trim()) {
    activeChips.push({
      key: `q-${searchQuery}`,
      label: `${lang === 'en' ? 'Search' : 'Cari'}: "${searchQuery.trim()}"`,
      onRemove: () => {
        setSearchQuery('');
        setPresetLabel(null);
      },
    });
  }
  if (selectedProductId) {
    const prodName = products.find((p) => p.id === selectedProductId)?.name || selectedProductId;
    activeChips.push({
      key: `prod-${selectedProductId}`,
      label: prodName,
      onRemove: () => {
        setSelectedProductId(null);
        setPresetLabel(null);
      },
    });
  }
  if (selectedCategory !== 'all') {
    activeChips.push({
      key: `cat-${selectedCategory}`,
      label: t.catalog.categories[selectedCategory],
      onRemove: () => {
        setSelectedCategory('all');
        setPresetLabel(null);
      },
    });
  }
  selectedSizes.forEach((sz) =>
    activeChips.push({
      key: `sz-${sz}`,
      label: `${t.shopPage.filterSize}: ${sz}`,
      onRemove: () => setSelectedSizes((prev) => prev.filter((x) => x !== sz)),
    })
  );
  selectedFits.forEach((ft) =>
    activeChips.push({
      key: `fit-${ft}`,
      label: ft,
      onRemove: () => setSelectedFits((prev) => prev.filter((x) => x !== ft)),
    })
  );
  selectedFabrics.forEach((fb) => {
    const label = fabricSpecs.find((f) => f.id === fb)?.label || fb;
    activeChips.push({
      key: `fab-${fb}`,
      label,
      onRemove: () => setSelectedFabrics((prev) => prev.filter((x) => x !== fb)),
    });
  });
  selectedColorFamilies.forEach((cf) => {
    const def = colorFamiliesData.find((c) => c.id === cf);
    activeChips.push({
      key: `cf-${cf}`,
      label: def ? (lang === 'en' ? def.labelEn : def.labelId) : cf,
      onRemove: () => setSelectedColorFamilies((prev) => prev.filter((x) => x !== cf)),
    });
  });
  selectedPatterns.forEach((pt) =>
    activeChips.push({
      key: `pt-${pt}`,
      label: pt,
      onRemove: () => setSelectedPatterns((prev) => prev.filter((x) => x !== pt)),
    })
  );
  selectedPrintings.forEach((pr) =>
    activeChips.push({
      key: `pr-${pr}`,
      label: translateFinishingLabel(pr, lang),
      onRemove: () => setSelectedPrintings((prev) => prev.filter((x) => x !== pr)),
    })
  );

  const renderFilterSidebar = () => (
    <div className="pr-1">
      <div className="pb-3 border-b border-[#d4d4d4] flex items-center justify-between">
        <button
          type="button"
          onClick={clearAllFilters}
          className={`text-xs font-bold underline underline-offset-4 cursor-pointer transition-colors ${
            activeFilterCount > 0
              ? 'text-[#0d0d0d] hover:text-[#f97316]'
              : 'text-[#737373] hover:text-[#0d0d0d]'
          }`}
        >
          {t.shopPage.clearFilters(activeFilterCount)}
        </button>
      </div>

      {/* Category quick selector */}
      <div className="py-3.5 border-b border-[#d4d4d4]">
        <div className="flex flex-wrap gap-1.5">
          {(
            ['all', 'tshirt', 'polo', 'jaket_hoodie', 'jersey', 'cap', 'apron', 'totebag', 'pouch', 'aksesoris'] as const
          ).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedProductId(null);
                  setPresetLabel(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                  selectedCategory === cat && !selectedProductId
                    ? 'bg-[#0d0d0d] text-white border-[#0d0d0d]'
                    : 'bg-[#f8f8f8] text-[#525252] border-[#d4d4d4] hover:border-[#0d0d0d]'
                }`}
              >
                {t.catalog.categories[cat]}
              </button>
            )
          )}
        </div>
      </div>

      {/* Size Accordion */}
      <FilterAccordion
        title={t.shopPage.filterSize}
        open={openSections.size}
        onToggle={() => setOpenSections((s) => ({ ...s, size: !s.size }))}
      >
        <div className="grid grid-cols-4 gap-1.5">
          {ALL_SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            const count = counts.sizeCounts[sz] || 0;
            return (
              <button
                key={sz}
                type="button"
                title={`${sz} (${count})`}
                onClick={() => toggleItem(sz, setSelectedSizes)}
                className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  sz === '5XL' ? 'col-span-4' : ''
                } ${
                  active
                    ? 'bg-[#0d0d0d] text-white border border-[#0d0d0d]'
                    : count === 0
                    ? 'bg-[#f8f8f8] text-[#a3a3a3] border border-transparent hover:border-[#d4d4d4]'
                    : 'bg-white text-[#2e2e2e] border border-transparent hover:border-[#d4d4d4]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Fit Accordion */}
      <FilterAccordion
        title={t.shopPage.filterFit}
        open={openSections.fit}
        onToggle={() => setOpenSections((s) => ({ ...s, fit: !s.fit }))}
      >
        <div className="space-y-2.5">
          {ALL_FITS.map((fit) => {
            const count = counts.fitCounts[fit] || 0;
            const checked = selectedFits.includes(fit);
            return (
              <label
                key={fit}
                className={`flex items-center gap-2.5 text-xs cursor-pointer ${
                  count === 0 && !checked ? 'text-[#a3a3a3]' : 'text-[#2e2e2e] hover:text-[#0d0d0d]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(fit, setSelectedFits)}
                  className="w-4 h-4 accent-[#0d0d0d] border-[#d4d4d4] cursor-pointer"
                />
                <span>
                  {fit} <span className="text-[#737373] tabular-nums">({count})</span>
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Fabric Accordion */}
      <FilterAccordion
        title={t.shopPage.filterFabric}
        open={openSections.fabric}
        onToggle={() => setOpenSections((s) => ({ ...s, fabric: !s.fabric }))}
      >
        <div className="space-y-2.5">
          {fabricSpecs.map((f) => {
            const count = counts.fabricCounts[f.id] || 0;
            const checked = selectedFabrics.includes(f.id);
            return (
              <label
                key={f.id}
                className={`flex items-center gap-2.5 text-xs cursor-pointer ${
                  count === 0 && !checked ? 'text-[#a3a3a3]' : 'text-[#2e2e2e] hover:text-[#0d0d0d]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(f.id, setSelectedFabrics)}
                  className="w-4 h-4 accent-[#0d0d0d] cursor-pointer"
                />
                <span>
                  {f.label} <span className="text-[#737373] tabular-nums">({count})</span>
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Color Family Accordion with 5-stop mini shade bar */}
      <FilterAccordion
        title={t.shopPage.filterColorFamily}
        open={openSections.colorFamily}
        onToggle={() => setOpenSections((s) => ({ ...s, colorFamily: !s.colorFamily }))}
      >
        <div className="space-y-2.5">
          {colorFamiliesData.map((cf) => {
            const count = counts.colorFamilyCounts[cf.id] || 0;
            const checked = selectedColorFamilies.includes(cf.id);
            return (
              <label
                key={cf.id}
                className={`flex items-center justify-between gap-2 text-xs cursor-pointer ${
                  count === 0 && !checked ? 'text-[#a3a3a3]' : 'text-[#2e2e2e] hover:text-[#0d0d0d]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(cf.id, setSelectedColorFamilies)}
                    className="w-4 h-4 accent-[#0d0d0d] cursor-pointer shrink-0"
                  />
                  <span className="truncate">
                    {lang === 'en' ? cf.labelEn : cf.labelId}{' '}
                    <span className="text-[#737373] tabular-nums">({count})</span>
                  </span>
                </span>
                <span
                  className="flex shrink-0 rounded-full border border-[#d4d4d4]/70 overflow-hidden"
                  aria-hidden="true"
                >
                  {cf.shades.map((shade, i) => (
                    <span
                      key={i}
                      className="w-2.5 h-3.5 block"
                      style={{ backgroundColor: shade }}
                    />
                  ))}
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Color Pattern Accordion */}
      <FilterAccordion
        title={t.shopPage.filterColorPattern}
        open={openSections.colorPattern}
        onToggle={() => setOpenSections((s) => ({ ...s, colorPattern: !s.colorPattern }))}
      >
        <div className="space-y-2.5">
          {ALL_PATTERNS.map((pt) => {
            const count = counts.patternCounts[pt] || 0;
            const checked = selectedPatterns.includes(pt);
            return (
              <label
                key={pt}
                className={`flex items-center gap-2.5 text-xs cursor-pointer ${
                  count === 0 && !checked ? 'text-[#a3a3a3]' : 'text-[#2e2e2e] hover:text-[#0d0d0d]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(pt, setSelectedPatterns)}
                  className="w-4 h-4 accent-[#0d0d0d] cursor-pointer"
                />
                <span>
                  {pt} <span className="text-[#737373] tabular-nums">({count})</span>
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Printing Method Accordion */}
      <FilterAccordion
        title={t.shopPage.filterPrinting}
        open={openSections.printing}
        onToggle={() => setOpenSections((s) => ({ ...s, printing: !s.printing }))}
      >
        <div className="space-y-2.5">
          {FINISHING_METHODS.map((pm) => {
            const count = counts.printingCounts[pm] || 0;
            const checked = selectedPrintings.includes(pm);
            return (
              <label
                key={pm}
                className="flex items-center gap-2.5 text-xs text-[#2e2e2e] cursor-pointer hover:text-[#0d0d0d]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(pm, setSelectedPrintings)}
                  className="w-4 h-4 accent-[#0d0d0d] cursor-pointer"
                />
                <span>
                  {translateFinishingLabel(pm, lang)}{' '}
                  <span className="text-[#737373] tabular-nums">({count})</span>
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>
    </div>
  );

  return (
    <section className="bg-white min-h-[75vh] border-b border-[#d4d4d4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Top Row: Breadcrumb + Title + Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#d4d4d4]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-[#737373] mb-2"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
              >
                {t.shopPage.breadcrumbHome}
              </button>
              <span>&gt;</span>
              <button
                type="button"
                onClick={clearAllFilters}
                className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
              >
                {t.shopPage.breadcrumbShop}
              </button>
              {(selectedCategory !== 'all' || selectedProductId || presetLabel) && (
                <>
                  <span>&gt;</span>
                  <span className="text-[#0d0d0d] font-semibold">{pageTitle}</span>
                </>
              )}
            </nav>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0d0d0d] tracking-tight">
              {pageTitle}{' '}
              <span className="text-lg font-medium text-[#737373] tabular-nums">
                ({filteredProducts.length})
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenManager}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0d0d0d] text-white border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#f97316]" />
              {t.shopPage.manageImagesBtn}
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileFilterOpen(true);
                } else {
                  setShowFilters((prev) => !prev);
                }
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#0d0d0d] border border-[#d4d4d4] hover:border-[#0d0d0d] bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {showFilters ? t.shopPage.hideFilter : t.shopPage.showFilter}
              </span>
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {/* Custom Sort Dropdown */}
            <div ref={sortRef} className="relative">
              <button
                type="button"
                onClick={() => setSortMenuOpen((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#0d0d0d] border border-[#d4d4d4] hover:border-[#0d0d0d] bg-white transition-colors cursor-pointer whitespace-nowrap"
                aria-expanded={sortMenuOpen}
              >
                <span className="text-[#525252] font-semibold">{t.shopPage.sortBy}</span>
                <span>{activeSortLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${sortMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {sortMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-48 rounded-xl overflow-hidden bg-white border border-[#d4d4d4] shadow-xl z-30 py-1">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSortBy(opt.value);
                        setSortMenuOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2.5 text-xs transition-colors cursor-pointer ${
                        sortBy === opt.value
                          ? 'font-bold text-[#0d0d0d] bg-[#f8f8f8]'
                          : 'text-[#525252] hover:bg-[#f8f8f8] hover:text-[#0d0d0d]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content: Sidebar + 3-Col Grid */}
        <div className="flex flex-col lg:flex-row gap-8 pt-6">
          {/* Desktop Collapsible Filter Sidebar */}
          {showFilters && (
            <aside className="hidden lg:block lg:w-64 shrink-0">
              <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
                {renderFilterSidebar()}
              </div>
            </aside>
          )}

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Active filter chips */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6 pb-4 border-b border-[#f2f2f2]">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#f8f8f8] border border-[#0d0d0d] text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[11px] font-bold text-[#ea580c] hover:underline ml-1 cursor-pointer"
                >
                  {t.shopPage.clearFilters(activeFilterCount)}
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#d4d4d4] bg-[#f8f8f8] py-20 px-6 text-center">
                <p className="text-base font-extrabold text-[#0d0d0d] mb-1">
                  {t.shopPage.noProductsFound}
                </p>
                <p className="text-xs text-[#737373] mb-5">{t.shopPage.noProductsHint}</p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] cursor-pointer"
                >
                  {t.shopPage.clearFilters(activeFilterCount)}
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  showFilters ? 'xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'
                } gap-x-6 gap-y-10`}
              >
                {filteredProducts.map((p) => {
                  const defaultIdx = getInitialVariantIndex(p);
                  const rawIdx = activeVariantMap[p.id];
                  const safeIdx =
                    rawIdx !== undefined && rawIdx < p.variants.length ? rawIdx : defaultIdx;
                  const activeVariant = p.variants[safeIdx] || p.variants[0];
                  const isExpanded = !!expandedSwatches[p.id];
                  const visibleVariants = isExpanded ? p.variants : p.variants.slice(0, 7);
                  const hasMore = p.variants.length > 7;
                  const activeImgUrl = getProductVariantImage(p, activeVariant, safeIdx);
                  const imgFailed = activeImgUrl ? failedImages[activeImgUrl] : false;

                  return (
                    <article key={p.id} className="group flex flex-col">
                      {/* Tall Clean Preview Container */}
                      <div
                        onClick={() => onOpenDetail(p.id)}
                        className="relative aspect-[4/5] rounded-2xl bg-[#f2f2f2] border border-transparent group-hover:border-[#d4d4d4] overflow-hidden flex items-center justify-center cursor-pointer transition-colors"
                      >
                        {activeImgUrl && !imgFailed ? (
                          <img
                            src={activeImgUrl}
                            alt={`${p.name} - ${activeVariant.colorName}`}
                            referrerPolicy="no-referrer"
                            onLoad={(e) => {
                              if (safeIdx === 0) onImageLoad?.(p.id, e.currentTarget);
                            }}
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [activeImgUrl]: true }))
                            }
                            className="w-full h-full object-contain mix-blend-multiply p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <VariantCanvasThumb
                            product={p}
                            colorHex={activeVariant.colorHex}
                            width={420}
                            height={525}
                            bg="light"
                            className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}

                        <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-white/95 text-[#0d0d0d] px-2.5 py-1 border border-[#d4d4d4]">
                          {activeVariant.colorName}
                        </span>
                        <span className="absolute top-3 right-3 text-[10px] font-bold rounded-lg bg-white/90 text-[#525252] px-2.5 py-1 border border-[#d4d4d4]">
                          {activeVariant.pattern}
                        </span>
                      </div>

                      {/* Mini Thumbnail Variant Strip + '+' Button */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-3">
                        {visibleVariants.map((v, vIdx) => {
                          const isSelected = vIdx === safeIdx;
                          const thumbUrl = getProductVariantImage(p, v, vIdx);
                          const thumbFailed = thumbUrl ? failedImages[thumbUrl] : false;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              title={`${v.colorName} (${v.pattern})`}
                              aria-label={`${p.name} ${v.colorName}`}
                              aria-pressed={isSelected}
                              onClick={() =>
                                setActiveVariantMap((prev) => ({ ...prev, [p.id]: vIdx }))
                              }
                              className={`w-7 h-8 rounded-lg bg-[#f8f8f8] flex items-center justify-center overflow-hidden cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-2 border-[#0d0d0d]'
                                  : 'border border-[#d4d4d4] hover:border-[#0d0d0d]'
                              }`}
                            >
                              {thumbUrl && !thumbFailed ? (
                                <img
                                  src={thumbUrl}
                                  alt={v.colorName}
                                  className="w-full h-full object-contain mix-blend-multiply p-0.5"
                                />
                              ) : (
                                <VariantCanvasThumb
                                  product={p}
                                  colorHex={v.colorHex}
                                  width={48}
                                  height={56}
                                  bg="light"
                                  className="w-full h-full object-contain"
                                />
                              )}
                            </button>
                          );
                        })}

                        {hasMore && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSwatches((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                            }
                            aria-label={isExpanded ? 'Show fewer colors' : 'Show all colors'}
                            className="w-7 h-8 rounded-lg bg-[#f2f2f2] border border-[#d4d4d4] hover:border-[#0d0d0d] flex items-center justify-center text-[#0d0d0d] cursor-pointer"
                          >
                            {isExpanded ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="mt-2.5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-sm font-extrabold text-[#0d0d0d] tracking-tight">
                              {p.styleId}
                            </p>
                            <span className="text-[11px] text-[#737373]">
                              {t.shopPage.colorsCount(p.variants.length)}
                            </span>
                          </div>
                          <h2 className="text-xs font-semibold text-[#2e2e2e] mt-0.5">
                            {p.name}
                          </h2>
                          <p className="text-[11px] text-[#737373] mt-0.5">
                            {lang === 'en' ? p.materialEn : p.material} • {p.fit}
                          </p>
                        </div>

                        <div className="flex gap-2 mt-3.5 pt-3 border-t border-[#f2f2f2]">
                          <button
                            type="button"
                            onClick={() => onOpenDetail(p.id)}
                            className="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-[#d4d4d4] text-[#2e2e2e] hover:border-[#0d0d0d] cursor-pointer whitespace-nowrap transition-colors"
                          >
                            {t.catalog.detailBtn}
                          </button>
                          <a
                            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                              lang === 'en'
                                ? `Hi Peek Me Apparel, I would like to ask about ${p.name} in ${activeVariant.colorName} (${activeVariant.colorHex}).`
                                : `Halo Peek Me Apparel, saya ingin tanya pemesanan ${p.name} warna ${activeVariant.colorName} (${activeVariant.colorHex}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-[#0d0d0d] text-white border border-[#0d0d0d] hover:border-[#f97316] cursor-pointer whitespace-nowrap transition-colors text-center"
                          >
                            {t.catalog.simulateBtn}
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-12 pt-6 border-t border-[#d4d4d4] flex items-center justify-between">
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-bold uppercase tracking-wider text-[#525252] hover:text-[#0d0d0d] cursor-pointer"
              >
                {t.shopPage.backToHome}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs bg-white rounded-r-2xl overflow-hidden h-full shadow-2xl flex flex-col">
            <div className="px-5 py-4 bg-[#f8f8f8] border-b border-[#d4d4d4] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0d0d0d]">
                Filter ({filteredProducts.length})
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#525252] hover:bg-[#e5e5e5] hover:text-[#0d0d0d] cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {renderFilterSidebar()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
