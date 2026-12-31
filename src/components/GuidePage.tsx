import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Droplets,
  Eye,
  Flame,
  Info,
  Layers,
  MessageCircle,
  RefreshCw,
  Shirt,
  Sparkles,
  ThermometerSun,
} from 'lucide-react';
import {
  ColorSwatch,
  CottonWeight,
  FABRIC_COMBED_HEAVY_IMG,
  FABRIC_COMBED_IMG,
  FABRIC_CVC_IMG,
  FABRIC_FLEECE_IMG,
  FabricType,
  FinishingMethod,
  Lang,
  PRINTING_DTF_IMG,
  PRINTING_SABLON_IMG,
  ProductItem,
  ShopFilterPreset,
  WA_NUMBER,
  fabricSpecs,
  productCategoryMatrix,
} from '../data/appData';
import { Translations } from '../data/translations';
import { drawWeavePreview } from '../lib/mockupEngine';
import { ColorCatalogSection } from './ColorCatalogSection';

interface GuidePageProps {
  lang: Lang;
  t: Translations;
  products: ProductItem[];
  activeColor: ColorSwatch;
  initialSection?: string | null;
  initialFabric?: FabricType | null;
  focusVersion?: number;
  onSelectColor: (swatch: ColorSwatch) => void;
  onBackHome: () => void;
  onOpenShop: (preset?: ShopFilterPreset) => void;
}

type PriorityId = 'cool' | 'thick' | 'neat';
type VisualMode = 'photo' | 'weave';

const FABRIC_IMAGES: Record<FabricType, { src: string; className: string }> = {
  cotton_combed: {
    src: FABRIC_COMBED_IMG,
    className: 'w-full h-full object-cover object-center',
  },
  cvc: {
    src: FABRIC_CVC_IMG,
    className: 'w-full h-full object-cover object-center scale-[1.22]',
  },
  cotton_fleece: {
    src: FABRIC_FLEECE_IMG,
    className: 'w-full h-full object-cover object-center',
  },
};

const CORE_FINDER_PRODUCTS: Array<{
  id: ProductItem['categoryKey'];
  labelId: string;
  labelEn: string;
}> = [
  { id: 'tshirt', labelId: 'T-Shirt', labelEn: 'T-Shirt' },
  { id: 'polo', labelId: 'Polo Shirt', labelEn: 'Polo Shirt' },
  { id: 'jaket_hoodie', labelId: 'Hoodie & Crewneck', labelEn: 'Hoodie & Crewneck' },
  { id: 'jersey', labelId: 'Jersey', labelEn: 'Jersey' },
  { id: 'cap', labelId: 'Caps & Hat', labelEn: 'Caps & Hat' },
  { id: 'apron', labelId: 'Apron', labelEn: 'Apron' },
  { id: 'totebag', labelId: 'Tote Bag', labelEn: 'Tote Bag' },
  { id: 'pouch', labelId: 'Pouch & Tas', labelEn: 'Pouch & Bag' },
  { id: 'aksesoris', labelId: 'Aksesoris', labelEn: 'Accessories' },
];

interface RecommendationResult {
  fabric: FabricType;
  weight?: CottonWeight;
  printMethod: FinishingMethod;
  reasonId: string;
  reasonEn: string;
}

function getFabricRecommendation(
  categoryKey: ProductItem['categoryKey'],
  priority: PriorityId
): RecommendationResult {
  if (categoryKey === 'tshirt') {
    if (priority === 'cool') {
      return {
        fabric: 'cotton_combed',
        weight: '30s',
        printMethod: 'DTF Printing',
        reasonId:
          'Cotton Combed 30s adalah pilihan paling ringan dan adem untuk cuaca tropis, tidak bikin gerah, serta nyaman menyerap keringat seharian.',
        reasonEn:
          'Cotton Combed 30s is the lightest and most breathable option for tropical weather, keeping wearers cool and comfortable all day.',
      };
    }
    if (priority === 'thick') {
      return {
        fabric: 'cotton_combed',
        weight: '20s',
        printMethod: 'Printing Sablon',
        reasonId:
          'Cotton Combed 20s punya serat paling padat dan tebal sehingga jatuhnya mantap, tidak menerawang, dan cocok untuk gaya oversize atau streetwear.',
        reasonEn:
          'Cotton Combed 20s has the densest, thickest knit for a structured drape, zero sheerness, and an authentic streetwear or oversize silhouette.',
      };
    }
    return {
      fabric: 'cotton_combed',
      weight: '24s',
      printMethod: 'Printing Sablon',
      reasonId:
        'Cotton Combed 24s menjadi titik tengah paling aman: ketebalan pas, tidak mudah berubah bentuk, dan tetap adem untuk pemakaian rutin.',
      reasonEn:
        'Cotton Combed 24s is the ideal sweet spot: balanced thickness, reliable shape retention, and breathable comfort for everyday wear.',
    };
  }

  if (categoryKey === 'polo') {
    if (priority === 'cool') {
      return {
        fabric: 'cvc',
        printMethod: 'DTF Printing',
        reasonId:
          'CVC Lacoste Pique dengan kandungan dominan katun menjaga polo tetap nyaman di kulit namun kerah dan bodinya tetap rapi tanpa mudah melar.',
        reasonEn:
          'Cotton-rich CVC Lacoste Pique keeps polo shirts comfortable against the skin while maintaining a crisp collar and body without stretching out.',
      };
    }
    if (priority === 'thick') {
      return {
        fabric: 'cvc',
        printMethod: 'Printing Sablon',
        reasonId:
          'CVC berstruktur lebih berisi dibanding kaos tipis sehingga memberikan kesan profesional dan kokoh untuk seragam tim maupun kerja.',
        reasonEn:
          'CVC offers a fuller, structured hand-feel that delivers a sharp, dependable impression for team uniforms and workwear.',
      };
    }
    return {
      fabric: 'cvc',
      printMethod: 'Printing Sablon',
      reasonId:
        'Untuk polo shirt yang sering dicuci dan dipakai kerja, CVC unggul karena tahan susut, minim kusut, dan warnanya lebih stabil.',
      reasonEn:
        'For frequently washed workwear polos, CVC excels with low shrinkage, wrinkle resistance, and long-lasting color stability.',
    };
  }

  if (categoryKey === 'jaket_hoodie') {
    if (priority === 'cool') {
      return {
        fabric: 'cotton_fleece',
        printMethod: 'DTF Printing',
        reasonId:
          'Cotton Fleece berbahan dasar katun tetap nyaman di ruangan ber-AC dan malam hari sekaligus terasa lembut langsung di kulit.',
        reasonEn:
          'Cotton-based fleece remains comfortable in AC rooms and evening weather while feeling plush and soft inside.',
      };
    }
    return {
      fabric: 'cotton_fleece',
      printMethod: priority === 'thick' ? 'Printing Sablon' : 'DTF Printing',
      reasonId:
        'Cotton Fleece (280–300 gsm) dengan bagian dalam brushed memberi siluet hoodie & crewneck tebal, hangat, dan premium yang tahan pemakaian rutin.',
      reasonEn:
        'Cotton Fleece (280–300 gsm) with a brushed interior creates a thick, warm, and structured hoodie & crewneck silhouette built for repeated wear.',
    };
  }

  if (categoryKey === 'jersey') {
    return {
      fabric: 'cvc',
      printMethod: 'Sublim',
      reasonId:
        'Jersey olahraga paling ideal memakai bahan sport/CVC dengan teknik Sublim karena tinta menyatu ke serat kain, ringan, dan tidak mengganggu sirkulasi udara.',
      reasonEn:
        'Athletic jerseys perform best in breathable sport/CVC fabric with Sublim printing so graphics infuse into the fibers with zero heavy texture.',
    };
  }

  if (categoryKey === 'cap') {
    if (priority === 'cool') {
      return {
        fabric: 'cotton_combed',
        weight: '24s',
        printMethod: 'DTF Printing',
        reasonId:
          'Panel berbahan lembut berbasis katun terasa lebih adem di kepala untuk aktivitas luar ruangan dan event siang hari.',
        reasonEn:
          'Soft cotton-based panels feel cooler on the head for outdoor events and sunny daytime wear.',
      };
    }
    return {
      fabric: 'cvc',
      printMethod: 'DTF Printing',
      reasonId:
        'CVC Twill menjaga bentuk topi tetap tegas, tidak gampang lembek, dan menampilkan logo DTF depan secara tajam dan awet.',
      reasonEn:
        'CVC Twill holds the cap crown firmly in shape, resists sagging, and keeps front DTF logos crisp and durable.',
    };
  }

  if (categoryKey === 'apron') {
    return {
      fabric: 'cvc',
      printMethod: priority === 'thick' ? 'Printing Sablon' : 'DTF Printing',
      reasonId:
        'Apron F&B atau barista sangat ideal memakai CVC/Kanvas atau Denim Kanvas karena kuat, mudah dicuci, tidak gampang kusut, dan logo brand tetap tajam.',
      reasonEn:
        'Barista and F&B aprons perform best in CVC/Canvas or Denim Canvas thanks to easy washing, wrinkle resistance, durability, and crisp logo adhesion.',
    };
  }

  if (categoryKey === 'pouch') {
    return {
      fabric: 'cvc',
      printMethod: priority === 'thick' ? 'Printing Sablon' : 'DTF Printing',
      reasonId:
        'Pouch dan duffel bag membutuhkan bahan CVC/Kanvas yang kuat menahan beban, rapi saat dijahit, serta aman untuk cetak logo brand.',
      reasonEn:
        'Pouches and duffel bags rely on sturdy CVC/Canvas for clean stitching, reliable load strength, and sharp brand logo printing.',
    };
  }

  if (categoryKey === 'aksesoris') {
    return {
      fabric: priority === 'cool' ? 'cotton_combed' : 'cvc',
      weight: priority === 'cool' ? '30s' : undefined,
      printMethod: 'Sublim',
      reasonId:
        'Aksesoris seperti bandana atau scarf cocok memakai bahan ringan lembut dengan cetak Sublim atau DTF agar motif tajam dan nyaman dipakai.',
      reasonEn:
        'Accessories like bandanas and scarves pair best with lightweight soft fabrics and Sublim or DTF printing for crisp patterns and comfort.',
    };
  }

  // totebag
  if (priority === 'cool') {
    return {
      fabric: 'cotton_combed',
      weight: '20s',
      printMethod: 'Printing Sablon',
      reasonId:
        'Untuk tote bag ringan yang mudah dilipat dan dibawa harian, Cotton Combed 20s terasa lembut dan cukup kuat untuk barang ringan.',
      reasonEn:
        'For lightweight, foldable everyday totes, Cotton Combed 20s feels soft and handles light daily essentials nicely.',
    };
  }
  return {
    fabric: 'cvc',
    printMethod: 'Printing Sablon',
    reasonId:
      'CVC / Kanvas tebal memberikan kekuatan jahitan dan daya tahan beban yang lebih baik untuk tote bag merchandise atau belanja harian.',
    reasonEn:
      'Heavy CVC / Canvas delivers stronger tensile strength and load durability for merchandise and everyday carry tote bags.',
  };
}

export const GuidePage: React.FC<GuidePageProps> = ({
  lang,
  t,
  products,
  activeColor,
  initialSection,
  initialFabric,
  focusVersion,
  onSelectColor,
  onBackHome,
  onOpenShop,
}) => {
  const gp = t.guidePage;
  const [selectedFabric, setSelectedFabric] = useState<FabricType>(initialFabric || 'cotton_combed');
  const [visualMode, setVisualMode] = useState<VisualMode>('photo');
  const [simWeight, setSimWeight] = useState<CottonWeight>('24s');

  useEffect(() => {
    if (initialFabric) {
      setSelectedFabric(initialFabric);
    }
    if (initialSection) {
      const timer = window.setTimeout(() => {
        document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [initialSection, initialFabric, focusVersion]);

  // Interactive Fabric Finder state
  const [finderProduct, setFinderProduct] = useState<ProductItem['categoryKey']>('tshirt');
  const [finderPriority, setFinderPriority] = useState<PriorityId>('cool');

  const weaveCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeSpec = fabricSpecs.find((f) => f.id === selectedFabric) || fabricSpecs[0];
  const activeCopy = t.guide.fabrics[selectedFabric];
  const activeDetail = gp.fabricDetails[selectedFabric];
  const activeImage = FABRIC_IMAGES[selectedFabric];

  useEffect(() => {
    if (visualMode === 'weave' && weaveCanvasRef.current) {
      drawWeavePreview(
        weaveCanvasRef.current,
        selectedFabric === 'cvc' ? '#1e293b' : selectedFabric === 'cotton_fleece' ? '#525252' : '#2e2e2e',
        activeSpec.weave,
        selectedFabric === 'cotton_combed' ? simWeight : '24s',
        2.3
      );
    }
  }, [visualMode, selectedFabric, activeSpec.weave, simWeight]);

  const recommendation = useMemo(
    () => getFabricRecommendation(finderProduct, finderPriority),
    [finderProduct, finderPriority]
  );

  const recFabricSpec =
    fabricSpecs.find((f) => f.id === recommendation.fabric) || fabricSpecs[0];
  const recFabricLabel =
    recommendation.fabric === 'cotton_combed' && recommendation.weight
      ? `${recFabricSpec.label} ${recommendation.weight}`
      : recFabricSpec.label;
  const recImage = FABRIC_IMAGES[recommendation.fabric];

  const jumpLinks = [
    { id: 'guide-fabrics', label: gp.jumpFabrics },
    { id: 'guide-thickness', label: gp.jumpThickness },
    { id: 'guide-finder', label: gp.jumpFinder },
    { id: 'guide-printing', label: gp.jumpPrinting },
    { id: 'guide-colors', label: gp.jumpColors },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const careIcons = [RefreshCw, Droplets, Flame];

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    lang === 'en'
      ? `Hi Peek Me Apparel, I just read the Fabric Guide and would like to consult about ${recFabricLabel} (${recommendation.printMethod}).`
      : `Halo Peek Me Apparel, saya sudah membaca Panduan Kain dan ingin konsultasi mengenai bahan ${recFabricLabel} (${recommendation.printMethod}).`
  )}`;

  return (
    <div className="bg-white text-[#0d0d0d]">
      {/* 1. Editorial Hero Banner */}
      <section className="relative bg-[#0d0d0d] text-white overflow-hidden">
        <img
          src={FABRIC_COMBED_HEAVY_IMG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-150 opacity-20 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/92 to-[#171717]/80" />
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
              {gp.breadcrumbHome}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#737373]" />
            <span className="text-white font-semibold">{gp.breadcrumbGuide}</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
              {gp.heroTitle}
            </h1>
            <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-4" />
            <p className="text-sm sm:text-base text-[#d4d4d4] leading-relaxed max-w-2xl">
              {gp.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-8">
            {jumpLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase bg-white/10 hover:bg-[#f97316] text-white border border-white/20 hover:border-[#f97316] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core 3 Fabrics Quick-Compare Cards + Deep Dive Explorer */}
      <section id="guide-fabrics" className="py-16 sm:py-20 border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
              {gp.compareKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2.5">
              {gp.compareTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-3" />
            <p className="text-sm text-[#525252] max-w-2xl">{gp.compareSub}</p>
          </div>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {fabricSpecs.map((spec) => {
              const isSelected = selectedFabric === spec.id;
              const detail = gp.fabricDetails[spec.id];
              const imgMeta = FABRIC_IMAGES[spec.id];
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedFabric(spec.id)}
                  className={`text-left group bg-white rounded-2xl border transition-all flex flex-col overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'border-[#0d0d0d] border-b-[3px] border-b-[#f97316] shadow-md'
                      : 'border-[#d4d4d4] hover:border-[#0d0d0d]'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171717]">
                    <img
                      src={imgMeta.src}
                      alt={spec.label}
                      className={`${imgMeta.className} transition-transform duration-500 group-hover:scale-[1.06] ${
                        spec.id === 'cvc' ? 'group-hover:scale-[1.28]' : ''
                      }`}
                    />
                    <span className="absolute bottom-3 left-3 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#0d0d0d]/90 text-white tabular-nums">
                      {spec.gsm}
                    </span>
                    {isSelected && (
                      <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-[#f97316] text-white">
                        {lang === 'en' ? 'Selected' : 'Dipilih'}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-extrabold text-[#0d0d0d] mb-1">
                      {spec.label}
                    </h3>
                    <p className="text-xs text-[#525252] leading-relaxed mb-4">
                      {detail.tagline}
                    </p>

                    <div className="space-y-2 mb-4 mt-auto">
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-[#2e2e2e] mb-1 tabular-nums">
                          <span>{t.guide.thicknessLabel}</span>
                          <span>{spec.thickness}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#e5e5e5] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#0d0d0d]"
                            style={{ width: `${spec.thickness}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-[#2e2e2e] mb-1 tabular-nums">
                          <span>{t.guide.coolLabel}</span>
                          <span>{spec.cool}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#e5e5e5] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#f97316]"
                            style={{ width: `${spec.cool}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#f2f2f2]">
                      {detail.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#f2f2f2] text-[#2e2e2e]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Deep-Dive Fabric Panel */}
          <div className="bg-[#f8f8f8] rounded-2xl overflow-hidden border border-[#d4d4d4] grid grid-cols-1 lg:grid-cols-12">
            {/* Visual side */}
            <div className="lg:col-span-5 bg-[#171717] p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex rounded-xl border border-[#2e2e2e] bg-[#0d0d0d] p-0.5 text-[11px] font-bold uppercase tracking-wider">
                    <button
                      type="button"
                      onClick={() => setVisualMode('photo')}
                      className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                        visualMode === 'photo'
                          ? 'bg-white text-[#0d0d0d]'
                          : 'text-[#a3a3a3] hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {gp.realPhotoTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisualMode('weave')}
                      className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                        visualMode === 'weave'
                          ? 'bg-white text-[#0d0d0d]'
                          : 'text-[#a3a3a3] hover:text-white'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      {gp.weaveSimTab}
                    </button>
                  </div>

                  {visualMode === 'weave' && selectedFabric === 'cotton_combed' && (
                    <div className="inline-flex gap-1">
                      {(['20s', '24s', '30s'] as CottonWeight[]).map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setSimWeight(w)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold border cursor-pointer ${
                            simWeight === w
                              ? 'border-[#f97316] bg-[#f97316] text-white'
                              : 'border-[#525252] text-[#d4d4d4] hover:border-white'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#2e2e2e] bg-[#0d0d0d]">
                  {visualMode === 'photo' ? (
                    <img
                      src={activeImage.src}
                      alt={activeSpec.label}
                      className={activeImage.className}
                    />
                  ) : (
                    <canvas
                      ref={weaveCanvasRef}
                      width={480}
                      height={360}
                      className="w-full h-full block object-cover"
                      aria-label={`${activeSpec.label} macro weave texture`}
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#d4d4d4] mt-4 pt-3 border-t border-[#2e2e2e]">
                <span className="font-bold uppercase tracking-wider">
                  {activeSpec.label}
                  {visualMode === 'weave' && selectedFabric === 'cotton_combed'
                    ? ` • ${simWeight}`
                    : ''}
                </span>
                <span className="text-[#f97316] font-mono">{t.guide.macroTag}</span>
              </div>
            </div>

            {/* Info side */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0d0d0d]">
                    {activeCopy.title}
                  </h3>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#0d0d0d] text-white tabular-nums">
                    {activeSpec.gsm}
                  </span>
                </div>
                <p className="text-sm text-[#525252] leading-relaxed mb-6">{activeCopy.desc}</p>

                {/* Quick Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <div className="bg-white rounded-xl border border-[#d4d4d4] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#737373] mb-1">
                      {gp.compositionLabel}
                    </p>
                    <p className="text-xs font-bold text-[#0d0d0d]">{activeDetail.composition}</p>
                  </div>
                  <div className="bg-white rounded-xl border border-[#d4d4d4] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#737373] mb-1">
                      {gp.drapeLabel}
                    </p>
                    <p className="text-xs font-bold text-[#0d0d0d]">{activeDetail.drape}</p>
                  </div>
                  <div className="bg-white rounded-xl border border-[#d4d4d4] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#737373] mb-1">
                      {gp.shrinkLabel}
                    </p>
                    <p className="text-xs font-bold text-[#0d0d0d]">{activeDetail.shrink}</p>
                  </div>
                </div>

                {/* 3 Metric Bars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1 tabular-nums">
                      <span>{t.guide.thicknessLabel}</span>
                      <span>{activeSpec.thickness}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#d4d4d4] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0d0d0d] border-r-2 border-r-[#f97316] transition-all duration-300"
                        style={{ width: `${activeSpec.thickness}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1 tabular-nums">
                      <span>{t.guide.coolLabel}</span>
                      <span>{activeSpec.cool}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#d4d4d4] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#525252] border-r-2 border-r-[#f97316] transition-all duration-300"
                        style={{ width: `${activeSpec.cool}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1 tabular-nums">
                      <span>{gp.softnessLabel}</span>
                      <span>{activeDetail.softness}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#d4d4d4] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0d0d0d] border-r-2 border-r-[#e4cea4] transition-all duration-300"
                        style={{ width: `${activeDetail.softness}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Pros & Note */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl border border-[#d4d4d4] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0d0d0d] mb-2.5">
                      {gp.prosLabel}
                    </p>
                    <ul className="space-y-2">
                      {activeDetail.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2 text-xs text-[#2e2e2e]">
                          <Check className="w-3.5 h-3.5 text-[#f97316] shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white rounded-xl border border-[#d4d4d4] border-l-[3px] border-l-[#f97316] p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0d0d0d] mb-1 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#f97316]" />
                        {gp.notesLabel}
                      </p>
                      <p className="text-xs text-[#525252] leading-relaxed">{activeDetail.note}</p>
                    </div>
                    <div className="rounded-xl bg-[#0d0d0d] text-white p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#e4cea4] mb-1">
                        {gp.bestPrintLabel}
                      </p>
                      <p className="text-xs text-[#d4d4d4] leading-relaxed">
                        {activeDetail.bestPrint}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cotton Combed Thickness Guide (20s / 24s / 30s) */}
      <section
        id="guide-thickness"
        className="bg-[#f8f8f8] py-16 sm:py-20 border-b border-[#d4d4d4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
                {gp.thicknessKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2.5">
                {gp.thicknessTitle}
              </h2>
              <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-3" />
              <p className="text-sm text-[#525252] max-w-2xl">{gp.thicknessSub}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#2e2e2e] rounded-xl bg-white border border-[#d4d4d4] px-3.5 py-2 shrink-0">
              <Info className="w-4 h-4 text-[#f97316]" />
              <span>{lang === 'en' ? '20s (Thickest) → 30s (Lightest)' : '20s (Tebal) → 30s (Ringan)'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gp.thicknessRows.map((row) => {
              const isPopular = row.code === '24s';
              return (
                <div
                  key={row.code}
                  className={`p-6 rounded-2xl border flex flex-col justify-between transition-colors ${
                    isPopular
                      ? 'bg-[#0d0d0d] text-white border-[#0d0d0d]'
                      : 'bg-white text-[#0d0d0d] border-[#d4d4d4]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-4xl sm:text-5xl font-bold tabular-nums ${
                          isPopular ? 'text-[#e4cea4]' : 'text-[#0d0d0d]'
                        }`}
                      >
                        {row.code}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg ${
                          isPopular
                            ? 'bg-[#f97316] text-white'
                            : 'bg-[#f2f2f2] text-[#2e2e2e]'
                        }`}
                      >
                        {row.badge}
                      </span>
                    </div>

                    <p
                      className={`text-xs font-mono font-bold mb-4 tabular-nums ${
                        isPopular ? 'text-[#d4d4d4]' : 'text-[#525252]'
                      }`}
                    >
                      {row.gsm}
                    </p>

                    {/* Visual layer stack representing yarn thickness */}
                    <div className="mb-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`block w-full rounded-full ${
                            isPopular ? 'bg-[#e4cea4]' : 'bg-[#0d0d0d]'
                          }`}
                          style={{
                            height:
                              row.code === '20s'
                                ? '14px'
                                : row.code === '24s'
                                ? '10px'
                                : '6px',
                          }}
                        />
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1 tabular-nums">
                            <span className={isPopular ? 'text-[#d4d4d4]' : 'text-[#2e2e2e]'}>
                              {t.guide.thicknessLabel}
                            </span>
                            <span>{row.thicknessPct}%</span>
                          </div>
                          <div
                            className={`h-1.5 w-full rounded-full overflow-hidden ${
                              isPopular ? 'bg-[#2e2e2e]' : 'bg-[#e5e5e5]'
                            }`}
                          >
                            <div
                              className={`h-full rounded-full ${
                                isPopular ? 'bg-[#e4cea4]' : 'bg-[#0d0d0d]'
                              }`}
                              style={{ width: `${row.thicknessPct}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1 tabular-nums">
                            <span className={isPopular ? 'text-[#d4d4d4]' : 'text-[#2e2e2e]'}>
                              {t.guide.coolLabel}
                            </span>
                            <span>{row.coolPct}%</span>
                          </div>
                          <div
                            className={`h-1.5 w-full rounded-full overflow-hidden ${
                              isPopular ? 'bg-[#2e2e2e]' : 'bg-[#e5e5e5]'
                            }`}
                          >
                            <div
                              className="h-full rounded-full bg-[#f97316]"
                              style={{ width: `${row.coolPct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed mb-3 ${
                        isPopular ? 'text-[#d4d4d4]' : 'text-[#525252]'
                      }`}
                    >
                      <strong className={isPopular ? 'text-white' : 'text-[#0d0d0d]'}>
                        {lang === 'en' ? 'Hand-feel: ' : 'Sensasi di kulit: '}
                      </strong>
                      {row.feel}
                    </p>
                  </div>

                  <div
                    className={`pt-4 mt-4 border-t text-xs leading-relaxed ${
                      isPopular
                        ? 'border-[#2e2e2e] text-[#f2f2f2]'
                        : 'border-[#e5e5e5] text-[#2e2e2e]'
                    }`}
                  >
                    <p
                      className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${
                        isPopular ? 'text-[#e4cea4]' : 'text-[#737373]'
                      }`}
                    >
                      {lang === 'en' ? 'Best For' : 'Cocok Untuk'}
                    </p>
                    <p className="mb-4">{row.bestFor}</p>
                    <a
                      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                        lang === 'en'
                          ? `Hi Peek Me Apparel, I would like to consult on T-Shirt with Cotton Combed ${row.code}.`
                          : `Halo Peek Me Apparel, saya ingin konsultasi T-Shirt bahan Cotton Combed ${row.code}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer block text-center ${
                        isPopular
                          ? 'bg-white text-[#0d0d0d] border-white hover:bg-[#e4cea4] hover:border-[#e4cea4]'
                          : 'bg-[#0d0d0d] text-white border-[#0d0d0d] hover:border-[#f97316]'
                      }`}
                    >
                      {lang === 'en'
                        ? `Ask Combed ${row.code} via WA →`
                        : `Tanya Combed ${row.code} via WA →`}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Fabric Finder ("Bantu Pilih Bahan") */}
      <section id="guide-finder" className="bg-white py-16 sm:py-20 border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
              {gp.finderKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2.5">
              {gp.finderTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-3" />
            <p className="text-sm text-[#525252] max-w-2xl">{gp.finderSub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Steps Column */}
            <div className="lg:col-span-7 space-y-6 bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-6 sm:p-8">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d0d0d] mb-3.5 flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-[#f97316]" />
                  {gp.finderStep1}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CORE_FINDER_PRODUCTS.map((item) => {
                    const active = finderProduct === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFinderProduct(item.id)}
                        className={`px-3 py-3 rounded-xl text-xs font-bold border text-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0d0d0d] text-white border-[#0d0d0d] border-b-2 border-b-[#f97316]'
                            : 'bg-white text-[#2e2e2e] border-[#d4d4d4] hover:border-[#0d0d0d]'
                        }`}
                      >
                        {lang === 'en' ? item.labelEn : item.labelId}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#d4d4d4]">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d0d0d] mb-3.5 flex items-center gap-2">
                  <ThermometerSun className="w-4 h-4 text-[#f97316]" />
                  {gp.finderStep2}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {gp.priorities.map((p) => {
                    const active = finderPriority === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setFinderPriority(p.id)}
                        className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0d0d0d] text-white border-[#0d0d0d] border-b-2 border-b-[#f97316]'
                            : 'bg-white text-[#0d0d0d] border-[#d4d4d4] hover:border-[#0d0d0d]'
                        }`}
                      >
                        <p className="text-xs font-extrabold mb-1">{p.label}</p>
                        <p
                          className={`text-[11px] leading-snug ${
                            active ? 'text-[#d4d4d4]' : 'text-[#737373]'
                          }`}
                        >
                          {p.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Recommendation Result Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0d0d0d] text-white border border-[#2e2e2e] flex flex-col justify-between overflow-hidden">
              <div>
                <div className="relative h-36 overflow-hidden border-b border-[#2e2e2e]">
                  <img
                    src={recImage.src}
                    alt={recFabricLabel}
                    className={recImage.className}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/50 to-transparent" />
                  <p className="absolute bottom-3 left-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e4cea4] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#f97316]" />
                    {gp.resultLabel}
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#171717] border border-[#2e2e2e] p-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#a3a3a3] mb-1">
                        {gp.resultFabricLabel}
                      </p>
                      <p className="text-sm font-extrabold text-white">{recFabricLabel}</p>
                    </div>
                    <div className="rounded-xl bg-[#171717] border border-[#2e2e2e] p-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#a3a3a3] mb-1">
                        {gp.resultPrintLabel}
                      </p>
                      <p className="text-sm font-extrabold text-[#e4cea4]">
                        {recommendation.printMethod}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#a3a3a3] mb-1">
                      {gp.resultReasonLabel}
                    </p>
                    <p className="text-xs sm:text-sm text-[#d4d4d4] leading-relaxed">
                      {lang === 'en' ? recommendation.reasonEn : recommendation.reasonId}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2.5">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                    lang === 'en'
                      ? `Hi Peek Me Apparel, I would like to consult on my fabric finder result: ${recFabricLabel}.`
                      : `Halo Peek Me Apparel, saya ingin konsultasi hasil pilihan bahan: ${recFabricLabel}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer block text-center"
                >
                  {gp.resultCtaStudio}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenShop({
                      category: finderProduct,
                      label: t.catalog.categories[finderProduct],
                    })
                  }
                  className="w-full py-2.5 rounded-xl bg-transparent text-white text-xs font-bold uppercase tracking-wider border border-[#525252] hover:border-white transition-colors cursor-pointer"
                >
                  {gp.resultCtaShop}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DTF Printing vs Printing Sablon */}
      <section
        id="guide-printing"
        className="bg-[#f8f8f8] py-16 sm:py-20 border-b border-[#d4d4d4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#737373] mb-1.5">
              {gp.printKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d0d0d] mb-2.5">
              {gp.printTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-3" />
            <p className="text-sm text-[#525252] max-w-2xl">{gp.printSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {[
              {
                title: t.aboutPage.sablonTitle,
                tag: t.aboutPage.sablonTag,
                img: PRINTING_SABLON_IMG,
                info: gp.sablonInfo,
              },
              {
                title: t.aboutPage.dtfTitle,
                tag: t.aboutPage.dtfTag,
                img: PRINTING_DTF_IMG,
                info: gp.dtfInfo,
              },
            ].map((method) => (
              <div
                key={method.title}
                className="bg-white rounded-2xl border border-[#d4d4d4] overflow-hidden flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-[#171717]">
                  <img
                    src={method.img}
                    alt={method.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                    <h3 className="text-2xl font-bold text-white">{method.title}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#f97316] text-white shrink-0">
                      {method.tag}
                    </span>
                  </div>
                </div>

                <dl className="divide-y divide-[#e5e5e5] p-5 sm:p-6 text-xs sm:text-sm flex-1">
                  <div className="py-3 first:pt-0 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 font-bold text-[#737373] uppercase text-[11px] tracking-wider">
                      {gp.printSpecs.bestQty}
                    </dt>
                    <dd className="col-span-7 font-semibold text-[#0d0d0d]">
                      {method.info.bestQty}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 font-bold text-[#737373] uppercase text-[11px] tracking-wider">
                      {gp.printSpecs.colorDetail}
                    </dt>
                    <dd className="col-span-7 text-[#2e2e2e]">{method.info.colorDetail}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 font-bold text-[#737373] uppercase text-[11px] tracking-wider">
                      {gp.printSpecs.feel}
                    </dt>
                    <dd className="col-span-7 text-[#2e2e2e]">{method.info.feel}</dd>
                  </div>
                  <div className="py-3 last:pb-0 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 font-bold text-[#737373] uppercase text-[11px] tracking-wider">
                      {gp.printSpecs.idealFor}
                    </dt>
                    <dd className="col-span-7 text-[#2e2e2e]">{method.info.idealFor}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* 4 Additional Printing Methods (Sublim, Rubber, Plastisol, Discharge) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {gp.extraPrintMethods.map((method) => (
              <div
                key={method.id}
                className="bg-white rounded-2xl border border-[#d4d4d4] p-5 flex flex-col"
              >
                <div className="mb-3 pb-3 border-b border-[#f2f2f2]">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#f2f2f2] text-[#2e2e2e] mb-2">
                    {method.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[#0d0d0d]">{method.title}</h3>
                  <div className="w-8 h-[3px] rounded-full bg-[#f97316] mt-1.5" />
                </div>
                <dl className="space-y-2.5 text-xs flex-1">
                  <div>
                    <dt className="font-bold text-[#737373] uppercase text-[10px] tracking-wider">
                      {gp.printSpecs.bestQty}
                    </dt>
                    <dd className="font-semibold text-[#0d0d0d] mt-0.5">{method.bestQty}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#737373] uppercase text-[10px] tracking-wider">
                      {gp.printSpecs.colorDetail}
                    </dt>
                    <dd className="text-[#2e2e2e] mt-0.5">{method.colorDetail}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#737373] uppercase text-[10px] tracking-wider">
                      {gp.printSpecs.feel}
                    </dt>
                    <dd className="text-[#2e2e2e] mt-0.5">{method.feel}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#737373] uppercase text-[10px] tracking-wider">
                      {gp.printSpecs.idealFor}
                    </dt>
                    <dd className="text-[#2e2e2e] mt-0.5">{method.idealFor}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Matriks Rekomendasi per Produk */}
          <div>
            <h3 className="text-lg font-extrabold text-[#0d0d0d] mb-5 flex items-center gap-2.5">
              <span className="w-1.5 h-5 rounded-full bg-[#f97316]" />
              {t.guide.matrixTitle}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#d4d4d4] bg-white">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#0d0d0d] text-white uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">{t.guide.colProduct}</th>
                    <th className="py-3.5 px-4">{t.guide.colMaterial}</th>
                    <th className="py-3.5 px-4">{t.guide.colPrinting}</th>
                    <th className="py-3.5 px-4">{t.guide.colMinOrder}</th>
                    <th className="py-3.5 px-4 text-right">
                      {lang === 'en' ? 'Action' : 'Aksi'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d4d4d4]">
                  {productCategoryMatrix.map((row) => (
                    <tr key={row.categoryKey} className="hover:bg-[#f8f8f8] transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#0d0d0d] whitespace-nowrap">
                        {lang === 'en' ? row.labelEn : row.labelId}
                      </td>
                      <td className="py-3.5 px-4 text-[#2e2e2e]">
                        {lang === 'en' ? row.materialEn : row.materialId}
                      </td>
                      <td className="py-3.5 px-4 text-[#525252]">{row.printing}</td>
                      <td className="py-3.5 px-4 text-xs font-semibold text-[#525252] tabular-nums whitespace-nowrap">
                        {lang === 'en' ? row.minOrderEn : row.minOrderId}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenShop({ category: row.categoryKey })}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0d0d0d] hover:text-[#f97316] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {lang === 'en' ? 'View Items' : 'Lihat Produk'}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Fabric Color Catalog (100 Shades) */}
      <section id="guide-colors" className="bg-white py-16 sm:py-20 border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ColorCatalogSection
            id="guide-color-catalog"
            lang={lang}
            t={t}
            activeColor={activeColor}
            onSelectColor={onSelectColor}
            headingAs="h2"
          />
        </div>
      </section>

      {/* 7. Quick Care Tips */}
      <section className="bg-[#f8f8f8] py-14 sm:py-16 border-b border-[#d4d4d4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#525252] flex items-center gap-2.5 mb-2">
              <span className="w-1.5 h-4 rounded-full bg-[#f97316] inline-block" />
              <span>{gp.careKicker}</span>
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0d0d0d]">{gp.careTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {gp.careTips.map((tip, idx) => {
              const Icon = careIcons[idx] || RefreshCw;
              return (
                <div key={tip.title} className="bg-white rounded-2xl border border-[#d4d4d4] p-5">
                  <div className="w-10 h-10 rounded-xl bg-[#0d0d0d] text-[#e4cea4] flex items-center justify-center mb-3.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0d0d0d] mb-1.5">{tip.title}</h3>
                  <p className="text-xs text-[#525252] leading-relaxed">{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA Band */}
      <section className="bg-[#0d0d0d] text-white py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{gp.ctaTitle}</h2>
          <div className="w-10 h-[3px] rounded-full bg-[#f97316] mx-auto mb-4" />
          <p className="text-sm text-[#d4d4d4] max-w-2xl mx-auto mb-8 leading-relaxed">
            {gp.ctaSub}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenShop({ category: 'all' })}
              className="px-6 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {gp.resultCtaShop}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0d0d0d] hover:bg-[#e4cea4] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {gp.ctaWa}
            </a>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent text-[#d4d4d4] border border-[#525252] hover:border-white hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {gp.backToHome.replace(/^←\s*/, '')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
