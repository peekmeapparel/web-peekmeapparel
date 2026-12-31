import React, { useEffect, useRef, useState } from 'react';
import {
  ColorSwatch,
  FabricType,
  Lang,
  fabricSpecs,
  productCategoryMatrix,
} from '../data/appData';
import { Translations } from '../data/translations';
import { drawWeavePreview } from '../lib/mockupEngine';
import { ColorCatalogSection } from './ColorCatalogSection';

interface FabricGuideProps {
  lang: Lang;
  t: Translations;
  activeColor: ColorSwatch;
  onSelectColor: (swatch: ColorSwatch) => void;
  onOpenGuide?: () => void;
}

export const FabricGuide: React.FC<FabricGuideProps> = ({
  lang,
  t,
  activeColor,
  onSelectColor,
  onOpenGuide,
}) => {
  const [selectedFabric, setSelectedFabric] = useState<FabricType>('cotton_combed');
  const macroRef = useRef<HTMLCanvasElement | null>(null);

  const spec = fabricSpecs.find((f) => f.id === selectedFabric) || fabricSpecs[0];
  const copy = t.guide.fabrics[selectedFabric];

  useEffect(() => {
    if (macroRef.current) {
      drawWeavePreview(macroRef.current, '#2e2e2e', spec.weave, '24s', 2.2);
    }
  }, [spec.weave]);

  return (
    <section id="panduan" className="bg-white py-16 sm:py-24 border-b border-[#d4d4d4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
              {t.guide.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2">
              {t.guide.title}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-2.5" />
            <p className="text-sm text-[#525252] max-w-2xl">{t.guide.subtitle}</p>
          </div>
          {onOpenGuide && (
            <button
              type="button"
              onClick={onOpenGuide}
              className="px-5 py-2.5 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              {t.guide.openFullGuide}
            </button>
          )}
        </div>

        {/* Interactive Fabric Tabs (Cotton Combed / CVC / Cotton Fleece) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-5 rounded-2xl bg-[#171717] p-5 border border-[#2e2e2e]">
            <canvas
              ref={macroRef}
              width={460}
              height={300}
              className="w-full h-auto block rounded-xl border border-[#2e2e2e]"
              aria-label={`${spec.label} macro weave`}
            />
            <div className="flex items-center justify-between text-xs text-[#d4d4d4] mt-3">
              <span className="font-bold uppercase tracking-wider">
                {t.guide.macroLabelPrefix} {spec.label}
              </span>
              <span className="text-[#f97316] font-mono">{t.guide.macroTag}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              {fabricSpecs.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFabric(f.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    selectedFabric === f.id
                      ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white border-b-2 border-b-[#f97316]'
                      : 'border-[#d4d4d4] bg-[#f8f8f8] text-[#2e2e2e] hover:border-[#0d0d0d]'
                  }`}
                >
                  {t.guide.fabrics[f.id].tabLabel}
                </button>
              ))}
            </div>

            <div className="bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#0d0d0d]">{copy.title}</h3>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#0d0d0d] text-white tabular-nums">
                  {spec.gsm}
                </span>
              </div>
              <p className="text-sm text-[#525252] leading-relaxed">{copy.desc}</p>
              <div className="space-y-2.5 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1 tabular-nums">
                    <span>{t.guide.thicknessLabel}</span>
                    <span>{spec.thickness}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#d4d4d4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0d0d0d] border-r-2 border-r-[#f97316] transition-all duration-300"
                      style={{ width: `${spec.thickness}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1 tabular-nums">
                    <span>{t.guide.coolLabel}</span>
                    <span>{spec.cool}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#d4d4d4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#525252] border-r-2 border-r-[#f97316] transition-all duration-300"
                      style={{ width: `${spec.cool}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#2e2e2e] bg-white rounded-xl border border-[#d4d4d4] border-l-[3px] border-l-[#f97316] p-3">
                <strong>{t.guide.recLabel}</strong> {copy.rec}
              </p>
            </div>
          </div>
        </div>

        {/* Matriks Rekomendasi Bahan */}
        <div className="mb-16">
          <h3 className="text-lg font-extrabold text-[#0d0d0d] mb-5 flex items-center gap-2.5">
            <span className="w-1.5 h-5 rounded-full bg-[#f97316]" />
            {t.guide.matrixTitle}
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-[#d4d4d4]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0d0d0d] text-white uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">{t.guide.colProduct}</th>
                  <th className="py-3.5 px-4">{t.guide.colMaterial}</th>
                  <th className="py-3.5 px-4">{t.guide.colPrinting}</th>
                  <th className="py-3.5 px-4">{t.guide.colMinOrder}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d4d4d4] bg-white">
                {productCategoryMatrix.map((row) => (
                  <tr key={row.categoryKey} className="hover:bg-[#f8f8f8] transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0d0d0d] whitespace-nowrap">
                      {lang === 'en' ? row.labelEn : row.labelId}
                    </td>
                    <td className="py-3 px-4 text-[#2e2e2e]">
                      {lang === 'en' ? row.materialEn : row.materialId}
                    </td>
                    <td className="py-3 px-4 text-[#525252]">{row.printing}</td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#525252] tabular-nums whitespace-nowrap">
                      {lang === 'en' ? row.minOrderEn : row.minOrderId}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Katalog Warna Kain Asli (100 Warna) */}
        <ColorCatalogSection
          id="color-catalog"
          lang={lang}
          t={t}
          activeColor={activeColor}
          onSelectColor={onSelectColor}
          headingAs="h3"
        />
      </div>
    </section>
  );
};
