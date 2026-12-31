import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  HelpCircle,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Search,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BRAND_LOGO_KEY,
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_MAPS_LINK_URL,
  CartItem,
  ColorSwatch,
  FINISHING_METHODS,
  FabricType,
  INSTAGRAM_URL,
  Lang,
  PageView,
  ProductId,
  ProductItem,
  WA_DISPLAY,
  WA_NUMBER,
  catalogCategoryKeys,
  colorFamiliesData,
  colorsData,
  fabricSpecs,
} from '../data/appData';
import { Translations } from '../data/translations';

interface SearchModalProps {
  open: boolean;
  lang: Lang;
  t: Translations;
  products: ProductItem[];
  onClose: () => void;
  onPickProduct: (product: ProductItem) => void;
  onPickCategory: (category: ProductItem['categoryKey']) => void;
  onPickPage: (page: PageView, sectionId?: string) => void;
  onPickGuide: (opts: { sectionId?: string; fabric?: FabricType }) => void;
  onPickFaqItem: (faqId: string) => void;
  onPickColor: (swatch: ColorSwatch) => void;
  onPickColorCatalog: () => void;
  onSearchInShop: (query: string) => void;
}

interface MenuShortcut {
  id: string;
  label: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

interface MaterialShortcut {
  id: string;
  kind: 'fabric' | 'printing';
  label: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

interface ContactAction {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  keywords: string;
  icon: 'wa' | 'ig' | 'mail' | 'map';
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  lang,
  t,
  products,
  onClose,
  onPickProduct,
  onPickCategory,
  onPickPage,
  onPickGuide,
  onPickFaqItem,
  onPickColor,
  onPickColorCatalog,
  onSearchInShop,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const isEn = lang === 'en';
  const q = query.toLowerCase().trim();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
  const matchesAll = (text: string) => {
    const lower = text.toLowerCase();
    return tokens.every((tk) => lower.includes(tk));
  };

  // 1. Pages & Website Sections
  const menuShortcuts: MenuShortcut[] = [
    {
      id: 'home',
      label: isEn ? 'Home' : 'Beranda',
      subtitle: isEn ? 'Main landing page & highlights' : 'Halaman utama & highlight produk',
      keywords: 'beranda home awal utama landing hero peek me',
      action: () => onPickPage('home', 'home'),
    },
    {
      id: 'shop',
      label: isEn ? 'Shop / Full Catalog' : 'Menu Belanja / Katalog Produk',
      subtitle: isEn ? `Browse all ${products.length} custom products` : `Lihat semua ${products.length} produk custom`,
      keywords: 'belanja shop katalog produk catalog etalase semua barang order pesan beli',
      action: () => onPickPage('shop'),
    },
    {
      id: 'color-catalog',
      label: isEn ? 'Fabric Color Catalog' : 'Katalog Warna Kain',
      subtitle: isEn ? '5 real shade cards & 100+ color choices' : '5 kartu warna asli & 100+ pilihan warna',
      keywords: 'katalog warna color catalog shade card swatch palet pilihan warna',
      action: () => onPickColorCatalog(),
    },
    {
      id: 'guide',
      label: isEn ? 'Fabric & Printing Guide' : 'Panduan Kain & Printing',
      subtitle: isEn ? 'Compare fabrics, thickness & printing' : 'Perbandingan kain, ketebalan & teknik cetak',
      keywords: 'panduan bahan kain edukasi guide fabric belajar spesifikasi material',
      action: () => onPickGuide({}),
    },
    {
      id: 'guide-thickness',
      label: isEn ? 'Thickness Comparison (20s / 24s / 30s)' : 'Perbandingan Ketebalan (20s / 24s / 30s)',
      subtitle: isEn ? 'Cotton Combed weight & GSM chart' : 'Tabel gramasi & ketebalan Cotton Combed',
      keywords: 'ketebalan thickness gsm 20s 24s 30s tipis tebal adem berat gramasi combed',
      action: () => onPickGuide({ sectionId: 'guide-thickness', fabric: 'cotton_combed' }),
    },
    {
      id: 'guide-finder',
      label: isEn ? 'Smart Fabric Finder' : 'Rekomendasi Bahan per Produk',
      subtitle: isEn ? 'Find the right fabric & printing by product' : 'Pilih kain & sablon terbaik sesuai produk',
      keywords: 'finder pemilih rekomendasi cocok matriks perbandingan pilih bahan',
      action: () => onPickGuide({ sectionId: 'guide-finder' }),
    },
    {
      id: 'guide-printing',
      label: isEn ? 'Printing Methods (6 Options)' : 'Metode Printing (6 Pilihan)',
      subtitle: 'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge',
      keywords: 'metode printing cetak sablon dtf sublim rubber plastisol discharge finishing',
      action: () => onPickGuide({ sectionId: 'guide-printing' }),
    },
    {
      id: 'about',
      label: isEn ? 'About Us' : 'Tentang Kami',
      subtitle: isEn ? 'Company profile, vision & capabilities' : 'Profil Peek Me Apparel, visi & kapasitas produksi',
      keywords: 'tentang kami about profil perusahaan pabrik konveksi bandung visi misi siapa kami',
      action: () => onPickPage('about'),
    },
    {
      id: 'faq',
      label: isEn ? 'FAQ / Questions & Answers' : 'FAQ / Tanya Jawab',
      subtitle: isEn ? 'MOQ, payment, production time & warranty' : 'MOQ, pembayaran, estimasi produksi & garansi',
      keywords: 'faq tanya jawab bantuan help moq minimal order lusin corporate dp bayar garansi lama produksi',
      action: () => onPickPage('faq'),
    },
    {
      id: 'contact',
      label: isEn ? 'Contact Us & Location' : 'Kontak Kami & Alamat',
      subtitle: isEn ? 'Bandung workshop, WhatsApp & email' : 'Workshop Bandung, WhatsApp & email admin',
      keywords: 'kontak contact hubungi admin alamat bandung bkr lokasi workshop kantor jam operasional buka 24 jam',
      action: () => onPickPage('contact'),
    },
  ];

  const matchedMenus = q
    ? menuShortcuts.filter((m) => matchesAll(`${m.label} ${m.subtitle} ${m.keywords}`))
    : [];

  // 2. Product Categories (9 categories)
  const categoryAliases: Record<ProductItem['categoryKey'], string> = {
    tshirt: 'kaos tee shirt baju oblong crop tie dye',
    polo: 'polo kerah seragam kantor pique lacoste',
    jaket_hoodie: 'jaket hoodie crewneck sweater fleece zipper outerwear',
    jersey: 'jersey sport olahraga padel futsal sublim lari',
    cap: 'topi cap hat baseball rimba bucket',
    apron: 'apron celemek barista kitchen kafe denim',
    totebag: 'tote bag tas kanvas belanja goodie',
    pouch: 'pouch tas duffel dompet zipper travel kosmetik',
    aksesoris: 'aksesoris bandana scarf syal merchandise',
  };

  const matchedCategories = q
    ? catalogCategoryKeys
        .filter((k): k is ProductItem['categoryKey'] => k !== 'all')
        .filter((k) => matchesAll(`${t.catalog.categories[k]} ${categoryAliases[k]}`))
    : [];

  // 3. Products (all 32+ items)
  const matchedProducts = q
    ? products.filter((p) => {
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
          t.catalog.categories[p.categoryKey],
          categoryAliases[p.categoryKey],
          p.material,
          p.materialEn,
          p.printing,
          p.portfolio,
          p.portfolioEn,
          p.fit,
          colorFamLabels,
          variantColors,
        ].join(' ');
        return matchesAll(haystack);
      })
    : [];

  // 4. Fabrics & Printing Methods
  const fabricAliases: Record<FabricType, string> = {
    cotton_combed: 'cotton combed 20s 24s 30s katun kaos adem lembut',
    cvc: 'cvc chief value cotton lacoste pique polo kanvas twill drill',
    cotton_fleece: 'cotton fleece hoodie crewneck jaket tebal hangat 280 300 330 gsm',
  };

  const printingSubtitles: Record<string, { id: string; en: string; kw: string }> = {
    'DTF Printing': {
      id: 'Full color tajam untuk logo & desain detail',
      en: 'Sharp full-color print for detailed graphics',
      kw: 'dtf direct to film digital full color gradasi',
    },
    'Printing Sablon': {
      id: 'Sablon manual presisi untuk produksi massal',
      en: 'Precision screen printing for bulk orders',
      kw: 'sablon manual screen print tinta',
    },
    Sublim: {
      id: 'Cetak menyatu ke serat kain, cocok untuk jersey',
      en: 'Dye-sublimation print, ideal for jerseys',
      kw: 'sublim sublimasi fullprint jersey olahraga',
    },
    'Print Rubber': {
      id: 'Hasil lentur, solid & ekonomis di berbagai kain',
      en: 'Flexible, solid & cost-effective print',
      kw: 'rubber karet lentur elastis',
    },
    'Print Plastisol': {
      id: 'Warna pekat, detail halus & awet dicuci',
      en: 'Rich opacity, fine detail & wash durability',
      kw: 'plastisol distro awet minyak pekat',
    },
    'Print Discharge': {
      id: 'Tinta meresap ke kain, terasa lembut tanpa kaku',
      en: 'Soft hand-feel ink absorbed into fabric',
      kw: 'discharge cabut warna lembut halus meresap',
    },
  };

  const materialShortcuts: MaterialShortcut[] = [
    ...fabricSpecs.map((f) => ({
      id: `fab-${f.id}`,
      kind: 'fabric' as const,
      label: f.label,
      subtitle: `${f.gsm} • ${isEn ? t.guide.fabrics[f.id].desc : t.guide.fabrics[f.id].desc}`.slice(0, 72),
      keywords: `${f.label} ${f.gsm} ${fabricAliases[f.id]}`,
      action: () => onPickGuide({ sectionId: 'guide-fabrics', fabric: f.id }),
    })),
    ...FINISHING_METHODS.map((method) => {
      const info = printingSubtitles[method];
      return {
        id: `prt-${method}`,
        kind: 'printing' as const,
        label: method,
        subtitle: info ? (isEn ? info.en : info.id) : isEn ? 'Custom printing option' : 'Opsi metode cetak',
        keywords: `${method} cetak print printing sablon ${info?.kw || ''}`,
        action: () => onPickGuide({ sectionId: 'guide-printing' }),
      };
    }),
  ];

  const matchedMaterials = q
    ? materialShortcuts.filter((item) => matchesAll(`${item.label} ${item.subtitle} ${item.keywords}`))
    : [];

  // 5. Color Families & Individual Swatches
  const colorFamAliases: Record<string, string> = {
    black: 'hitam black jet charcoal arang gelap',
    blue: 'biru navy royal sky denim dongker toska blue',
    green: 'hijau green sage olive army botol emerald lime mint',
    grey: 'abu misty grey gray heather silver',
    natural: 'krem cream beige natural khaki coklat brown tan sand mocca',
    orange: 'oranye orange oren terracotta bata coral',
    red: 'merah red maroon burgundy crimson cabe',
    white: 'putih white broken white bw off white gading',
    yellow: 'kuning yellow mustard lemon lime gold emas',
  };

  const matchedColorFamilies = q
    ? colorFamiliesData.filter((cf) =>
        matchesAll(`${cf.labelId} ${cf.labelEn} warna color ${colorFamAliases[cf.id] || ''}`)
      )
    : [];

  const matchedColors = q ? colorsData.filter((c) => matchesAll(`${c.name} ${c.tone}`)) : [];

  // 6. FAQ items (search questions, answers & tips)
  const matchedFaqs = q
    ? t.faqPage.items
        .filter((item) => matchesAll(`${item.q} ${item.a} ${item.tip || ''} ${item.category}`))
        .slice(0, 6)
    : [];

  // 7. Quick Contact Actions
  const contactActions: ContactAction[] = [
    {
      id: 'wa',
      label: isEn ? `WhatsApp Admin (${WA_DISPLAY})` : `Chat WhatsApp Admin (${WA_DISPLAY})`,
      subtitle: isEn ? 'Fast consultation & custom order quotes' : 'Konsultasi cepat, mockup & penawaran harga',
      href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.footer.waGreeting)}`,
      keywords: 'whatsapp wa chat admin nomor telepon hp kontak order pesan konsultasi cs 0838',
      icon: 'wa',
    },
    {
      id: 'ig',
      label: 'Instagram @peekmeapparel',
      subtitle: isEn ? 'See latest portfolio & updates' : 'Lihat portofolio & update produksi terbaru',
      href: INSTAGRAM_URL,
      keywords: 'instagram ig sosmed social media peekmeapparel portofolio',
      icon: 'ig',
    },
    {
      id: 'mail',
      label: CONTACT_EMAIL,
      subtitle: isEn ? 'Send brief, RFQ or design files' : 'Kirim brief, penawaran corporate atau file desain',
      href: `mailto:${CONTACT_EMAIL}`,
      keywords: 'email mail surat peekmeapparel gmail rfq penawaran',
      icon: 'mail',
    },
    {
      id: 'map',
      label: isEn ? 'Workshop Location (Google Maps)' : 'Lokasi Workshop Bandung (Google Maps)',
      subtitle: CONTACT_ADDRESS,
      href: CONTACT_MAPS_LINK_URL,
      keywords: 'maps map lokasi alamat bandung bkr cigereleng regol jawa barat workshop kantor arah',
      icon: 'map',
    },
  ];

  const matchedContacts = q
    ? contactActions.filter((a) => matchesAll(`${a.label} ${a.subtitle} ${a.keywords}`))
    : [];

  const totalResults =
    matchedMenus.length +
    matchedCategories.length +
    matchedProducts.length +
    matchedMaterials.length +
    matchedColorFamilies.length +
    matchedColors.length +
    matchedFaqs.length +
    matchedContacts.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q) return;
    if (matchedProducts.length > 0) {
      onClose();
      onSearchInShop(query.trim());
    } else if (matchedCategories.length > 0) {
      onClose();
      onPickCategory(matchedCategories[0]);
    } else if (matchedMenus.length > 0) {
      onClose();
      matchedMenus[0].action();
    } else if (matchedMaterials.length > 0) {
      onClose();
      matchedMaterials[0].action();
    } else if (matchedFaqs.length > 0) {
      onClose();
      onPickFaqItem(matchedFaqs[0].id);
    } else if (matchedColorFamilies.length > 0) {
      onClose();
      onPickColorCatalog();
    } else if (matchedColors.length > 0) {
      onClose();
      onPickColor(matchedColors[0]);
    } else {
      onClose();
      onSearchInShop(query.trim());
    }
  };

  const quickChips = isEn
    ? ['Shop Catalog', 'Color Catalog', 'Hoodie', 'Jersey', 'DTF Printing', 'Cotton Combed', 'MOQ', 'Apron', 'Black', 'Contact']
    : ['Menu Belanja', 'Katalog Warna', 'Hoodie', 'Jersey', 'DTF Printing', 'Cotton Combed', 'MOQ', 'Apron', 'Hitam', 'Kontak'];

  const renderContactIcon = (icon: ContactAction['icon']) => {
    if (icon === 'wa') return <MessageCircle className="w-4 h-4 text-[#16a34a]" />;
    if (icon === 'ig') return <Instagram className="w-4 h-4 text-[#f97316]" />;
    if (icon === 'mail') return <Mail className="w-4 h-4 text-[#0d0d0d]" />;
    return <MapPin className="w-4 h-4 text-[#ea580c]" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-16 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden border border-[#d4d4d4] shadow-2xl">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#e5e5e5] px-4 py-3.5">
          <Search className="w-4 h-4 text-[#737373] mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search menus, products, fabrics, printing, colors, FAQ, or contact...'
                : 'Cari menu, produk, bahan, printing, warna, FAQ, atau kontak...'
            }
            className="w-full text-sm focus:outline-none placeholder:text-[#a3a3a3]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] font-semibold text-[#737373] hover:text-[#0d0d0d] px-2 cursor-pointer"
            >
              {isEn ? 'Clear' : 'Hapus'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#737373] hover:bg-[#f2f2f2] hover:text-[#0d0d0d] ml-1 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[68vh] overflow-y-auto p-3.5 space-y-4">
          {!q && (
            <div className="space-y-4 px-1 py-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] mb-2">
                  {isEn ? 'Popular Searches' : 'Pencarian Populer'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setQuery(chip)}
                      className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#f5f5f5] hover:bg-[#0d0d0d] hover:text-white text-[#2e2e2e] border border-[#e5e5e5] transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] mb-2">
                  {isEn ? 'Quick Menu Navigation' : 'Akses Cepat Semua Menu'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {menuShortcuts.slice(0, 6).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        m.action();
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-white border border-[#e5e5e5] flex items-center justify-center shrink-0">
                          <Compass className="w-3.5 h-3.5 text-[#f97316]" />
                        </span>
                        <span className="min-w-0">
                          <strong className="text-xs font-bold text-[#0d0d0d] block truncate">{m.label}</strong>
                          <span className="text-[11px] text-[#737373] block truncate">{m.subtitle}</span>
                        </span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#a3a3a3] group-hover:text-[#0d0d0d] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {q && totalResults === 0 && (
            <div className="p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-[#0d0d0d]">{t.modals.searchNoResult}</p>
              <p className="text-xs text-[#737373]">
                {isEn
                  ? 'Try searching: "Hoodie", "Katalog Warna", "DTF", "Cotton Combed", "MOQ", or "WhatsApp".'
                  : 'Coba kata kunci lain seperti: "Hoodie", "Katalog Warna", "DTF", "Cotton Combed", "MOQ", atau "WhatsApp".'}
              </p>
            </div>
          )}

          {/* 1. Menu & Halaman */}
          {matchedMenus.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? `Menus & Pages (${matchedMenus.length})` : `Menu & Halaman (${matchedMenus.length})`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedMenus.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      m.action();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-[#fafafa] hover:bg-[#0d0d0d] border border-[#e5e5e5] hover:border-[#0d0d0d] flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#e5e5e5] group-hover:bg-white/10 group-hover:border-white/20 flex items-center justify-center shrink-0">
                        <Compass className="w-3.5 h-3.5 text-[#f97316]" />
                      </span>
                      <span className="min-w-0">
                        <strong className="text-xs font-bold text-[#0d0d0d] group-hover:text-white block truncate">
                          {m.label}
                        </strong>
                        <span className="text-[11px] text-[#737373] group-hover:text-[#d4d4d4] block truncate">
                          {m.subtitle}
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#a3a3a3] group-hover:text-[#f97316] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. Kategori Produk */}
          {matchedCategories.length > 0 && (
            <div className={matchedMenus.length > 0 ? 'pt-2.5 border-t border-[#f2f2f2]' : ''}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? 'Product Categories' : 'Kategori Produk'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {matchedCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onClose();
                      onPickCategory(cat);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-[#0d0d0d] text-white hover:bg-[#f97316] transition-colors cursor-pointer"
                  >
                    <Tag className="w-3 h-3" />
                    {t.catalog.categories[cat]} →
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Produk */}
          {matchedProducts.length > 0 && (
            <div className="pt-2.5 border-t border-[#f2f2f2]">
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                  {isEn
                    ? `Products (${matchedProducts.length})`
                    : `Produk Ditemukan (${matchedProducts.length})`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSearchInShop(query.trim());
                  }}
                  className="text-[11px] font-bold text-[#f97316] hover:underline cursor-pointer"
                >
                  {isEn ? 'View all in Shop →' : 'Lihat semua di Belanja →'}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedProducts.slice(0, 8).map((p) => {
                  const thumb = p.variants[0]?.imageUrl || p.defaultImageUrl;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onPickProduct(p);
                      }}
                      className="w-full text-left p-2 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] hover:border-[#d4d4d4] flex items-center gap-3 transition-colors cursor-pointer group"
                    >
                      <div className="w-14 h-16 rounded-lg bg-[#f2f2f2] shrink-0 overflow-hidden flex items-center justify-center">
                        <img
                          src={thumb}
                          alt={p.name}
                          className="w-full h-full object-contain mix-blend-multiply p-0.5 group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#f97316] block">
                          {t.catalog.categories[p.categoryKey]} • {p.styleId}
                        </span>
                        <strong className="text-xs font-bold text-[#0d0d0d] block truncate mt-0.5">
                          {p.name}
                        </strong>
                        <span className="text-[11px] text-[#737373] block truncate">
                          {p.variants[0]?.colorName || ''} · {isEn ? p.materialEn : p.material}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              {matchedProducts.length > 8 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSearchInShop(query.trim());
                  }}
                  className="mt-2.5 w-full py-2.5 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#262626] transition-colors cursor-pointer"
                >
                  {isEn
                    ? `Show all ${matchedProducts.length} products in Shop →`
                    : `Tampilkan semua ${matchedProducts.length} produk di Belanja →`}
                </button>
              )}
            </div>
          )}

          {/* 4. Bahan & Metode Printing */}
          {matchedMaterials.length > 0 && (
            <div className="pt-2.5 border-t border-[#f2f2f2]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? 'Fabrics & Printing Methods' : 'Bahan Kain & Metode Printing'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedMaterials.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white border border-[#e5e5e5] flex items-center justify-center shrink-0">
                      {item.kind === 'fabric' ? (
                        <Layers className="w-3.5 h-3.5 text-[#0d0d0d]" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#f97316]" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="text-xs font-bold text-[#0d0d0d] block truncate">{item.label}</strong>
                      <span className="text-[11px] text-[#737373] block truncate">{item.subtitle}</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#737373] uppercase shrink-0">
                      {item.kind === 'fabric' ? (isEn ? 'Fabric' : 'Bahan') : 'Print'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. Katalog Warna & Swatches */}
          {(matchedColorFamilies.length > 0 || matchedColors.length > 0) && (
            <div className="pt-2.5 border-t border-[#f2f2f2]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? 'Color Catalog' : 'Katalog Warna'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedColorFamilies.map((cf) => (
                  <button
                    key={cf.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onPickColorCatalog();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="flex -space-x-1 shrink-0">
                        {cf.shades.slice(0, 4).map((hex) => (
                          <span
                            key={hex}
                            className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span className="text-xs font-bold text-[#0d0d0d] truncate">
                        {isEn ? cf.labelEn : cf.labelId}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#737373] uppercase shrink-0">
                      <Palette className="w-3 h-3" />
                      {t.modals.badgeColor}
                    </span>
                  </button>
                ))}
                {matchedColors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      onClose();
                      onPickColor(c);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#f8f8f8] border border-transparent hover:border-[#e5e5e5] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full border border-[#d4d4d4] shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-xs font-semibold text-[#0d0d0d] truncate">{c.name}</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#737373] uppercase shrink-0">
                      {t.modals.badgeColor}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 6. FAQ / Tanya Jawab */}
          {matchedFaqs.length > 0 && (
            <div className="pt-2.5 border-t border-[#f2f2f2]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? `FAQ Matches (${matchedFaqs.length})` : `Tanya Jawab / FAQ (${matchedFaqs.length})`}
              </p>
              <div className="space-y-1.5">
                {matchedFaqs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onPickFaqItem(item.id);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] flex items-start gap-2.5 transition-colors cursor-pointer group"
                  >
                    <HelpCircle className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                    <span className="min-w-0 flex-1">
                      <strong className="text-xs font-bold text-[#0d0d0d] block leading-snug">
                        {item.q}
                      </strong>
                      <span className="text-[11px] text-[#737373] block line-clamp-1 mt-0.5">
                        {item.a}
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#a3a3a3] group-hover:text-[#0d0d0d] shrink-0 mt-1" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 7. Kontak & Aksi Cepat */}
          {matchedContacts.length > 0 && (
            <div className="pt-2.5 border-t border-[#f2f2f2]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1 mb-1.5">
                {isEn ? 'Contact & Quick Links' : 'Kontak & Link Langsung'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedContacts.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    onClick={onClose}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-[#fafafa] hover:bg-[#f2f2f2] border border-[#ececec] flex items-center gap-2.5 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white border border-[#e5e5e5] flex items-center justify-center shrink-0">
                      {renderContactIcon(item.icon)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="text-xs font-bold text-[#0d0d0d] block truncate">{item.label}</strong>
                      <span className="text-[11px] text-[#737373] block truncate">{item.subtitle}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#a3a3a3] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface DetailModalProps {
  productId: ProductId | null;
  lang: Lang;
  t: Translations;
  products: ProductItem[];
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  productId,
  lang,
  t,
  products,
  onClose,
}) => {
  if (!productId) return null;
  const p = products.find((x) => x.id === productId);
  if (!p) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl border border-[#d4d4d4] shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[#737373] bg-white/90 hover:bg-[#f2f2f2] hover:text-[#0d0d0d] cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
        {(p.variants[0]?.imageUrl || p.defaultImageUrl) && (
          <div className="w-full aspect-[4/3] rounded-xl bg-[#f2f2f2] overflow-hidden flex items-center justify-center mb-4">
            <img
              src={p.variants[0]?.imageUrl || p.defaultImageUrl}
              alt={p.name}
              className="w-full h-full object-contain mix-blend-multiply p-2"
            />
          </div>
        )}
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#f97316] mb-1">
          {t.catalog.categories[p.categoryKey]} • {p.styleId}
        </p>
        <h3 className="text-xl font-extrabold text-[#0d0d0d] mb-3">{p.name}</h3>
        <div className="space-y-2 text-sm text-[#2e2e2e] border-t border-[#f2f2f2] pt-3">
          <p>
            <strong>{t.modals.detailPortfolio}</strong>{' '}
            {lang === 'en' ? p.portfolioEn : p.portfolio}
          </p>
          <p>
            <strong>{t.modals.detailMaterial}</strong>{' '}
            {lang === 'en' ? p.materialEn : p.material}
          </p>
          <p>
            <strong>{t.modals.detailPrinting}</strong> {p.printing}
          </p>
          <p>
            <strong>{t.modals.detailMinOrder}</strong>{' '}
            {lang === 'en' ? p.minOrderEn : p.minOrder}
          </p>
        </div>
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
            lang === 'en'
              ? `Hi Peek Me Apparel, I would like to consult on ${p.name} (${p.materialEn}).`
              : `Halo Peek Me Apparel, saya ingin konsultasi pemesanan ${p.name} (${p.material}).`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="mt-5 w-full py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer block text-center"
        >
          {t.modals.detailSimulate}
        </a>
      </div>
    </div>
  );
};

interface AssetManagerModalProps {
  open: boolean;
  t: Translations;
  products: ProductItem[];
  onClose: () => void;
  onApplyAsset: (key: string, file: File) => void;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  open,
  t,
  products,
  onClose,
  onApplyAsset,
}) => {
  if (!open) return null;

  const items = [
    { key: BRAND_LOGO_KEY, label: t.modals.assetLogoLabel },
    ...products.map((p) => ({ key: p.file, label: p.name })),
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden border border-[#d4d4d4] shadow-2xl max-h-[85vh] flex flex-col">
        <div className="px-6 py-4 bg-[#f8f8f8] border-b border-[#d4d4d4] flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">
              {t.modals.assetTitle}
            </h3>
            <p className="text-xs text-[#525252]">{t.modals.assetSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#737373] hover:bg-[#e5e5e5] hover:text-[#0d0d0d] cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {items.map((it) => (
            <div
              key={it.key}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] p-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0d0d0d]">{it.label}</p>
                <p className="text-[10px] text-[#737373] font-mono truncate">{it.key}</p>
              </div>
              <label className="shrink-0 inline-block px-3.5 py-1.5 rounded-lg bg-[#0d0d0d] text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer hover:border-[#f97316] border border-[#0d0d0d] text-center">
                {t.modals.assetChooseBtn}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onApplyAsset(it.key, f);
                  }}
                />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface WaConfirmModalProps {
  open: boolean;
  t: Translations;
  thumb: string;
  message: string;
  onClose: () => void;
  onDownloadPng: () => void;
  onCopyImg: () => void;
  onWaSent: () => void;
}

export const WaConfirmModal: React.FC<WaConfirmModalProps> = ({
  open,
  t,
  thumb,
  message,
  onClose,
  onDownloadPng,
  onCopyImg,
  onWaSent,
}) => {
  if (!open) return null;

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white rounded-2xl overflow-hidden border border-[#d4d4d4] shadow-2xl max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[#0d0d0d] text-white flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">{t.modals.waTitle}</h3>
            <p className="text-[11px] text-[#a3a3a3]">{t.modals.waSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#a3a3a3] hover:bg-white/10 hover:text-white cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] p-2 flex justify-center">
            <img
              src={thumb}
              alt="Preview Mockup Final"
              className="max-h-56 w-auto object-contain rounded-lg"
            />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525252] mb-1">
              {t.modals.waSummaryLabel}
            </p>
            <textarea
              rows={6}
              readOnly
              value={message}
              className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] p-3 text-xs font-mono text-[#0d0d0d] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onDownloadPng}
              className="py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] bg-white text-[#0d0d0d] hover:bg-[#f2f2f2] cursor-pointer"
            >
              {t.modals.waStep1}
            </button>
            <button
              type="button"
              onClick={onCopyImg}
              className="py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#d4d4d4] bg-[#f8f8f8] text-[#0d0d0d] hover:border-[#0d0d0d] cursor-pointer"
            >
              {t.modals.waStep2}
            </button>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              window.setTimeout(() => {
                onWaSent();
              }, 120);
            }}
            className="block w-full text-center py-3 rounded-xl bg-[#22c55e] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#16a34a] transition-colors"
          >
            {t.modals.waStep3}
          </a>
        </div>
      </div>
    </div>
  );
};

interface CartDrawerProps {
  open: boolean;
  t: Translations;
  lang: Lang;
  items: CartItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearCartManual: () => void;
  onCheckoutSent: () => void;
  onEmptyCheckoutAttempt: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  t,
  lang,
  items,
  onClose,
  onRemoveItem,
  onClearCartManual,
  onCheckoutSent,
  onEmptyCheckoutAttempt,
}) => {
  if (!open) return null;

  const lines = items
    .map(
      (c, i) =>
        `${i + 1}. ${c.product} (${c.qty} pcs) - ${c.material}, ${c.color}, ${c.finishing}, ${
          lang === 'en' ? 'Design' : 'Desain'
        }: ${c.designName}`
    )
    .join('\n');
  const waMessage =
    lang === 'en'
      ? `Hi Peek Me Apparel, here is my custom order summary:\n${lines}`
      : `Halo Peek Me Apparel, berikut rekap pesanan custom saya:\n${lines}`;
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-l-2xl overflow-hidden h-full shadow-2xl flex flex-col border-l border-[#d4d4d4]">
        <div className="px-6 py-4 bg-[#f8f8f8] border-b border-[#d4d4d4] flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">
              {t.modals.cartTitle}
            </h3>
            <p className="text-[11px] text-[#525252]">{t.modals.cartSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#525252] hover:bg-[#e5e5e5] hover:text-[#0d0d0d] cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <p className="text-sm text-[#737373] text-center py-10">{t.modals.cartEmpty}</p>
          ) : (
            items.map((it) => (
              <div
                key={it.id}
                className="flex gap-3 rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] p-3 relative"
              >
                <img
                  src={it.thumb}
                  alt={it.product}
                  className="w-16 h-20 rounded-lg object-contain bg-white border border-[#d4d4d4] shrink-0"
                />
                <div className="text-xs space-y-0.5 pr-6 min-w-0">
                  <p className="font-bold text-[#0d0d0d]">
                    {it.product} (<span className="tabular-nums">{it.qty}</span> pcs)
                  </p>
                  <p className="text-[#525252]">{it.material}</p>
                  <p className="text-[#525252]">
                    {it.color} • {it.finishing}
                  </p>
                  <p className="text-[#737373] truncate">
                    {t.modals.cartDesignLabel} {it.designName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(it.id)}
                  aria-label="Remove item"
                  className="absolute top-2 right-2 text-[#737373] hover:text-[#0d0d0d] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-[#d4d4d4] bg-[#f8f8f8] space-y-2">
          {items.length === 0 ? (
            <button
              type="button"
              onClick={onEmptyCheckoutAttempt}
              className="w-full py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] cursor-pointer"
            >
              {t.modals.cartCheckout}
            </button>
          ) : (
            <>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  window.setTimeout(() => {
                    onCheckoutSent();
                  }, 150);
                }}
                className="block w-full text-center py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors"
              >
                {t.modals.cartCheckout}
              </a>
              <button
                type="button"
                onClick={onClearCartManual}
                className="w-full py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider text-[#525252] hover:text-[#ea580c] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.modals.cartClearBtn}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface FloatingWhatsAppProps {
  t: Translations;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ t }) => {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.footer.waGreeting)}`;

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.chatAdmin}
      className="fixed bottom-5 right-5 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#22c55e] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
    >
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.62a11.94 11.94 0 005.86 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.43zm-8.46 18.39h-.01a9.9 9.9 0 01-5.05-1.38l-.36-.22-3.68.96.98-3.59-.24-.37a9.92 9.92 0 01-1.52-5.3c0-5.48 4.46-9.94 9.94-9.94 2.66 0 5.15 1.03 7.03 2.91a9.88 9.88 0 012.91 7.03c0 5.48-4.46 9.9-9.99 9.9zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
      </svg>
    </a>
  );
};

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#0d0d0d] text-white text-xs font-semibold px-5 py-3 shadow-xl border-l-[3px] border-l-[#f97316] whitespace-nowrap max-w-[92vw] truncate"
    >
      {message}
    </div>
  );
};
