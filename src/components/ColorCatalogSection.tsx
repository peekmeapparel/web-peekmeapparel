import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  Image as ImageIcon,
  MessageCircle,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ColorSheetCategory,
  ColorSwatch,
  ColorTone,
  FabricColorEntry,
  Lang,
  WA_NUMBER,
  colorTones,
  fabricColorCatalog,
  fabricColorSheetTabs,
  fabricColorSheets,
} from '../data/appData';
import { Translations } from '../data/translations';

interface ColorCatalogSectionProps {
  id?: string;
  lang: Lang;
  t: Translations;
  activeColor: ColorSwatch;
  onSelectColor: (swatch: ColorSwatch) => void;
  headingAs?: 'h2' | 'h3';
}

const SHEET_LABELS: Record<ColorSheetCategory, { id: string; en: string }> = {
  combed: { id: 'Cotton Combed & Carded', en: 'Cotton Combed & Carded' },
  fleece: { id: 'Cotton Fleece', en: 'Cotton Fleece' },
  cvc: { id: 'CVC / Chief Value Cotton', en: 'CVC / Chief Value Cotton' },
  pique: { id: 'CVC Lacoste Pique', en: 'CVC Lacoste Pique' },
};

export const ColorCatalogSection: React.FC<ColorCatalogSectionProps> = ({
  id = 'color-catalog',
  lang,
  t,
  activeColor,
  onSelectColor,
  headingAs = 'h3',
}) => {
  const [viewMode, setViewMode] = useState<'sheets' | 'swatches'>('sheets');
  const [sheetFilter, setSheetFilter] = useState<'all' | ColorSheetCategory>('all');
  const [swatchCategory, setSwatchCategory] = useState<ColorSheetCategory>('combed');
  const [toneFilter, setToneFilter] = useState<'Semua' | ColorTone>('Semua');
  const [selectedEntry, setSelectedEntry] = useState<FabricColorEntry>(
    fabricColorCatalog[9] || fabricColorCatalog[0]
  );
  const [lightboxSheetIndex, setLightboxSheetIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const visibleSheets =
    sheetFilter === 'all'
      ? fabricColorSheets
      : fabricColorSheets.filter((s) => s.category === sheetFilter);

  const filteredEntries = fabricColorCatalog.filter((entry) => {
    if (entry.category !== swatchCategory) return false;
    if (toneFilter !== 'Semua' && entry.tone !== toneFilter) return false;
    return true;
  });

  useEffect(() => {
    if (lightboxSheetIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxSheetIndex(null);
        setIsZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxSheetIndex((prev) =>
          prev === null ? null : (prev + 1) % fabricColorSheets.length
        );
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxSheetIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + fabricColorSheets.length) % fabricColorSheets.length
        );
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSheetIndex]);

  const handleSelectEntry = (entry: FabricColorEntry) => {
    setSelectedEntry(entry);
    onSelectColor({
      name: `${entry.name} (#${entry.code})`,
      hex: entry.hex,
      tone: entry.tone,
    });
  };

  const handleSwitchSwatchCategory = (cat: ColorSheetCategory) => {
    setSwatchCategory(cat);
    setToneFilter('Semua');
    const first = fabricColorCatalog.find((e) => e.category === cat);
    if (first) {
      setSelectedEntry(first);
    }
  };

  const activeLightboxSheet =
    lightboxSheetIndex !== null ? fabricColorSheets[lightboxSheetIndex] : null;

  const HeadingTag = headingAs;

  return (
    <div id={id}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <HeadingTag className="text-xl sm:text-2xl font-extrabold text-[#0d0d0d] flex items-center gap-2.5">
            <span className="w-1.5 h-5 rounded-full bg-[#f97316]" />
            {lang === 'en'
              ? 'Fabric Color Catalog (100 Shades)'
              : 'Katalog Warna Kain (100 Warna)'}
          </HeadingTag>
          <p className="text-xs sm:text-sm text-[#525252] mt-1.5">
            {lang === 'en'
              ? 'Official color cards for Cotton Combed & Carded, Cotton Fleece, CVC, and CVC Lacoste Pique.'
              : 'Kartu warna asli untuk Cotton Combed & Carded, Cotton Fleece, CVC, dan CVC Lacoste Pique.'}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#f2f2f2] border border-[#e5e5e5] self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('sheets')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'sheets'
                ? 'bg-[#0d0d0d] text-white shadow-sm'
                : 'text-[#525252] hover:text-[#0d0d0d]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Color Cards' : 'Kartu Katalog'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('swatches')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'swatches'
                ? 'bg-[#0d0d0d] text-white shadow-sm'
                : 'text-[#525252] hover:text-[#0d0d0d]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Pick & Preview' : 'Pilih & Lihat Warna'}
          </button>
        </div>
      </div>

      {viewMode === 'sheets' ? (
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {fabricColorSheetTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSheetFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  sheetFilter === tab.id
                    ? 'bg-[#0d0d0d] text-white border-[#0d0d0d]'
                    : 'bg-[#f8f8f8] text-[#2e2e2e] border-[#d4d4d4] hover:border-[#0d0d0d]'
                }`}
              >
                {lang === 'en' ? tab.labelEn : tab.labelId}
              </button>
            ))}
          </div>

          <div
            className={`grid gap-6 ${
              visibleSheets.length === 1
                ? 'grid-cols-1 max-w-4xl'
                : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {visibleSheets.map((sheet) => {
              const globalIdx = fabricColorSheets.findIndex((s) => s.id === sheet.id);
              const title = lang === 'en' ? sheet.titleEn : sheet.title;
              const subtitle = lang === 'en' ? sheet.subtitleEn : sheet.subtitle;

              return (
                <article
                  key={sheet.id}
                  onClick={() => {
                    setLightboxSheetIndex(globalIdx);
                    setIsZoomed(false);
                  }}
                  className="bg-white border border-[#d4d4d4] rounded-2xl overflow-hidden hover:border-[#0d0d0d] hover:shadow-md transition-all cursor-pointer group flex flex-col"
                >
                  <div className="relative bg-[#fafafa] border-b border-[#e5e5e5] overflow-hidden">
                    <img
                      src={sheet.imageUrl}
                      alt={title}
                      loading="lazy"
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 text-[#0d0d0d] border border-[#d4d4d4] text-[11px] font-bold shadow-sm opacity-95 group-hover:border-[#0d0d0d]">
                      <ZoomIn className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Zoom' : 'Perbesar'}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0d0d0d] leading-snug group-hover:text-[#f97316] transition-colors">
                        {title}
                      </h4>
                      <p className="text-xs text-[#737373] mt-1">{subtitle}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#0d0d0d] text-white tabular-nums">
                        #{sheet.rangeLabel}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#f2f2f2] text-[#525252] border border-[#e5e5e5]">
                        {sheet.specLabel}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SHEET_LABELS) as ColorSheetCategory[]).map((cat) => {
                const count = fabricColorCatalog.filter((c) => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSwitchSwatchCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                      swatchCategory === cat
                        ? 'bg-[#0d0d0d] text-white border-[#0d0d0d]'
                        : 'bg-[#f8f8f8] text-[#2e2e2e] border-[#d4d4d4] hover:border-[#0d0d0d]'
                    }`}
                  >
                    {lang === 'en' ? SHEET_LABELS[cat].en : SHEET_LABELS[cat].id} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
              {colorTones.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => setToneFilter(tone)}
                  className={`px-2.5 py-1 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                    toneFilter === tone
                      ? 'border-[#f97316] text-[#0d0d0d]'
                      : 'border-transparent text-[#737373] hover:text-[#0d0d0d]'
                  }`}
                >
                  {t.guide.tones[tone]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {filteredEntries.map((entry) => {
                const isSelected =
                  selectedEntry.id === entry.id ||
                  activeColor.hex.toLowerCase() === entry.hex.toLowerCase();

                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleSelectEntry(entry)}
                    className="text-left group cursor-pointer"
                  >
                    <div
                      className={`relative w-full aspect-square rounded-xl border transition-transform ${
                        isSelected
                          ? 'border-2 border-[#f97316] scale-[1.03]'
                          : 'border-[#d4d4d4] group-hover:border-[#0d0d0d]'
                      }`}
                      style={{ backgroundColor: entry.hex }}
                    >
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-white/90 text-[#0d0d0d] text-[9px] font-bold leading-none shadow-xs">
                        {entry.code}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold mt-1.5 leading-tight text-[#0d0d0d] truncate">
                      {entry.name}
                    </p>
                    <p className="text-[9px] text-[#737373] truncate">{entry.spec}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4 bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-5 sticky top-24">
              <div
                className="w-full h-32 rounded-xl border border-[#d4d4d4] mb-4 transition-colors"
                style={{ backgroundColor: selectedEntry.hex }}
              />
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#737373]">
                  {lang === 'en'
                    ? SHEET_LABELS[selectedEntry.category].en
                    : SHEET_LABELS[selectedEntry.category].id}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-[#d4d4d4] text-[#525252]">
                  #{selectedEntry.code}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-lg font-extrabold text-[#0d0d0d]">
                  {selectedEntry.name}
                </h4>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-[#d4d4d4] tabular-nums">
                  {selectedEntry.hex}
                </span>
              </div>
              <p className="text-xs text-[#525252] mb-4">
                {selectedEntry.spec} • {t.guide.tones[selectedEntry.tone]}
              </p>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  lang === 'en'
                    ? `Hi Peek Me Apparel, I would like to ask about fabric color:\n- Fabric: ${SHEET_LABELS[selectedEntry.category].en}\n- Color: ${selectedEntry.name} (#${selectedEntry.code})\n- Spec: ${selectedEntry.spec}\n- Hex: ${selectedEntry.hex}`
                    : `Halo Peek Me Apparel, saya ingin tanya stok/ketersediaan warna kain:\n- Kain: ${SHEET_LABELS[selectedEntry.category].id}\n- Warna: ${selectedEntry.name} (#${selectedEntry.code})\n- Spek: ${selectedEntry.spec}\n- Hex: ${selectedEntry.hex}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                {t.guide.tryInStudio}
              </a>
            </div>
          </div>
        </div>
      )}

      {activeLightboxSheet && lightboxSheetIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => {
            setLightboxSheetIndex(null);
            setIsZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#e5e5e5] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-extrabold text-[#0d0d0d] truncate">
                  {lang === 'en' ? activeLightboxSheet.titleEn : activeLightboxSheet.title}
                </h4>
                <p className="text-[11px] text-[#737373] truncate">
                  #{activeLightboxSheet.rangeLabel} • {activeLightboxSheet.specLabel}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? 'Perkecil' : 'Perbesar'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#f2f2f2] hover:bg-[#e5e5e5] text-[#0d0d0d] text-xs font-bold cursor-pointer transition-colors"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Fit' : 'Normal'}
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Zoom' : 'Zoom'}
                    </>
                  )}
                </button>
                <span className="text-xs font-semibold text-[#525252] bg-[#f2f2f2] px-2.5 py-1.5 rounded-full tabular-nums">
                  {lightboxSheetIndex + 1} / {fabricColorSheets.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxSheetIndex(null);
                    setIsZoomed(false);
                  }}
                  aria-label={lang === 'en' ? 'Close' : 'Tutup'}
                  className="w-8 h-8 rounded-full bg-[#f2f2f2] hover:bg-[#e5e5e5] text-[#0d0d0d] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-0 flex flex-col bg-[#fafafa]">
              <div className="flex-1 overflow-auto">
                <div
                  className={`min-h-full flex items-center justify-center p-3 sm:p-4 ${
                    isZoomed ? 'w-[160%] sm:w-[140%]' : 'w-full'
                  }`}
                >
                  <img
                    src={activeLightboxSheet.imageUrl}
                    alt={lang === 'en' ? activeLightboxSheet.titleEn : activeLightboxSheet.title}
                    onClick={() => setIsZoomed((z) => !z)}
                    className={`w-full h-auto block rounded-xl ${
                      isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLightboxSheetIndex(
                    (lightboxSheetIndex - 1 + fabricColorSheets.length) %
                      fabricColorSheets.length
                  );
                  setIsZoomed(false);
                }}
                aria-label={lang === 'en' ? 'Previous sheet' : 'Katalog sebelumnya'}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-[#d4d4d4] text-[#0d0d0d] flex items-center justify-center shadow cursor-pointer transition-colors z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setLightboxSheetIndex(
                    (lightboxSheetIndex + 1) % fabricColorSheets.length
                  );
                  setIsZoomed(false);
                }}
                aria-label={lang === 'en' ? 'Next sheet' : 'Katalog berikutnya'}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-[#d4d4d4] text-[#0d0d0d] flex items-center justify-center shadow cursor-pointer transition-colors z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
