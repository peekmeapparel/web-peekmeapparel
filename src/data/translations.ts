import { CatalogFilterKey, ColorTone, FabricType, Lang } from './appData';

export interface Translations {
  nav: {
    home: string;
    about: string;
    shop: string;
    guide: string;
    faq: string;
    contact: string;
    searchAria: string;
    cartAria: string;
    menuAria: string;
  };
  heroSlides: Array<{
    kicker: string;
    title: string;
    subtitle: string;
    ctaText: string;
    badge: string;
  }>;
  heroSecondaryCta: string;
  heroPrevAria: string;
  heroNextAria: string;
  highlights: string[];
  catalog: {
    kicker: string;
    title: string;
    managePhotos: string;
    detailBtn: string;
    simulateBtn: string;
    categories: Record<CatalogFilterKey, string>;
  };
  studio: {
    kicker: string;
    title: string;
    subtitle: string;
    modeTextured: string;
    modePhoto: string;
    bgLabel: string;
    bgLight: string;
    bgStudio: string;
    bgDark: string;
    dragTip: string;
    photoFallbackPrefix: string;
    photoFallbackMiddle: string;
    photoFallbackSuffix: string;
    downloadPng: string;
    copyImage: string;
    shareMobile: string;
    panel1Title: string;
    selectProduct: string;
    selectFabric: string;
    cottonWeight: string;
    capVisorLabel: string;
    toteStrapLabel: string;
    matchBase: string;
    fabricColorLabel: string;
    panel2Title: string;
    dropTitle: string;
    dropSub: string;
    removeFile: string;
    printArea: string;
    quickText: string;
    quickTextColorTitle: string;
    scale: string;
    posX: string;
    posY: string;
    rotation: string;
    opacity: string;
    resetPos: string;
    blendFabric: string;
    removeWhite: string;
    showGuide: string;
    panel3Title: string;
    orderName: string;
    orderNamePlaceholder: string;
    orderQty: string;
    orderFinishing: string;
    orderNotes: string;
    orderNotesPlaceholder: string;
    qtyStandardNotice: (qty: number) => string;
    qtySampleNotice: (qty: number) => string;
    addToCart: string;
    sendWa: string;
    printAreas: Record<string, string>;
  };
  guide: {
    kicker: string;
    title: string;
    subtitle: string;
    macroLabelPrefix: string;
    macroTag: string;
    thicknessLabel: string;
    coolLabel: string;
    recLabel: string;
    fabrics: Record<
      FabricType,
      {
        tabLabel: string;
        title: string;
        desc: string;
        rec: string;
      }
    >;
    matrixTitle: string;
    colProduct: string;
    colMaterial: string;
    colPrinting: string;
    colMinOrder: string;
    colorTitle: string;
    tones: Record<'Semua' | ColorTone, string>;
    tryInStudio: string;
    openFullGuide: string;
  };
  about: {
    kicker: string;
    title: string;
    bodyBefore: string;
    bodyAfter: string;
    readMoreBtn: string;
    stats: Array<{ value: string; label: string }>;
  };
  faq: {
    kicker: string;
    title: string;
    openAllBtn: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    desc: string;
    quickLinks: string;
    linkCatalog: string;
    linkGuide: string;
    linkColor: string;
    linkStudio: string;
    contactTitle: string;
    hours: string;
    chatAdmin: string;
    copyright: string;
    tagline: string;
    waGreeting: string;
  };
  modals: {
    searchPlaceholder: string;
    searchEmptyPrompt: string;
    searchNoResult: string;
    badgeProduct: string;
    badgeColor: string;
    detailPortfolio: string;
    detailMaterial: string;
    detailPrinting: string;
    detailMinOrder: string;
    detailFile: string;
    detailSimulate: string;
    assetTitle: string;
    assetSub: string;
    assetLogoLabel: string;
    assetChooseBtn: string;
    waTitle: string;
    waSub: string;
    waSummaryLabel: string;
    waStep1: string;
    waStep2: string;
    waStep3: string;
    cartTitle: string;
    cartSub: string;
    cartEmpty: string;
    cartDesignLabel: string;
    cartCheckout: string;
    cartClearBtn: string;
  };
  toasts: {
    pngDownloaded: string;
    imgCopied: string;
    copyFallback: string;
    shareUnsupported: string;
    shareCancelled: string;
    maxFileSize: string;
    designUploaded: string;
    colorActive: (name: string) => string;
    assetUpdated: string;
    addedToCart: string;
    cartEmpty: string;
    cartClearedAfterWa: string;
    cartClearedManual: string;
    waOpened: string;
    variantAdded: (count: number, productName: string) => string;
    productCreated: (name: string) => string;
    productDeleted: string;
  };
  megaMenu: {
    colFabrics: string;
    colTops: string;
    colOuterwear: string;
    colAccessories: string;
    colPrinting: string;
    viewAll: string;
    tshirtItem: string;
    poloItem: string;
    jerseyItem: string;
    outerAllItem: string;
    hoodieRdItem: string;
    hoodieWhiteItem: string;
    crewneckItem: string;
    capItem: string;
    apronItem: string;
    totebagItem: string;
    pouchItem: string;
    aksesorisItem: string;
    solidPattern: string;
    heatherPattern: string;
    twoTonePattern: string;
  };
  shopPage: {
    breadcrumbHome: string;
    breadcrumbShop: string;
    allProductsTitle: string;
    hideFilter: string;
    showFilter: string;
    sortBy: string;
    sortRecommended: string;
    sortStyleAsc: string;
    sortStyleDesc: string;
    sortNameAsc: string;
    sortNameDesc: string;
    sortPopular: string;
    clearFilters: (count: number) => string;
    filterSize: string;
    filterFit: string;
    filterFabric: string;
    filterColorFamily: string;
    filterColorPattern: string;
    filterPrinting: string;
    manageImagesBtn: string;
    noProductsFound: string;
    noProductsHint: string;
    backToHome: string;
    colorsCount: (n: number) => string;
    managerTitle: string;
    managerSub: string;
    tabBatchUpload: string;
    tabAddProduct: string;
    selectTargetProduct: string;
    uploadMultipleTitle: string;
    uploadMultipleSub: string;
    colorNamePlaceholder: string;
    saveVariantsBtn: string;
    existingVariants: string;
    newProdStyleId: string;
    newProdName: string;
    newProdCategory: string;
    newProdFabric: string;
    newProdFit: string;
    newProdPattern: string;
    newProdSizes: string;
    newProdImages: string;
    createProductBtn: string;
    customProductsList: string;
    deleteBtn: string;
  };
  contactPage: {
    breadcrumbHome: string;
    breadcrumbContact: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    csLabel: string;
    hoursLabel: string;
    hoursItems: string[];
    instagramLabel: string;
    helperGreetingPrefix: string;
    helperBrand: string;
    helperQuestion: string;
    helperBtnFaq: string;
    helperBtnFeedback: string;
    helperBtnStudio: string;
    cityLabel: string;
    storeName: string;
    openInMaps: string;
    directionsBtn: string;
    formTitle: string;
    formSub: string;
    formName: string;
    formNamePlaceholder: string;
    formTopic: string;
    formTopics: string[];
    formMessage: string;
    formMessagePlaceholder: string;
    formSendWa: string;
    formSendEmail: string;
    backToHome: string;
    waFaqText: string;
    waFeedbackText: string;
  };
  aboutPage: {
    breadcrumbHome: string;
    breadcrumbAbout: string;
    heroTitle: string;
    heroSubtitle: string;
    introLead: string;
    introDetail: string;
    facilityKicker: string;
    facilityTitle: string;
    facilitySub: string;
    sablonTitle: string;
    sablonTag: string;
    sablonDesc: string;
    dtfTitle: string;
    dtfTag: string;
    dtfDesc: string;
    thicknessKicker: string;
    thicknessItems: Array<{ code: string; label: string; desc: string }>;
    storyTitle: string;
    storyParagraphs: string[];
    labelCardTitle: string;
    labelCardQuote: string;
    labelCardMeta: string;
    labelCardBtn: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionItems: string[];
    ctaCatalog: string;
    ctaStudio: string;
    ctaContact: string;
    backToHome: string;
  };
  guidePage: {
    breadcrumbHome: string;
    breadcrumbGuide: string;
    heroTitle: string;
    heroSubtitle: string;
    jumpFabrics: string;
    jumpThickness: string;
    jumpFinder: string;
    jumpPrinting: string;
    jumpColors: string;
    compareKicker: string;
    compareTitle: string;
    compareSub: string;
    realPhotoTab: string;
    weaveSimTab: string;
    softnessLabel: string;
    prosLabel: string;
    notesLabel: string;
    bestPrintLabel: string;
    compositionLabel: string;
    drapeLabel: string;
    shrinkLabel: string;
    fabricDetails: Record<
      FabricType,
      {
        tagline: string;
        composition: string;
        drape: string;
        shrink: string;
        softness: number;
        pros: string[];
        note: string;
        bestPrint: string;
        tags: string[];
      }
    >;
    thicknessKicker: string;
    thicknessTitle: string;
    thicknessSub: string;
    thicknessRows: Array<{
      code: '20s' | '24s' | '30s';
      gsm: string;
      badge: string;
      thicknessPct: number;
      coolPct: number;
      bestFor: string;
      feel: string;
    }>;
    finderKicker: string;
    finderTitle: string;
    finderSub: string;
    finderStep1: string;
    finderStep2: string;
    priorities: Array<{ id: 'cool' | 'thick' | 'neat'; label: string; sub: string }>;
    resultLabel: string;
    resultFabricLabel: string;
    resultPrintLabel: string;
    resultReasonLabel: string;
    resultCtaStudio: string;
    resultCtaShop: string;
    printKicker: string;
    printTitle: string;
    printSub: string;
    printSpecs: {
      bestQty: string;
      colorDetail: string;
      feel: string;
      idealFor: string;
    };
    sablonInfo: {
      bestQty: string;
      colorDetail: string;
      feel: string;
      idealFor: string;
    };
    dtfInfo: {
      bestQty: string;
      colorDetail: string;
      feel: string;
      idealFor: string;
    };
    extraPrintMethods: Array<{
      id: 'sublim' | 'rubber' | 'plastisol' | 'discharge';
      title: string;
      tag: string;
      bestQty: string;
      colorDetail: string;
      feel: string;
      idealFor: string;
    }>;
    careKicker: string;
    careTitle: string;
    careTips: Array<{ title: string; desc: string }>;
    ctaTitle: string;
    ctaSub: string;
    ctaWa: string;
    backToHome: string;
  };
  faqPage: {
    breadcrumbHome: string;
    breadcrumbFaq: string;
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    allCategoryLabel: string;
    expandAll: string;
    collapseAll: string;
    resultCount: (shown: number, total: number) => string;
    emptyTitle: string;
    emptySub: string;
    tipLabel: string;
    highlights: Array<{ value: string; label: string }>;
    categories: Array<{ id: 'order' | 'fabric' | 'printing' | 'production' | 'warranty'; label: string }>;
    items: Array<{
      id: string;
      category: 'order' | 'fabric' | 'printing' | 'production' | 'warranty';
      q: string;
      a: string;
      tip?: string;
    }>;
    ctaKicker: string;
    ctaTitle: string;
    ctaSub: string;
    ctaWa: string;
    ctaGuide: string;
    ctaStudio: string;
    backToHome: string;
    waConsultText: string;
  };
}

export const translations: Record<Lang, Translations> = {
  id: {
    nav: {
      home: 'HOME',
      about: 'TENTANG KAMI',
      shop: 'BELANJA',
      guide: 'PANDUAN',
      faq: 'FAQ',
      contact: 'KONTAK KAMI',
      searchAria: 'Cari produk, bahan, atau warna',
      cartAria: 'Buka keranjang pesanan',
      menuAria: 'Buka menu navigasi',
    },
    heroSlides: [
      {
        kicker: 'EDUKASI KAIN & CUSTOM APPAREL',
        title: 'Custom Apparel Berbasis Edukasi Kain — Dari Roll Hingga Siap Pakai',
        subtitle:
          'Pahami karakter Cotton Combed, CVC, & Cotton Fleece serta hasil DTF Printing & Printing Sablon sebelum memproduksi merchandise brand kamu.',
        ctaText: 'Lihat Katalog',
        badge: 'COTTON COMBED • CVC • COTTON FLEECE',
      },
      {
        kicker: 'KOLEKSI LENGKAP',
        title: 'Koleksi Lengkap untuk Brand, Komunitas & Korporasi',
        subtitle:
          'Dari T-Shirt, Polo Shirt, Hoodie & Crewneck Fleece, Jersey Sublim, Caps, Apron, Tote Bag, Pouch & Duffel Bag hingga Bandana dengan standar konveksi rapi.',
        ctaText: 'Lihat 32 Produk Custom',
        badge: 'DTF • SABLON • SUBLIM • PLASTISOL',
      },
      {
        kicker: 'KATALOG WARNA KAIN ASLI',
        title: 'Jelajahi 100 Pilihan Warna Kain Peek Me Apparel',
        subtitle:
          'Cek kartu warna asli Cotton Combed, Cotton Fleece, CVC, dan Lacoste Pique sebelum konsultasi pemesanan via WhatsApp.',
        ctaText: 'Lihat Katalog Warna',
        badge: 'COMBED • FLEECE • CVC • PIQUE',
      },
    ],
    heroSecondaryCta: 'Lihat 32 Produk Custom',
    heroPrevAria: 'Slide sebelumnya',
    heroNextAria: 'Slide berikutnya',
    highlights: [
      'Minimal Order 36 pcs (3 lusin)',
      '100+ Pilihan Warna Kain Asli',
      'Cotton Combed • CVC • Cotton Fleece',
      'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge',
    ],
    catalog: {
      kicker: 'ETALASE & PORTOFOLIO',
      title: 'Katalog Produk Custom',
      managePhotos: 'Kelola Foto Lokal (Preview)',
      detailBtn: 'Detail Bahan',
      simulateBtn: 'Tanya via WA',
      categories: {
        all: 'Semua',
        tshirt: 'T-Shirt',
        polo: 'Polo Shirt',
        jaket_hoodie: 'Jaket & Hoodie',
        jersey: 'Jersey',
        cap: 'Caps & Hat',
        apron: 'Apron',
        totebag: 'Tote Bag',
        pouch: 'Pouch & Tas',
        aksesoris: 'Aksesoris',
      },
    },
    studio: {
      kicker: 'KATALOG PRODUK CUSTOM',
      title: 'Pilih Produk, Kain & Metode Cetak',
      subtitle:
        'Pilihan kain Cotton Combed, CVC, dan Cotton Fleece dengan 6 opsi cetak siap konsultasi via WhatsApp.',
      modeTextured: 'Mockup Kain Bertekstur',
      modePhoto: 'Foto Produk Referensi',
      bgLabel: 'Latar:',
      bgLight: 'Terang',
      bgStudio: 'Abu',
      bgDark: 'Gelap',
      dragTip: 'Tip: Seret (drag) desain/teks langsung di atas mockup',
      photoFallbackPrefix: 'Belum ada foto lokal untuk',
      photoFallbackMiddle: 'Unggah melalui tombol',
      photoFallbackSuffix: 'di katalog, atau gunakan mode Mockup Kain Bertekstur.',
      downloadPng: 'Download PNG',
      copyImage: 'Salin Gambar',
      shareMobile: 'Share File ke WA',
      panel1Title: '1. Produk, Bahan & Warna',
      selectProduct: 'Pilih Produk',
      selectFabric: 'Jenis Kain',
      cottonWeight: 'Ketebalan Cotton Combed',
      capVisorLabel: 'Warna Visor (Two-Tone Topi)',
      toteStrapLabel: 'Warna Tali Webbing Tote Bag',
      matchBase: 'Sama dengan Warna Utama',
      fabricColorLabel: 'Warna Kain:',
      panel2Title: '2. Upload Desain & Penempatan',
      dropTitle: 'Klik atau Seret File Desain ke Sini',
      dropSub: 'PNG transparan, JPG, WEBP, SVG (Maks. 10 MB)',
      removeFile: 'Hapus',
      printArea: 'Area Cetak',
      quickText: 'Teks Cepat (Opsional)',
      quickTextColorTitle: 'Warna teks',
      scale: 'Ukuran',
      posX: 'Posisi X',
      posY: 'Posisi Y',
      rotation: 'Rotasi',
      opacity: 'Opasitas',
      resetPos: 'Reset Posisi',
      blendFabric: 'Efek Sablon Menyatu Kain',
      removeWhite: 'Hapus Latar Putih (Multiply)',
      showGuide: 'Garis Area Cetak',
      panel3Title: '3. Spesifikasi Order & WhatsApp',
      orderName: 'Nama Pemesan / Brand',
      orderNamePlaceholder: 'Contoh: Raka / Komunitas Bandung',
      orderQty: 'Jumlah Order (pcs)',
      orderFinishing: 'Metode Cetak',
      orderNotes: 'Catatan Ukuran / Deadline',
      orderNotesPlaceholder: 'S:2 M:5 L:5, butuh 10 hari',
      qtyStandardNotice: (qty) => `${qty} pcs termasuk Produksi Custom Standar (min. 36 pcs / 3 lusin).`,
      qtySampleNotice: (qty) =>
        `${qty} pcs: Minimal order 36 pcs (3 lusin) untuk semua jenis pemesanan.`,
      addToCart: 'Tambah ke Keranjang',
      sendWa: 'Kirim Pesanan ke WhatsApp →',
      printAreas: {
        'Dada Kiri Logo': 'Dada Kiri Logo',
        'Dada Tengah': 'Dada Tengah',
        'Punggung Belakang': 'Punggung Belakang',
        Lengan: 'Lengan',
        'Panel Depan': 'Panel Depan',
      },
    },
    guide: {
      kicker: 'PUSAT EDUKASI KAIN',
      title: 'Perbandingan Kain Utama: Cotton Combed, CVC & Cotton Fleece',
      subtitle:
        'Pilih tab jenis kain untuk melihat tekstur makro anyaman, kisaran gramasi GSM, dan rekomendasi penggunaan.',
      macroLabelPrefix: 'ANYAMAN MAKRO:',
      macroTag: 'DTF & Sablon Ready',
      thicknessLabel: 'Tingkat Ketebalan',
      coolLabel: 'Tingkat Kesejukan',
      recLabel: 'Rekomendasi Penggunaan:',
      fabrics: {
        cotton_combed: {
          tabLabel: 'Cotton Combed',
          title: 'Cotton Combed — Halus, Adem & Serbaguna',
          desc: '100% serat kapas alami yang disisir halus (tersedia 20s, 24s, & 30s). Sangat nyaman di kulit, menyerap keringat dengan baik, dan memberikan hasil tajam untuk DTF Printing maupun Printing Sablon.',
          rec: 'Kaos harian, streetwear, merchandise brand lokal, event komunitas, dan kaos promosi.',
        },
        cvc: {
          tabLabel: 'CVC',
          title: 'CVC (Chief Value Cotton) — Stabil & Rapi',
          desc: 'Perpaduan dominan katun dengan polyester. Kain terasa adem namun lebih tahan susut, tidak mudah kusut, dan awet untuk pemakaian berulang di dalam maupun luar ruangan.',
          rec: 'Polo shirt corporate, seragam kerja, jaket ringan, topi, apron, dan tote bag.',
        },
        cotton_fleece: {
          tabLabel: 'Cotton Fleece',
          title: 'Cotton Fleece — Tebal, Hangat & Kokoh',
          desc: 'Kain bergramasi tebal dengan bagian dalam berbulu halus (brushed). Memberikan struktur jatuh yang mantap dan sangat cocok dipadukan dengan DTF Printing maupun Printing Sablon.',
          rec: 'Hoodie custom, sweater komunitas, crewneck, dan jaket casual.',
        },
      },
      matrixTitle: 'Matriks Rekomendasi Bahan per Produk',
      colProduct: 'Produk',
      colMaterial: 'Rekomendasi Bahan',
      colPrinting: 'Opsi Printing',
      colMinOrder: 'Min. Order',
      colorTitle: 'Katalog Warna Kain (100 Warna)',
      tones: {
        Semua: 'Semua',
        Netral: 'Netral',
        Muted: 'Muted',
        Bold: 'Bold',
      },
      tryInStudio: 'Tanya Warna via WhatsApp →',
      openFullGuide: 'Buka Panduan Lengkap & Rekomendasi →',
    },
    about: {
      kicker: 'TENTANG KAMI',
      title: 'Partner Produksi End-to-End yang Mengedukasi Customer.',
      bodyBefore: 'Peek Me Apparel (',
      bodyAfter:
        ') hadir tidak sekadar sebagai tempat bikin merchandise, tetapi sebagai informan terpercaya. Mulai dari edukasi kain Cotton Combed (20s, 24s, 30s), CVC, dan Cotton Fleece, katalog 100 warna kain asli, hingga konsultasi desain langsung dengan 6 opsi cetak (DTF, Sablon, Sublim, Rubber, Plastisol & Discharge).',
      readMoreBtn: 'Selengkapnya & Visi Misi →',
      stats: [
        { value: '9', label: 'Kategori Produk Custom' },
        { value: '20s/24s/30s', label: 'Pilihan Ketebalan Combed' },
        { value: '36 Pcs', label: 'Minimal Order (3 Lusin)' },
        { value: '6 Opsi', label: 'Metode Printing' },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Pertanyaan yang Sering Diajukan',
      openAllBtn: 'Lihat Semua FAQ & Tanya Jawab Lengkap →',
      items: [
        {
          q: 'Berapa minimum order di Peek Me Apparel?',
          a: 'Minimal order di Peek Me Apparel adalah 36 pcs (3 lusin) untuk semua kebutuhan pemesanan.',
        },
        {
          q: 'Apa saja pilihan kain yang tersedia di Peek Me Apparel?',
          a: 'Kami menggunakan 3 jenis kain utama pilihan: Cotton Combed (halus, adem, tersedia 20s/24s/30s), CVC (campuran katun-polyester yang rapi dan tahan susut), dan Cotton Fleece (tebal & hangat untuk hoodie/jaket).',
        },
        {
          q: 'Metode cetak apa yang digunakan?',
          a: 'Kami menyediakan 6 opsi metode cetak: DTF Printing, Printing Sablon, Sublim, Print Rubber, Print Plastisol, dan Print Discharge — bisa disesuaikan dengan jenis kain, jumlah order, serta efek hasil cetak yang kamu inginkan.',
        },
        {
          q: 'Format file desain apa yang terbaik untuk produksi?',
          a: 'Gunakan PNG latar belakang transparan, SVG, atau PDF beresolusi tinggi (minimal 300 DPI) agar hasil DTF Printing maupun Printing Sablon tajam dan presisi.',
        },
        {
          q: 'Bagaimana cara mengirim file desain ke WhatsApp?',
          a: 'Pilih produk dan warna yang kamu inginkan dari katalog Belanja atau Katalog Warna, lalu klik tombol konsultasi WhatsApp dan lampirkan file desainmu langsung di dalam chat.',
        },
      ],
    },
    footer: {
      desc: 'Custom apparel, merchandise, dan pusat edukasi kain satu pintu. Konsultasikan bahan Cotton Combed, CVC, Cotton Fleece & desainmu bersama @peekmeapparel.',
      quickLinks: 'Navigasi Cepat',
      linkCatalog: 'Katalog Produk',
      linkGuide: 'Panduan Kain',
      linkColor: 'Color Catalog',
      linkStudio: 'Katalog Warna',
      contactTitle: 'Kontak Kami',
      hours: 'Jam Operasional: Buka 24 Jam (Senin – Minggu)',
      chatAdmin: 'Chat WhatsApp Admin',
      copyright: '© 2026 Peek Me Apparel. All rights reserved.',
      tagline: 'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge • Bandung',
      waGreeting: 'Halo Peek Me Apparel, saya mau konsultasi custom apparel.',
    },
    modals: {
      searchPlaceholder: 'Cari produk, bahan (Cotton Combed, CVC, Fleece), atau warna...',
      searchEmptyPrompt: 'Ketik produk, kain, atau nama warna...',
      searchNoResult: 'Tidak ada hasil ditemukan.',
      badgeProduct: 'Produk',
      badgeColor: 'Warna',
      detailPortfolio: 'Portofolio:',
      detailMaterial: 'Rekomendasi Bahan:',
      detailPrinting: 'Metode Cetak:',
      detailMinOrder: 'Minimum Order:',
      detailFile: 'Referensi foto:',
      detailSimulate: 'Konsultasi via WhatsApp →',
      assetTitle: 'Kelola Foto Lokal (Preview)',
      assetSub:
        'Upload foto pengganti untuk logo & seluruh produk katalog secara instan di browser kamu.',
      assetLogoLabel: 'Logo Peek Me Apparel',
      assetChooseBtn: 'Pilih Foto',
      waTitle: 'Konfirmasi Kirim ke WhatsApp',
      waSub:
        'Tautan wa.me hanya mengisi teks otomatis; lampirkan file mockup PNG saat chat terbuka.',
      waSummaryLabel: 'Ringkasan Pesan WhatsApp',
      waStep1: '1. Unduh Mockup PNG',
      waStep2: '2. Salin Gambar / Share',
      waStep3: '3. Buka Chat WhatsApp →',
      cartTitle: 'Keranjang Pesanan',
      cartSub: 'Rekap gabungan untuk dikirim ke WhatsApp (otomatis kosong setelah dikirim)',
      cartEmpty: 'Keranjang kosong. Pilih produk dari menu Belanja atau konsultasi via WhatsApp.',
      cartDesignLabel: 'Desain:',
      cartCheckout: 'Kirim Rekap ke WhatsApp →',
      cartClearBtn: 'Kosongkan Keranjang',
    },
    toasts: {
      pngDownloaded: 'Mockup PNG resolusi tinggi berhasil diunduh!',
      imgCopied: 'Gambar disalin! Tinggal Ctrl+V di WhatsApp Web.',
      copyFallback: 'Browser membatasi salin gambar. Silakan klik Download PNG.',
      shareUnsupported: 'Fitur share file tidak didukung di browser ini. Gunakan Download PNG.',
      shareCancelled: 'Berbagi file dibatalkan.',
      maxFileSize: 'Ukuran file maksimal 10 MB.',
      designUploaded: 'Desain berhasil diunggah!',
      colorActive: (name) => `Warna ${name} dipilih.`,
      assetUpdated: 'Foto lokal berhasil diperbarui di halaman!',
      addedToCart: 'Mockup ditambahkan ke Keranjang Pesanan!',
      cartEmpty: 'Keranjang masih kosong.',
      cartClearedAfterWa: 'Pesanan dikirim ke WhatsApp & keranjang otomatis dikosongkan.',
      cartClearedManual: 'Keranjang berhasil dikosongkan.',
      waOpened: 'Membuka chat WhatsApp admin Peek Me Apparel.',
      variantAdded: (count, name) => `${count} gambar varian berhasil ditambahkan ke ${name}!`,
      productCreated: (name) => `Produk "${name}" berhasil ditambahkan ke katalog!`,
      productDeleted: 'Produk berhasil dihapus dari katalog.',
    },
    megaMenu: {
      colFabrics: 'Koleksi Kain',
      colTops: 'Atasan',
      colOuterwear: 'Jaket & Hoodie',
      colAccessories: 'Tas & Aksesoris',
      colPrinting: 'Metode Cetak & Pola',
      viewAll: 'Lihat Semua Produk',
      tshirtItem: 'T-Shirt',
      poloItem: 'Polo Shirt',
      jerseyItem: 'Jersey Sublim',
      outerAllItem: 'Semua Hoodie & Crewneck',
      hoodieRdItem: 'Hoodie Fleece RD (Maroon)',
      hoodieWhiteItem: 'Hoodie Fleece Polos (Putih)',
      crewneckItem: 'Crewneck Tie-Dye Go Sweat',
      capItem: 'Caps & Hat (Topi)',
      apronItem: 'Apron',
      totebagItem: 'Tote Bag',
      pouchItem: 'Pouch & Duffel Bag',
      aksesorisItem: 'Aksesoris (Bandana)',
      solidPattern: 'Warna Solid',
      heatherPattern: 'Tie-Dye',
      twoTonePattern: 'Two-Tone',
    },
    shopPage: {
      breadcrumbHome: 'Home',
      breadcrumbShop: 'Belanja',
      allProductsTitle: 'Semua Produk Custom',
      hideFilter: 'Sembunyikan Filter',
      showFilter: 'Tampilkan Filter',
      sortBy: 'Urutkan:',
      sortRecommended: 'Rekomendasi',
      sortStyleAsc: 'Kode (A – Z)',
      sortStyleDesc: 'Kode (Z – A)',
      sortNameAsc: 'Nama (A – Z)',
      sortNameDesc: 'Nama (Z – A)',
      sortPopular: 'Paling Populer',
      clearFilters: (count) => `Hapus Filter (${count})`,
      filterSize: 'Ukuran',
      filterFit: 'Model / Fit',
      filterFabric: 'Jenis Kain',
      filterColorFamily: 'Kelompok Warna',
      filterColorPattern: 'Pola Warna',
      filterPrinting: 'Metode Cetak',
      manageImagesBtn: 'Kelola / Tambah Gambar Produk',
      noProductsFound: 'Tidak ada produk yang cocok dengan filter ini.',
      noProductsHint: 'Coba kurangi filter ukuran, warna, atau jenis kain.',
      backToHome: '← Kembali ke Beranda',
      colorsCount: (n) => `${n} varian warna`,
      managerTitle: 'Kelola Produk & Upload Banyak Gambar',
      managerSub: 'Tambahkan banyak foto varian warna ke produk atau buat produk baru secara dinamis.',
      tabBatchUpload: 'Upload Banyak Gambar',
      tabAddProduct: 'Tambah Produk Baru',
      selectTargetProduct: 'Pilih Produk Tujuan',
      uploadMultipleTitle: 'Pilih atau Seret Banyak Gambar Sekaligus',
      uploadMultipleSub: 'Mendukung upload banyak file (PNG, JPG, WEBP) sekaligus.',
      colorNamePlaceholder: 'Nama warna (contoh: Navy)',
      saveVariantsBtn: 'Simpan ke Galeri Produk',
      existingVariants: 'Varian Gambar & Warna Saat Ini',
      newProdStyleId: 'Kode Produk (Style ID)',
      newProdName: 'Nama Produk',
      newProdCategory: 'Kategori',
      newProdFabric: 'Kain Utama',
      newProdFit: 'Model / Fit',
      newProdPattern: 'Pola Warna',
      newProdSizes: 'Pilihan Ukuran',
      newProdImages: 'Upload Foto Produk (bisa banyak)',
      createProductBtn: 'Tambahkan ke Katalog',
      customProductsList: 'Produk Tambahan Kamu',
      deleteBtn: 'Hapus',
    },
    contactPage: {
      breadcrumbHome: 'Home',
      breadcrumbContact: 'Kontak Kami',
      title: 'Kontak Kami',
      subtitle:
        'Jika Anda membutuhkan informasi lebih lanjut mengenai produk, bahan kain, atau pesanan custom kami, jangan ragu untuk menghubungi tim Peek Me Apparel.',
      emailLabel: 'Email:',
      csLabel: 'Customer Service:',
      hoursLabel: 'Jam Operasional:',
      hoursItems: ['Senin – Minggu: Buka 24 Jam', 'Respon cepat melalui WhatsApp & Email'],
      instagramLabel: 'Instagram:',
      helperGreetingPrefix: 'Halo! Tim',
      helperBrand: 'Peek Me Apparel',
      helperQuestion: 'siap membantu kebutuhan custom kamu. Pilih topik di bawah:',
      helperBtnFaq: 'Pertanyaan Seputar Peek Me Apparel',
      helperBtnFeedback: 'Kritik & Saran Produk atau Layanan',
      helperBtnStudio: 'Lihat Katalog Warna',
      cityLabel: 'BANDUNG',
      storeName: 'Peek Me Apparel Store & Workshop',
      openInMaps: 'Buka di Maps',
      directionsBtn: 'Petunjuk ke Lokasi',
      formTitle: 'Kirim Pesan Langsung',
      formSub: 'Tulis kebutuhanmu, lalu kirim langsung melalui WhatsApp atau Email resmi kami.',
      formName: 'Nama / Brand',
      formNamePlaceholder: 'Contoh: Raka / Komunitas Bandung',
      formTopic: 'Topik',
      formTopics: ['Konsultasi Bahan & Produk', 'Order Custom (Min. 36 pcs / 3 Lusin)', 'Order Corporate & Perusahaan', 'Kritik & Saran'],
      formMessage: 'Pesan',
      formMessagePlaceholder: 'Tuliskan detail pertanyaan, jenis produk, estimasi jumlah, atau saran...',
      formSendWa: 'Kirim via WhatsApp →',
      formSendEmail: 'Kirim via Email',
      backToHome: '← Kembali ke Beranda',
      waFaqText: 'Halo Peek Me Apparel, saya ingin bertanya seputar produk custom & bahan kain.',
      waFeedbackText: 'Halo Peek Me Apparel, saya ingin menyampaikan kritik & saran terkait produk atau layanan.',
    },
    aboutPage: {
      breadcrumbHome: 'Home',
      breadcrumbAbout: 'Tentang Kami',
      heroTitle: 'Tentang Kami',
      heroSubtitle:
        'Lebih dari sekadar tempat membuat merchandise — kami mengedukasi pilihan kain, ketebalan, warna, dan cetak sebelum kamu berproduksi.',
      introLead:
        'Peek Me Apparel adalah brand dan workshop custom apparel asal Bandung yang melayani pembuatan T-Shirt, Polo Shirt, Jaket & Hoodie, Caps & Hat, Apron, hingga Tote Bag berbahan kain dengan standar kualitas rapi dan transparan.',
      introDetail:
        'Kami tidak hanya hadir sebagai wadah produksi merchandise, tetapi juga sebagai informan terpercaya bagi setiap customer. Di sini kamu bisa melihat langsung jenis kain yang kami sediakan (Cotton Combed 20s / 24s / 30s, CVC, dan Cotton Fleece), membaca rekomendasi bahan terbaik untuk tiap produk, mengeksplorasi color catalog interaktif, hingga mencoba custom desain sendiri secara langsung sebelum masuk tahap produksi.',
      facilityKicker: 'Peek Me Apparel',
      facilityTitle: 'Fasilitas & Metode Produksi',
      facilitySub:
        'Kami menyediakan 6 teknik cetak pilihan — DTF Printing, Printing Sablon, Sublim, Print Rubber, Print Plastisol, dan Print Discharge — untuk berbagai karakter kain dan desain.',
      sablonTitle: 'Printing Sablon',
      sablonTag: 'Classic & Tahan Lama',
      sablonDesc:
        'Teknik cetak sablon presisi menggunakan rakel dan tinta pilihan untuk menghasilkan warna solid, daya tahan tinggi, dan hasil optimal pada produksi komunitas maupun brand dalam jumlah banyak.',
      dtfTitle: 'DTF Printing',
      dtfTag: 'Detail Tajam & Full Color',
      dtfDesc:
        'Direct-to-Film modern yang mampu mencetak grafis penuh warna, gradasi halus, dan detail kecil secara tajam di atas Cotton Combed, CVC, maupun Cotton Fleece — ideal untuk kebutuhan corporate hingga order skala besar.',
      thicknessKicker: 'Edukasi Ketebalan Kain (Cotton Combed)',
      thicknessItems: [
        {
          code: '20s',
          label: 'Tebal & Kokoh',
          desc: 'Serat padat, struktur jatuh mantap, favorit untuk kaos oversize & streetwear.',
        },
        {
          code: '24s',
          label: 'Medium Seimbang',
          desc: 'Kombinasi paling ideal antara ketebalan dan kenyamanan untuk pemakaian harian.',
        },
        {
          code: '30s',
          label: 'Ringan & Adem',
          desc: 'Halus, ringan, sangat menyerap keringat — cocok untuk iklim tropis dan event.',
        },
      ],
      storyTitle: 'Cerita Dibalik Merek',
      storyParagraphs: [
        'Nama "Peek Me" terinspirasi dari makna "mengintip lebih dekat". Sepasang mata yang berada di dalam huruf "ee" pada logo kami melambangkan ketelitian untuk selalu memeriksa setiap detail kecil — mulai dari serat kain, ketebalan gramasi, akurasi warna, kerapian jahitan, hingga hasil sablon — sebelum pakaian sampai ke tangan kamu.',
        'Garis gantungan baju (hanger) berwarna emas krem yang menaungi tulisan Peek Me menggambarkan dedikasi kami terhadap hasil akhir yang benar-benar siap pakai (wardrobe-ready), baik untuk koleksi brand lokal, seragam perusahaan, merchandise komunitas, maupun kebutuhan F&B.',
        'Kami percaya keputusan produksi yang baik dimulai dari informasi yang jelas. Karena itu, Peek Me Apparel menggabungkan katalog produk lengkap (T-Shirt, Polo Shirt, Jaket & Hoodie, Jersey, Caps & Hat, Apron, Tote Bag, Pouch & Tas, Aksesoris), panduan edukasi kain Cotton Combed (20s, 24s, 30s), CVC, dan Cotton Fleece, serta katalog 100 warna kain asli dalam satu platform.',
        'Perpaduan warna hitam obsidian dan aksen emas hangat mencerminkan komitmen kami pada kejujuran kualitas, tampilan elegan, dan pelayanan responsif 24 jam dari Bandung untuk seluruh Indonesia.',
      ],
      labelCardTitle: 'Identitas Label & Packaging Resmi',
      labelCardQuote:
        '"We hope you enjoy your purchase. All of our products are crafted with an obsessive attention to details."',
      labelCardMeta: '100% Cotton Care Label • Woven Size & Brand Tag • Made in Indonesia',
      labelCardBtn: 'Lihat Dokumen Label (PDF)',
      visionTitle: 'Visi Kami',
      visionText:
        'Menjadi partner dan pusat edukasi custom apparel paling tepercaya di Indonesia yang membantu setiap brand, komunitas, dan bisnis mewujudkan produk berkualitas tinggi tanpa keraguan dalam memilih bahan.',
      missionTitle: 'Misi Kami',
      missionItems: [
        'Menyediakan pilihan produk custom lengkap — T-Shirt, Polo Shirt, Jaket & Hoodie, Jersey, Caps & Hat, Apron, Tote Bag, Pouch & Tas, serta Aksesoris — dengan kualitas kain serta hasil cetak terbaik.',
        'Mengedukasi setiap customer secara transparan mengenai jenis kain (Cotton Combed, CVC, Cotton Fleece), ketebalan (20s, 24s, 30s), dan rekomendasi bahan paling tepat untuk setiap kebutuhan.',
        'Memberikan pengalaman belanja dan konsultasi yang mudah, cepat, dan jelas melalui katalog produk serta katalog warna kain asli.',
        'Mendukung pertumbuhan pengusaha brand lokal, komunitas, dan pelaku usaha di seluruh Indonesia dengan pelayanan ramah dan standar produksi yang konsisten.',
      ],
      ctaCatalog: 'Lihat Katalog Belanja →',
      ctaStudio: 'Lihat Katalog Warna',
      ctaContact: 'Hubungi Kami',
      backToHome: '← Kembali ke Beranda',
    },
    guidePage: {
      breadcrumbHome: 'Home',
      breadcrumbGuide: 'Panduan Kain',
      heroTitle: 'Panduan Kain & Cetak',
      heroSubtitle:
        'Bingung pilih bahan untuk kaos, polo, atau hoodie? Pelajari karakter 3 kain utama kami, beda ketebalan 20s/24s/30s, hingga rekomendasi cetak DTF & Sablon secara praktis.',
      jumpFabrics: '3 Jenis Kain',
      jumpThickness: '20s / 24s / 30s',
      jumpFinder: 'Bantu Pilih Bahan',
      jumpPrinting: 'DTF vs Sablon',
      jumpColors: 'Katalog 100 Warna',
      compareKicker: 'KENALI KAIN UTAMA KAMI',
      compareTitle: '3 Kain Pilihan Peek Me Apparel',
      compareSub: 'Klik salah satu kartu kain di bawah untuk melihat foto detail, kelebihan, dan saran pemakaian.',
      realPhotoTab: 'Foto Asli Kain',
      weaveSimTab: 'Tekstur Serat',
      softnessLabel: 'Kelembutan',
      prosLabel: 'Kelebihan Utama',
      notesLabel: 'Hal yang Perlu Diperhatikan',
      bestPrintLabel: 'Saran Metode Cetak',
      compositionLabel: 'Komposisi',
      drapeLabel: 'Karakter Jatuh',
      shrinkLabel: 'Ketahanan Susut',
      fabricDetails: {
        cotton_combed: {
          tagline: 'Halus, adem & paling fleksibel untuk kaos custom',
          composition: '100% Serat Kapas Disisir',
          drape: 'Lembut & mengikuti bentuk tubuh',
          shrink: 'Normal (disarankan cuci air dingin)',
          softness: 96,
          pros: [
            'Sangat lembut di kulit & tidak bikin gerah',
            'Menyerap keringat dengan baik untuk iklim tropis',
            'Tersedia 3 ketebalan (20s, 24s, 30s) sesuai selera',
          ],
          note: 'Untuk gaya oversize yang kokoh pilih 20s; untuk harian seimbang pilih 24s.',
          bestPrint: 'DTF Printing & Printing Sablon menempel tajam & awet.',
          tags: ['T-Shirt', 'Merchandise', 'Daily Wear'],
        },
        cvc: {
          tagline: 'Campuran katun-poly yang stabil, rapi & tahan lama',
          composition: 'Dominan Katun + Polyester',
          drape: 'Rapi & tidak mudah lecek',
          shrink: 'Sangat rendah / anti melar',
          softness: 82,
          pros: [
            'Lebih kuat dan awet untuk pemakaian berulang',
            'Tidak mudah kusut, cocok untuk seragam & aktivitas luar',
            'Warna stabil meski sering dicuci',
          ],
          note: 'Tidak sedingin Combed 30s, namun jauh lebih kokoh dan rapi untuk kerja/event.',
          bestPrint: 'DTF Printing (logo tajam) & Printing Sablon (tahan cuci).',
          tags: ['Polo Shirt', 'Apron', 'Caps', 'Tote Bag'],
        },
        cotton_fleece: {
          tagline: 'Tebal, hangat dengan bagian dalam berbulu halus',
          composition: 'Katun Rajut Tebal (Brushed Interior)',
          drape: 'Berisi, boxy & kokoh',
          shrink: 'Rendah dengan perawatan normal',
          softness: 90,
          pros: [
            'Bagian dalam super lembut & menghangatkan',
            'Memberi siluet hoodie/jaket yang mantap dan premium',
            'Nyaman dipakai malam hari atau ruang ber-AC',
          ],
          note: 'Kurang ideal untuk aktivitas panas terik siang hari karena sifatnya tebal & hangat.',
          bestPrint: 'DTF Printing & Printing Sablon (rekomendasi tinta solid).',
          tags: ['Hoodie', 'Jaket', 'Crewneck'],
        },
      },
      thicknessKicker: 'BEDANYA 20s, 24s & 30s',
      thicknessTitle: 'Panduan Ketebalan Cotton Combed',
      thicknessSub: 'Angka makin kecil = kain makin tebal. Gunakan perbandingan visual ini agar tidak salah pilih ketebalan kaos.',
      thicknessRows: [
        {
          code: '20s',
          gsm: '±190–200 gsm',
          badge: 'Paling Tebal',
          thicknessPct: 92,
          coolPct: 68,
          bestFor: 'Kaos oversize, streetwear, brand distro & warna terang agar tidak menerawang.',
          feel: 'Kain terasa padat, mantap, dan kokoh saat dipakai.',
        },
        {
          code: '24s',
          gsm: '±170–185 gsm',
          badge: 'Paling Favorit',
          thicknessPct: 74,
          coolPct: 84,
          bestFor: 'Kaos harian, merchandise komunitas, seragam tim & semua kebutuhan serbaguna.',
          feel: 'Titik tengah paling pas: tidak terlalu tipis, tetap adem seharian.',
        },
        {
          code: '30s',
          gsm: '±140–160 gsm',
          badge: 'Paling Ringan',
          thicknessPct: 54,
          coolPct: 96,
          bestFor: 'Event outdoor, cuaca panas, kaos promosi & yang suka bahan jatuh ringan.',
          feel: 'Tipis halus, super sejuk dan cepat menyerap keringat.',
        },
      ],
      finderKicker: 'ALAT BANTU PILIH BAHAN',
      finderTitle: 'Masih Bingung? Cari Rekomendasi Instan',
      finderSub: 'Pilih jenis produk dan prioritas utamamu — kami pilihkan kombinasi kain dan metode cetak terbaik.',
      finderStep1: '1. Pilih Jenis Produk',
      finderStep2: '2. Prioritas Utama Kamu',
      priorities: [
        { id: 'cool', label: 'Adem & Nyaman', sub: 'Prioritas sejuk dipakai harian' },
        { id: 'thick', label: 'Tebal & Kokoh', sub: 'Siluet tegas & terasa mantap' },
        { id: 'neat', label: 'Rapi & Tahan Lama', sub: 'Anti lecek & awet sering dicuci' },
      ],
      resultLabel: 'REKOMENDASI TERBAIK UNTUKMU',
      resultFabricLabel: 'Pilihan Kain',
      resultPrintLabel: 'Saran Metode Cetak',
      resultReasonLabel: 'Kenapa Cocok?',
      resultCtaStudio: 'Konsultasi Bahan via WA →',
      resultCtaShop: 'Lihat Produk di Belanja',
      printKicker: 'PERBANDINGAN METODE CETAK',
      printTitle: '6 Pilihan Metode Cetak Peek Me Apparel',
      printSub:
        'Pilih teknik cetak sesuai jumlah order, jenis kain, dan karakter hasil sablon yang kamu inginkan — mulai dari DTF, Sablon, Sublim, Rubber, Plastisol, hingga Discharge.',
      printSpecs: {
        bestQty: 'Cocok untuk jumlah',
        colorDetail: 'Warna & Gradasi',
        feel: 'Karakter Hasil',
        idealFor: 'Paling ideal untuk',
      },
      sablonInfo: {
        bestQty: 'Menengah – Banyak (36 pcs / 3 lusin ke atas)',
        colorDetail: 'Warna solid & blok tegas (1–4 warna)',
        feel: 'Menyatu kuat, klasik & sangat awet',
        idealFor: 'Logo komunitas, seragam, kaos event & produksi massal',
      },
      dtfInfo: {
        bestQty: 'Minimal order 36 pcs (3 lusin) hingga massal',
        colorDetail: 'Full color, gradasi & detail kecil sangat tajam',
        feel: 'Presisi tinggi, elastis & warna hidup',
        idealFor: 'Ilustrasi kompleks, foto, logo gradasi & order variatif',
      },
      extraPrintMethods: [
        {
          id: 'sublim',
          title: 'Sublim',
          tag: 'Menyatu & Full Color',
          bestQty: 'Minimal order 36 pcs (3 lusin) hingga massal',
          colorDetail: 'Full color, foto & motif all-over tajam',
          feel: 'Tinta meresap ke serat, tanpa lapisan terasa di tangan',
          idealFor: 'Bahan dominan terang/polyester/CVC, jersey, lanyard & merchandise cerah',
        },
        {
          id: 'rubber',
          title: 'Print Rubber',
          tag: 'Elastis & Populer',
          bestQty: 'Menengah – Banyak (36 pcs / 3 lusin ke atas)',
          colorDetail: 'Warna solid cerah & menutup rapat di kain gelap',
          feel: 'Kenyal/elastis, halus & tidak mudah retak saat ditarik',
          idealFor: 'Kaos distro, event komunitas & seragam berbahan Cotton Combed / Fleece',
        },
        {
          id: 'plastisol',
          title: 'Print Plastisol',
          tag: 'Tajam & Standar Distro',
          bestQty: 'Menengah – Banyak (36 pcs / 3 lusin ke atas)',
          colorDetail: 'Sangat detail, warna hidup & bisa raster/halftone',
          feel: 'Sedikit timbul, kokoh & tahan lama bila dirawat benar',
          idealFor: 'Merchandise brand lokal, streetwear & desain detail di kaos gelap',
        },
        {
          id: 'discharge',
          title: 'Print Discharge',
          tag: 'Super Lembut & Breathable',
          bestQty: 'Menengah – Banyak (36 pcs / 3 lusin ke atas)',
          colorDetail: 'Efek natural/vintage, menyatu dengan warna dasar kain',
          feel: 'Hampir tidak terasa saat disentuh, sangat adem di dada',
          idealFor: 'Kaos Cotton Combed gelap (hitam/navy/maroon) yang butuh handfeel tipis',
        },
      ],
      careKicker: 'TIPS PERAWATAN SINGKAT',
      careTitle: 'Agar Kain & Cetakan Tetap Awet',
      careTips: [
        {
          title: 'Balik Sebelum Dicuci',
          desc: 'Balik bagian dalam ke luar saat mencuci dan menjemur agar warna kain & sablon lebih tahan lama.',
        },
        {
          title: 'Hindari Air Panas & Pemutih',
          desc: 'Gunakan air dingin dan deterjen lembut untuk menjaga serat Cotton Combed, CVC, & Cotton Fleece.',
        },
        {
          title: 'Setrika Sisi Dalam',
          desc: 'Setrika dari bagian dalam atau hindari menyetrika langsung di atas area DTF / sablon.',
        },
      ],
      ctaTitle: 'Sudah Tahu Bahan yang Cocok?',
      ctaSub: 'Pilih kain & warnamu di katalog atau konsultasi gratis dengan admin kami (Buka 24 Jam).',
      ctaWa: 'Konsultasi Gratis via WhatsApp',
      backToHome: '← Kembali ke Beranda',
    },
    faqPage: {
      breadcrumbHome: 'Home',
      breadcrumbFaq: 'FAQ',
      heroTitle: 'Pertanyaan yang Sering Diajukan',
      heroSubtitle:
        'Semua yang perlu kamu tahu sebelum pesan custom apparel — mulai dari minimal order, pemilihan kain, metode cetak, harga, pengiriman, hingga garansi kualitas dari tim Peek Me Apparel.',
      searchPlaceholder: 'Cari pertanyaan (contoh: 36 pcs, 3 lusin, 24s, DTF, DP, garansi)...',
      clearSearch: 'Hapus',
      allCategoryLabel: 'Semua',
      expandAll: 'Buka Semua',
      collapseAll: 'Tutup Semua',
      resultCount: (shown, total) => `Menampilkan ${shown} dari ${total} pertanyaan`,
      emptyTitle: 'Pertanyaan tidak ditemukan',
      emptySub: 'Coba kata kunci lain atau tanyakan langsung ke tim kami melalui WhatsApp 24 jam.',
      tipLabel: 'Catatan Tim Peek Me',
      highlights: [
        { value: '36 pcs', label: 'Minimal Order (3 Lusin)' },
        { value: '6 Opsi', label: 'Metode Printing' },
        { value: '3 Kain', label: 'Combed • CVC • Fleece' },
        { value: '24 Jam', label: 'Konsultasi WhatsApp Bandung' },
      ],
      categories: [
        { id: 'order', label: 'Order & Harga' },
        { id: 'fabric', label: 'Kain & Ketebalan' },
        { id: 'printing', label: 'Cetak & Desain' },
        { id: 'production', label: 'Produksi & Pengiriman' },
        { id: 'warranty', label: 'Kualitas & Garansi' },
      ],
      items: [
        // Order & Harga
        {
          id: 'moq',
          category: 'order',
          q: 'Berapa minimum order di Peek Me Apparel?',
          a: 'Minimal order di Peek Me Apparel adalah 36 pcs (3 lusin) untuk semua jenis pemesanan, baik brand, komunitas, event, maupun perusahaan/corporate.',
          tip: 'Ukuran (XS hingga 5XL tergantung produk) tetap boleh dicampur dalam 1 order minimal 36 pcs.',
        },
        {
          id: 'mix-size-color',
          category: 'order',
          q: 'Dalam 1 order (minimal 36 pcs / 3 lusin), apakah boleh campur ukuran dan warna?',
          a: 'Boleh banget untuk campuran ukuran (XS hingga 5XL tergantung produk). Untuk variasi warna kain, masih bisa digabung selama desain & ukuran cetaknya sama — silakan konfirmasi stok warna kain lewat WhatsApp agar tim kami cek ketersediaannya lebih dulu.',
        },
        {
          id: 'pricing',
          category: 'order',
          q: 'Kenapa harga custom tidak langsung tertulis satu angka pasti?',
          a: 'Karena harga sangat bergantung pada jenis produk, jenis kain & ketebalan (Cotton Combed 20s/24s/30s, CVC, atau Cotton Fleece), jumlah pcs, metode cetak (DTF Printing atau Printing Sablon), serta jumlah dan ukuran area cetak. Makin banyak jumlah order, harga per pcs makin hemat.',
          tip: 'Kirimkan rincian produk + bahan + estimasi qty + file desain agar kami bisa hitung penawaran transparan tanpa biaya tersembunyi.',
        },
        {
          id: 'payment-dp',
          category: 'order',
          q: 'Bagaimana sistem pembayaran? Harus lunas di awal atau bisa DP?',
          a: 'Untuk order produksi custom, kamu tidak perlu langsung bayar penuh di awal — cukup pembayaran DP setelah spesifikasi & mockup disetujui untuk masuk antrean produksi. Sisa pelunasan dilakukan setelah produksi selesai dan foto hasil akhir (QC) dikonfirmasi sebelum pengiriman.',
        },
        {
          id: 'sample-vs-mockup',
          category: 'order',
          q: 'Apakah saya bisa lihat mockup digital dulu sebelum produksi massal?',
          a: 'Tentu. Mockup digital wajib kami kirimkan dan minta persetujuan kamu sebelum naik cetak agar tidak salah posisi, ejaan, atau warna.',
        },
        {
          id: 'custom-label',
          category: 'order',
          q: 'Apakah bisa sekalian pakai label merek / hang tag sendiri untuk brand saya?',
          a: 'Bisa. Peek Me Apparel melayani kebutuhan brand lokal, komunitas, dan corporate yang ingin tampilan siap jual (wardrobe-ready) lengkap dengan label ukuran, care label, maupun hang tag custom. Diskusikan kebutuhan dan minimal order label bersama admin kami.',
        },
        // Kain & Ketebalan
        {
          id: 'fabric-options',
          category: 'fabric',
          q: 'Apa saja jenis kain yang disediakan oleh Peek Me Apparel?',
          a: 'Kami fokus pada 3 jenis kain unggulan yang sudah teruji kualitasnya: Cotton Combed (100% katun halus, tersedia 20s, 24s, dan 30s), CVC (campuran dominan katun + polyester yang rapi & tahan susut), serta Cotton Fleece (tebal & berbulu halus di dalam untuk hoodie/jaket).',
        },
        {
          id: 'combed-thickness',
          category: 'fabric',
          q: 'Apa bedanya Cotton Combed 20s, 24s, dan 30s? Mana yang paling cocok untuk saya?',
          a: 'Aturannya simpel: makin kecil angkanya, makin tebal kainnya. 20s paling tebal & kokoh (cocok untuk oversize/streetwear). 24s medium seimbang dan paling favorit untuk harian maupun merchandise. 30s paling ringan & super adem untuk cuaca panas atau event outdoor.',
          tip: 'Cek fitur "Bantu Pilih Bahan" di halaman Panduan Kain jika kamu masih bingung menentukan.',
        },
        {
          id: 'light-color-sheer',
          category: 'fabric',
          q: 'Kalau pilih warna putih atau terang, apakah bahannya menerawang?',
          a: 'Pada Cotton Combed 30s yang ringan, warna putih tipis memang sedikit lebih transparan dibanding warna gelap. Jika kamu mengutamakan warna terang yang tetap aman dan tidak menerawang, kami sangat menyarankan naik ke Cotton Combed 24s atau 20s.',
        },
        {
          id: 'color-accuracy',
          category: 'fabric',
          q: 'Apakah warna produk asli 100% sama dengan yang tampil di layar HP/laptop?',
          a: 'Katalog 20 warna kami sudah disesuaikan sedekat mungkin dengan warna kain asli. Namun perlu dipahami ada sedikit perbedaan toleransi 5–10% akibat kalibrasi layar masing-masing perangkat dan pencahayaan. Kalau butuh warna super presisi untuk corporate/brand, kabari admin agar kami kirim foto/video kain aslinya.',
        },
        {
          id: 'size-chart',
          category: 'fabric',
          q: 'Apakah tersedia ukuran besar (XXL sampai 5XL) dan bagaimana cara cek size chart?',
          a: 'Beberapa produk seperti T-Shirt dan Hoodie tersedia hingga ukuran 5XL (tergantung model & fit produk). Selalu minta size chart terbaru ke admin sebelum konfirmasi produksi karena tiap kategori (Regular Fit, Classic Fit, Oversize) memiliki potongan berbeda.',
          tip: 'Selalu ukur dari baju favorit yang sudah nyaman dipakai (lebar dada × panjang badan) agar ukuran yang dipilih akurat.',
        },
        // Cetak & Desain
        {
          id: 'printing-methods',
          category: 'printing',
          q: 'Apa saja pilihan metode cetak yang tersedia? Mana yang harus saya pilih?',
          a: 'Kami menyediakan 6 opsi cetak: (1) DTF Printing untuk full color/gradasi & detail tajam, (2) Printing Sablon untuk warna solid klasik, (3) Sublim untuk hasil meresap tanpa tekstur di bahan terang/CVC, (4) Print Rubber yang elastis & populer di kaos gelap/terang, (5) Print Plastisol yang super tajam standar distro, dan (6) Print Discharge yang meresap lembut tanpa terasa tebal di Cotton Combed gelap.',
        },
        {
          id: 'print-durability',
          category: 'printing',
          q: 'Apakah hasil DTF Printing atau Printing Sablon mudah retak atau luntur?',
          a: 'Jika dirawat dengan benar, keduanya sangat awet. Kunci daya tahan ada pada proses curing/press suhu tepat di workshop kami serta cara mencuci (balik pakaian, pakai air dingin, dan jangan menyetrika langsung di atas area cetak).',
        },
        {
          id: 'file-format',
          category: 'printing',
          q: 'Format file desain apa yang harus dikirim agar hasil cetaknya tajam?',
          a: 'Paling ideal adalah PNG latar belakang transparan, SVG, atau PDF vektor dengan resolusi minimal 300 DPI. Hindari mengirim screenshot dari media sosial atau gambar blur karena akan memengaruhi ketajaman garis cetak.',
        },
        {
          id: 'no-design-yet',
          category: 'printing',
          q: 'Bagaimana kalau saya baru punya ide kasar atau logo resolusi rendah?',
          a: 'Tidak masalah! Kamu tetap bisa berkonsultasi dengan tim Peek Me Apparel melalui WhatsApp sambil mengirim referensi gambar atau tulisan yang diinginkan agar kami bantu persiapkan layout terbaik.',
        },
        {
          id: 'send-wa-mockup',
          category: 'printing',
          q: 'Bagaimana cara mengirim detail pesanan dan desain ke WhatsApp?',
          a: 'Pilih produk di menu Belanja atau warna kain di Katalog Warna, lalu klik tombol WhatsApp. Pesan akan terisi otomatis dengan detail produk, lalu kamu tinggal melampirkan file desain di dalam chat.',
        },
        {
          id: 'print-areas',
          category: 'printing',
          q: 'Di mana saja posisi area cetak yang bisa dipilih?',
          a: 'Tergantung jenis produk: T-Shirt, Polo Shirt, Jersey, Hoodie, dan Crewneck mendukung Dada Kiri Logo, Dada Tengah, dan Punggung Belakang. Sementara Caps & Hat, Apron, Tote Bag, Pouch & Duffel Bag, serta Bandana fokus pada Panel Depan / area utama agar proporsional dan rapi.',
        },
        // Produksi & Pengiriman
        {
          id: 'lead-time',
          category: 'production',
          q: 'Berapa lama estimasi waktu produksi sampai barang siap dikirim?',
          a: 'Estimasi standar berkisar antara beberapa hari kerja hingga ±1–2 minggu kerja tergantung antrean, jumlah pcs, jenis produk, serta metode cetak. Pastikan tanggal deadline event disebut sejak awal chat.',
        },
        {
          id: 'rush-order',
          category: 'production',
          q: 'Saya butuh cepat untuk event mendadak. Apakah bisa order kilat (urgent)?',
          a: 'Tergantung antrean produksi saat itu, jumlah pcs, dan ketersediaan stok kain. Kami selalu jujur soal kesanggupan deadline — jika memang memungkinkan, akan kami bantu percepat; jika tidak realistis, kami akan sampaikan di awal agar acara kamu tidak berisiko terlambat.',
        },
        {
          id: 'order-flow',
          category: 'production',
          q: 'Bagaimana alur pemesanan dari awal sampai barang tiba di rumah?',
          a: 'Sangat praktis: (1) Pilih produk & warna di katalog Belanja atau Katalog Warna, (2) Kirim detail ke WhatsApp untuk cek stok, harga & estimasi waktu, (3) Persetujuan mockup final & pembayaran DP, (4) Proses produksi & Quality Control (QC), (5) Pelunasan & pengiriman ke alamatmu.',
        },
        {
          id: 'shipping',
          category: 'production',
          q: 'Apakah melayani pengiriman ke luar Bandung? Bisa ambil langsung?',
          a: 'Ya, kami melayani pengiriman ke seluruh Indonesia menggunakan ekspedisi tepercaya (kargo tersedia untuk pesanan berat/banyak agar ongkir lebih hemat). Untuk kamu yang di Bandung, pesanan juga bisa diambil langsung atau koordinasi kunjungan ke workshop kami di Jl. BKR No.145, Cigereleng, Kec. Regol, Kota Bandung.',
        },
        {
          id: 'hours-24',
          category: 'production',
          q: 'Kapan jam operasional admin untuk konsultasi atau order?',
          a: 'Layanan konsultasi WhatsApp (0838-3591-8777) dan Email (peekmeapparel@gmail.com) kami buka 24 Jam (Senin – Minggu). Jadi kapan pun ide brand atau kebutuhan merchandise muncul, langsung chat saja.',
        },
        // Kualitas & Garansi
        {
          id: 'qc-warranty',
          category: 'warranty',
          q: 'Bagaimana jika saat barang sampai ada cacat cetak, noda, atau salah ukuran dari pihak produksi?',
          a: 'Setiap pesanan melewati tahap pengecekan (Quality Control) sebelum dikirim. Jika tetap ditemukan kesalahan produksi (bukan kesalahan pemakaian atau perubahan data dari pembeli), segera hubungi kami disertai video unboxing dan foto detail maksimal 2×24 jam setelah paket diterima untuk proses solusi atau penggantian.',
        },
        {
          id: 'revision-after-production',
          category: 'warranty',
          q: 'Apakah saya masih bisa mengubah ukuran, warna, atau desain setelah masuk produksi?',
          a: 'Perubahan masih sangat mungkin dilakukan sebelum mockup final disetujui dan kain dipotong/dicetak. Setelah DP dikonfirmasi dan proses produksi berjalan, perubahan spesifikasi tidak dapat dilakukan agar tidak mengganggu jadwal dan menimbulkan pemborosan bahan.',
          tip: 'Cek ulang rincian ukuran (misal S:2 M:5 L:5), ejaan tulisan, dan warna di rekap WhatsApp sebelum menyetujui naik cetak.',
        },
        {
          id: 'care-tips',
          category: 'warranty',
          q: 'Bagaimana cara mencuci dan merawat agar kain & sablon tetap awet seperti baru?',
          a: 'Balik bagian dalam pakaian ke luar saat mencuci dan menjemur, gunakan air dingin dengan deterjen lembut tanpa pemutih, hindari memeras terlalu keras, dan selalu setrika dari sisi dalam (jangan tempelkan setrika panas langsung ke permukaan DTF Printing atau Printing Sablon).',
        },
      ],
      ctaKicker: 'MASIH ADA PERTANYAAN?',
      ctaTitle: 'Tim Peek Me Apparel Siap Bantu 24 Jam',
      ctaSub:
        'Belum menemukan jawaban yang kamu cari atau mau langsung konsultasi estimasi harga? Hubungi kami tanpa ragu.',
      ctaWa: 'Chat WhatsApp Admin →',
      ctaGuide: 'Baca Panduan Kain',
      ctaStudio: 'Lihat Katalog Warna',
      backToHome: '← Kembali ke Beranda',
      waConsultText:
        'Halo Peek Me Apparel, saya sudah membaca halaman FAQ namun masih ada pertanyaan seputar order custom.',
    },
  },
  en: {
    nav: {
      home: 'HOME',
      about: 'ABOUT US',
      shop: 'SHOP',
      guide: 'GUIDE',
      faq: 'FAQ',
      contact: 'CONTACT US',
      searchAria: 'Search products, fabrics, or colors',
      cartAria: 'Open order cart',
      menuAria: 'Open navigation menu',
    },
    heroSlides: [
      {
        kicker: 'FABRIC GUIDE & CUSTOM APPAREL',
        title: 'Custom Apparel Guided by Fabric Knowledge — From Roll to Ready-to-Wear',
        subtitle:
          'Understand Cotton Combed, CVC, & Cotton Fleece along with DTF Printing & Screen Printing before producing your brand merchandise.',
        ctaText: 'Browse Catalog',
        badge: 'COTTON COMBED • CVC • COTTON FLEECE',
      },
      {
        kicker: 'COMPLETE COLLECTION',
        title: 'Complete Merchandise Lineup for Brands, Communities & Corporates',
        subtitle:
          'From T-Shirts, Polo Shirts, Fleece Hoodies & Crewnecks, Sublim Jerseys, Caps, Aprons, Tote Bags, Pouches & Duffel Bags to Bandanas crafted with clean garment finishing.',
        ctaText: 'Browse 32 Products',
        badge: 'DTF • SABLON • SUBLIM • PLASTISOL',
      },
      {
        kicker: 'REAL FABRIC COLOR CATALOG',
        title: 'Explore 100 Original Fabric Shades at Peek Me Apparel',
        subtitle:
          'Browse real shade cards for Cotton Combed, Cotton Fleece, CVC, and Lacoste Pique before consulting via WhatsApp.',
        ctaText: 'View Color Catalog',
        badge: 'COMBED • FLEECE • CVC • PIQUE',
      },
    ],
    heroSecondaryCta: 'Browse 32 Products',
    heroPrevAria: 'Previous slide',
    heroNextAria: 'Next slide',
    highlights: [
      'Minimum Order 36 pcs (3 dozen)',
      '100+ Real Fabric Color Choices',
      'Cotton Combed • CVC • Cotton Fleece',
      'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge',
    ],
    catalog: {
      kicker: 'SHOWCASE & PORTFOLIO',
      title: 'Custom Product Catalog',
      managePhotos: 'Manage Local Photos (Preview)',
      detailBtn: 'Material Details',
      simulateBtn: 'Ask via WA',
      categories: {
        all: 'All',
        tshirt: 'T-Shirt',
        polo: 'Polo Shirt',
        jaket_hoodie: 'Jackets & Hoodies',
        jersey: 'Jersey',
        cap: 'Caps & Hat',
        apron: 'Apron',
        totebag: 'Tote Bag',
        pouch: 'Pouch & Bag',
        aksesoris: 'Accessories',
      },
    },
    studio: {
      kicker: 'CUSTOM PRODUCT CATALOG',
      title: 'Choose Product, Fabric & Printing Method',
      subtitle:
        'Curated Cotton Combed, CVC, and Cotton Fleece fabrics with 6 printing options ready to order via WhatsApp.',
      modeTextured: 'Textured Fabric Mockup',
      modePhoto: 'Reference Product Photo',
      bgLabel: 'Backdrop:',
      bgLight: 'Light',
      bgStudio: 'Gray',
      bgDark: 'Dark',
      dragTip: 'Tip: Drag your design or text directly on the mockup',
      photoFallbackPrefix: 'No reference photo available for',
      photoFallbackMiddle: 'Upload via',
      photoFallbackSuffix: 'in the catalog, or switch to Textured Fabric Mockup.',
      downloadPng: 'Download PNG',
      copyImage: 'Copy Image',
      shareMobile: 'Share to WA',
      panel1Title: '1. Product, Fabric & Color',
      selectProduct: 'Select Product',
      selectFabric: 'Fabric Type',
      cottonWeight: 'Cotton Combed Weight',
      capVisorLabel: 'Visor Color (Two-Tone Cap)',
      toteStrapLabel: 'Tote Bag Webbing Strap Color',
      matchBase: 'Match Main Color',
      fabricColorLabel: 'Fabric Color:',
      panel2Title: '2. Design Upload & Placement',
      dropTitle: 'Click or Drag Artwork File Here',
      dropSub: 'Transparent PNG, JPG, WEBP, SVG (Max. 10 MB)',
      removeFile: 'Remove',
      printArea: 'Print Area',
      quickText: 'Quick Text (Optional)',
      quickTextColorTitle: 'Text color',
      scale: 'Scale',
      posX: 'Position X',
      posY: 'Position Y',
      rotation: 'Rotation',
      opacity: 'Opacity',
      resetPos: 'Reset Position',
      blendFabric: 'Blend Print into Fabric',
      removeWhite: 'Remove White BG (Multiply)',
      showGuide: 'Print Area Guide',
      panel3Title: '3. Order Specs & WhatsApp',
      orderName: 'Customer / Brand Name',
      orderNamePlaceholder: 'e.g. Raka / Bandung Community',
      orderQty: 'Order Quantity (pcs)',
      orderFinishing: 'Printing Method',
      orderNotes: 'Size Breakdown / Deadline',
      orderNotesPlaceholder: 'S:2 M:5 L:5, needed in 10 days',
      qtyStandardNotice: (qty) => `${qty} pcs qualifies for Standard Custom Production (min. 36 pcs / 3 doz).`,
      qtySampleNotice: (qty) =>
        `${qty} pcs: Minimum order is 36 pcs (3 dozen) for all custom orders.`,
      addToCart: 'Add to Cart',
      sendWa: 'Send Order via WhatsApp →',
      printAreas: {
        'Dada Kiri Logo': 'Left Chest Logo',
        'Dada Tengah': 'Center Chest',
        'Punggung Belakang': 'Back Print',
        Lengan: 'Sleeve',
        'Panel Depan': 'Front Panel',
      },
    },
    guide: {
      kicker: 'FABRIC EDUCATION CENTER',
      title: 'Core Fabric Comparison: Cotton Combed, CVC & Cotton Fleece',
      subtitle:
        'Select a fabric tab to inspect its macro knit texture, GSM weight range, and best-use recommendations.',
      macroLabelPrefix: 'MACRO WEAVE:',
      macroTag: 'DTF & Screen Print Ready',
      thicknessLabel: 'Thickness Level',
      coolLabel: 'Breathability',
      recLabel: 'Best For:',
      fabrics: {
        cotton_combed: {
          tabLabel: 'Cotton Combed',
          title: 'Cotton Combed — Soft, Breathable & Versatile',
          desc: '100% combed natural cotton fibers (available in 20s, 24s, & 30s). Smooth on skin, absorbs sweat easily, and delivers crisp adhesion for both DTF Printing and Screen Printing.',
          rec: 'Everyday tees, streetwear, local brand merchandise, community events, and promo shirts.',
        },
        cvc: {
          tabLabel: 'CVC',
          title: 'CVC (Chief Value Cotton) — Stable & Neat',
          desc: 'A cotton-rich blend with polyester. Feels comfortable while resisting shrinkage and wrinkles for reliable indoor and outdoor wear.',
          rec: 'Corporate polo shirts, workwear uniforms, lightweight outerwear, caps, aprons, and tote bags.',
        },
        cotton_fleece: {
          tabLabel: 'Cotton Fleece',
          title: 'Cotton Fleece — Thick, Warm & Structured',
          desc: 'Heavyweight knitted fabric with a soft brushed interior. Holds a clean boxy silhouette and pairs cleanly with both DTF Printing and Screen Printing.',
          rec: 'Custom hoodies, community sweaters, crewnecks, and casual jackets.',
        },
      },
      matrixTitle: 'Recommended Fabric Matrix by Product',
      colProduct: 'Product',
      colMaterial: 'Recommended Fabric',
      colPrinting: 'Printing Options',
      colMinOrder: 'Min. Order',
      colorTitle: 'Fabric Color Catalog (100 Shades)',
      tones: {
        Semua: 'All',
        Netral: 'Neutral',
        Muted: 'Muted',
        Bold: 'Bold',
      },
      tryInStudio: 'Ask Color via WhatsApp →',
      openFullGuide: 'Open Full Guide & Finder →',
    },
    about: {
      kicker: 'ABOUT US',
      title: 'Your End-to-End Production Partner That Educates First.',
      bodyBefore: 'Peek Me Apparel (',
      bodyAfter:
        ') goes beyond printing merchandise—we guide every decision. From Cotton Combed (20s, 24s, 30s), CVC, and Cotton Fleece education and real fabric color curation to direct consultation with 6 printing options (DTF, Screen Print, Sublim, Rubber, Plastisol & Discharge).',
      readMoreBtn: 'Read More & Vision Mission →',
      stats: [
        { value: '9', label: 'Custom Product Categories' },
        { value: '20s/24s/30s', label: 'Combed Thickness Guide' },
        { value: '36 Pcs', label: 'Minimum Order (3 Dozen)' },
        { value: '6 Options', label: 'Printing Methods' },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Frequently Asked Questions',
      openAllBtn: 'View All FAQs & Complete Q&A →',
      items: [
        {
          q: 'What is the minimum order at Peek Me Apparel?',
          a: 'The minimum order at Peek Me Apparel is 36 pcs (3 dozen) for all custom orders.',
        },
        {
          q: 'Which fabrics are available at Peek Me Apparel?',
          a: 'We use 3 curated core fabrics: Cotton Combed (soft & breathable, 20s/24s/30s), CVC (cotton-rich blend that stays neat and resists shrinking), and Cotton Fleece (thick & warm for hoodies and jackets).',
        },
        {
          q: 'What printing methods do you offer?',
          a: 'We offer 6 printing methods: DTF Printing, Printing Sablon (Screen Print), Sublim, Print Rubber, Print Plastisol, and Print Discharge — matched to your fabric, quantity, and desired finish.',
        },
        {
          q: 'What design file format works best for production?',
          a: 'Transparent PNG, SVG, or high-resolution PDF files (at least 300 DPI) ensure sharp and accurate DTF Printing and Screen Printing results.',
        },
        {
          q: 'How do I send my design and order details to WhatsApp?',
          a: 'Pick your product and fabric color from our Shop or Color Catalog, click the WhatsApp button, and attach your design file directly inside the chat.',
        },
      ],
    },
    footer: {
      desc: 'One-stop custom apparel, merchandise, and fabric education hub. Consult Cotton Combed, CVC, Cotton Fleece & your design with @peekmeapparel.',
      quickLinks: 'Quick Links',
      linkCatalog: 'Product Catalog',
      linkGuide: 'Fabric Guide',
      linkColor: 'Color Catalog',
      linkStudio: 'Color Catalog',
      contactTitle: 'Contact Us',
      hours: 'Hours: Open 24 Hours (Monday – Sunday)',
      chatAdmin: 'Chat WhatsApp Admin',
      copyright: '© 2026 Peek Me Apparel. All rights reserved.',
      tagline: 'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge • Bandung',
      waGreeting: 'Hi Peek Me Apparel, I would like to consult about custom apparel.',
    },
    modals: {
      searchPlaceholder: 'Search products, fabrics (Cotton Combed, CVC, Fleece), or colors...',
      searchEmptyPrompt: 'Type a product, fabric, or color name...',
      searchNoResult: 'No matching results found.',
      badgeProduct: 'Product',
      badgeColor: 'Color',
      detailPortfolio: 'Portfolio:',
      detailMaterial: 'Recommended Fabric:',
      detailPrinting: 'Printing Method:',
      detailMinOrder: 'Minimum Order:',
      detailFile: 'Image reference:',
      detailSimulate: 'Consult via WhatsApp →',
      assetTitle: 'Manage Local Photos (Preview)',
      assetSub:
        'Upload replacement images for the logo and all catalog products instantly in your browser.',
      assetLogoLabel: 'Peek Me Apparel Logo',
      assetChooseBtn: 'Choose Photo',
      waTitle: 'Confirm WhatsApp Order',
      waSub:
        'wa.me links prefill text only; please attach the downloaded PNG mockup once the chat opens.',
      waSummaryLabel: 'WhatsApp Message Summary',
      waStep1: '1. Download PNG Mockup',
      waStep2: '2. Copy Image / Share',
      waStep3: '3. Open WhatsApp Chat →',
      cartTitle: 'Order Cart',
      cartSub: 'Combined summary ready for WhatsApp (auto-clears after sending)',
      cartEmpty: 'Your cart is empty. Pick products from our Shop or consult via WhatsApp.',
      cartDesignLabel: 'Design:',
      cartCheckout: 'Send Summary to WhatsApp →',
      cartClearBtn: 'Clear Cart',
    },
    toasts: {
      pngDownloaded: 'High-res PNG mockup downloaded!',
      imgCopied: 'Image copied! Paste it in WhatsApp Web (Ctrl+V).',
      copyFallback: 'Clipboard image copy is restricted here. Please click Download PNG.',
      shareUnsupported: 'File sharing is not supported in this browser. Please use Download PNG.',
      shareCancelled: 'File sharing was cancelled.',
      maxFileSize: 'Maximum file size is 10 MB.',
      designUploaded: 'Design uploaded!',
      colorActive: (name) => `${name} color selected.`,
      assetUpdated: 'Local preview image updated!',
      addedToCart: 'Mockup added to your Order Cart!',
      cartEmpty: 'Your cart is empty.',
      cartClearedAfterWa: 'Order sent to WhatsApp and cart automatically cleared.',
      cartClearedManual: 'Cart cleared.',
      waOpened: 'Opening Peek Me Apparel WhatsApp chat.',
      variantAdded: (count, name) => `${count} image variant(s) added to ${name}!`,
      productCreated: (name) => `Product "${name}" added to the catalog!`,
      productDeleted: 'Product removed from catalog.',
    },
    megaMenu: {
      colFabrics: 'Fabric Collections',
      colTops: 'Tops',
      colOuterwear: 'Jackets & Hoodies',
      colAccessories: 'Bags & Accessories',
      colPrinting: 'Printing & Pattern',
      viewAll: 'View All Products',
      tshirtItem: 'T-Shirt',
      poloItem: 'Polo Shirt',
      jerseyItem: 'Sublim Jersey',
      outerAllItem: 'All Hoodies & Crewnecks',
      hoodieRdItem: 'Fleece Hoodie RD (Maroon)',
      hoodieWhiteItem: 'Plain Fleece Hoodie (White)',
      crewneckItem: 'Tie-Dye Crewneck Go Sweat',
      capItem: 'Caps & Hats',
      apronItem: 'Apron',
      totebagItem: 'Tote Bag',
      pouchItem: 'Pouch & Duffel Bag',
      aksesorisItem: 'Accessories (Bandana)',
      solidPattern: 'Solid Colors',
      heatherPattern: 'Tie-Dye',
      twoTonePattern: 'Two-Tone',
    },
    shopPage: {
      breadcrumbHome: 'Home',
      breadcrumbShop: 'Shop',
      allProductsTitle: 'All Custom Products',
      hideFilter: 'Hide Filter',
      showFilter: 'Show Filter',
      sortBy: 'Sort By:',
      sortRecommended: 'Recommended',
      sortStyleAsc: 'Style ID (A – Z)',
      sortStyleDesc: 'Style ID (Z – A)',
      sortNameAsc: 'Name (A – Z)',
      sortNameDesc: 'Name (Z – A)',
      sortPopular: 'Most Popular',
      clearFilters: (count) => `Clear Filters (${count})`,
      filterSize: 'Size',
      filterFit: 'Fit',
      filterFabric: 'Fabric',
      filterColorFamily: 'Color Family',
      filterColorPattern: 'Color Pattern',
      filterPrinting: 'Printing Method',
      manageImagesBtn: 'Manage / Add Product Photos',
      noProductsFound: 'No products match these filters.',
      noProductsHint: 'Try clearing size, color, or fabric filters.',
      backToHome: '← Back to Home',
      colorsCount: (n) => `${n} color variants`,
      managerTitle: 'Manage Products & Bulk Image Upload',
      managerSub: 'Batch-upload multiple color variant photos or dynamically add new products.',
      tabBatchUpload: 'Bulk Upload Images',
      tabAddProduct: 'Add New Product',
      selectTargetProduct: 'Target Product',
      uploadMultipleTitle: 'Select or Drag Multiple Images at Once',
      uploadMultipleSub: 'Supports batch upload (PNG, JPG, WEBP).',
      colorNamePlaceholder: 'Color name (e.g. Navy)',
      saveVariantsBtn: 'Save to Product Gallery',
      existingVariants: 'Current Color & Image Variants',
      newProdStyleId: 'Style ID',
      newProdName: 'Product Name',
      newProdCategory: 'Category',
      newProdFabric: 'Primary Fabric',
      newProdFit: 'Fit',
      newProdPattern: 'Color Pattern',
      newProdSizes: 'Available Sizes',
      newProdImages: 'Upload Product Photos (multiple)',
      createProductBtn: 'Add to Catalog',
      customProductsList: 'Your Added Products',
      deleteBtn: 'Delete',
    },
    contactPage: {
      breadcrumbHome: 'Home',
      breadcrumbContact: 'Contact Us',
      title: 'Contact Us',
      subtitle:
        'If you need any information about our custom apparel, fabrics, or bulk orders, feel free to reach out to the Peek Me Apparel team.',
      emailLabel: 'Email:',
      csLabel: 'Customer Service:',
      hoursLabel: 'Operating Hours:',
      hoursItems: ['Monday – Sunday: Open 24 Hours', 'Fast response via WhatsApp & Email'],
      instagramLabel: 'Instagram:',
      helperGreetingPrefix: 'Hello! The',
      helperBrand: 'Peek Me Apparel',
      helperQuestion: 'team is ready to help. Pick a quick topic below:',
      helperBtnFaq: 'Questions About Peek Me Apparel',
      helperBtnFeedback: 'Product & Service Feedback',
      helperBtnStudio: 'Browse Color Catalog',
      cityLabel: 'BANDUNG',
      storeName: 'Peek Me Apparel Store & Workshop',
      openInMaps: 'Open in Maps',
      directionsBtn: 'Get Directions',
      formTitle: 'Send a Direct Message',
      formSub: 'Share your details and send directly through WhatsApp or our official Email.',
      formName: 'Name / Brand',
      formNamePlaceholder: 'e.g. Raka / Bandung Community',
      formTopic: 'Topic',
      formTopics: ['Fabric & Product Consultation', 'Custom Order (Min. 36 pcs / 3 Doz)', 'Corporate & Company Order', 'Feedback & Suggestions'],
      formMessage: 'Message',
      formMessagePlaceholder: 'Share product type, estimated quantity, timeline, or feedback...',
      formSendWa: 'Send via WhatsApp →',
      formSendEmail: 'Send via Email',
      backToHome: '← Back to Home',
      waFaqText: 'Hi Peek Me Apparel, I have a question about custom products and fabric options.',
      waFeedbackText: 'Hi Peek Me Apparel, I would like to share feedback about your products or service.',
    },
    aboutPage: {
      breadcrumbHome: 'Home',
      breadcrumbAbout: 'About Us',
      heroTitle: 'About Us',
      heroSubtitle:
        'More than a merchandise workshop — we guide you through fabrics, thickness, colors, and printing methods before production begins.',
      introLead:
        'Peek Me Apparel is a Bandung-based custom apparel brand and workshop specializing in T-Shirts, Polo Shirts, Jackets & Hoodies, Caps & Hats, Aprons, and fabric Tote Bags crafted with transparent quality standards.',
      introDetail:
        'We are not just a place to produce merchandise — we aim to be a reliable advisor for every customer. Explore our core fabrics (Cotton Combed 20s / 24s / 30s, CVC, and Cotton Fleece), read recommendations for each product type, browse our 100-shade real Color Catalog, and consult directly via WhatsApp with 6 printing options.',
      facilityKicker: 'Peek Me Apparel',
      facilityTitle: 'Production & Printing Process',
      facilitySub:
        'We offer 6 proven printing options — DTF Printing, Printing Sablon, Sublim, Print Rubber, Print Plastisol, and Print Discharge — tailored for diverse fabrics and artwork.',
      sablonTitle: 'Printing Sablon (Screen Print)',
      sablonTag: 'Classic & Durable',
      sablonDesc:
        'Precision silkscreen printing using professional inks for bold solid colors, lasting durability, and high efficiency on community or brand runs.',
      dtfTitle: 'DTF Printing',
      dtfTag: 'Sharp Full-Color Detail',
      dtfDesc:
        'Modern Direct-to-Film transfers that reproduce complex full-color graphics, gradients, and fine details cleanly on Cotton Combed, CVC, and Cotton Fleece — ideal from corporate pieces to bulk orders.',
      thicknessKicker: 'Fabric Thickness Guide (Cotton Combed)',
      thicknessItems: [
        {
          code: '20s',
          label: 'Thick & Structured',
          desc: 'Dense knit with a boxy drape — ideal for oversize tees and streetwear.',
        },
        {
          code: '24s',
          label: 'Balanced Midweight',
          desc: 'Our most versatile everyday balance between thickness and breathability.',
        },
        {
          code: '30s',
          label: 'Light & Breathable',
          desc: 'Soft, lightweight, and moisture-friendly — great for tropical weather and events.',
        },
      ],
      storyTitle: 'Story Behind the Brand',
      storyParagraphs: [
        'The name "Peek Me" represents looking closer at what matters. The pair of eyes nested inside the "ee" of our wordmark stands for our obsession with inspecting every detail — fabric weave, thickness, color accuracy, stitching, and print clarity — before a garment reaches your hands.',
        'The warm gold hanger line arching over our wordmark symbolizes our commitment to wardrobe-ready results for local fashion labels, corporate uniforms, community merchandise, and hospitality teams.',
        'We believe great apparel starts with honest guidance. That is why Peek Me Apparel brings together a full product showcase (T-Shirt, Polo Shirt, Jacket & Hoodie, Jersey, Caps & Hat, Apron, Tote Bag, Pouch & Bag, Accessories), clear Cotton Combed (20s, 24s, 30s), CVC, and Cotton Fleece education, and a 100-shade real Color Catalog in one place.',
        'Our obsidian black and warm gold palette reflects straightforward quality, timeless presentation, and responsive 24-hour support from Bandung to all of Indonesia.',
      ],
      labelCardTitle: 'Official Label & Packaging System',
      labelCardQuote:
        '"We hope you enjoy your purchase. All of our products are crafted with an obsessive attention to details."',
      labelCardMeta: '100% Cotton Care Label • Woven Size & Brand Tag • Made in Indonesia',
      labelCardBtn: 'View Label Spec Sheet (PDF)',
      visionTitle: 'Our Vision',
      visionText:
        'To become Indonesia’s most trusted custom apparel partner and fabric education hub—empowering brands, communities, and businesses to produce confidently with the right materials.',
      missionTitle: 'Our Mission',
      missionItems: [
        'Deliver a complete custom apparel lineup — T-Shirts, Polo Shirts, Jackets & Hoodies, Jerseys, Caps & Hats, Aprons, Tote Bags, Pouches & Bags, and Accessories — finished with reliable printing.',
        'Educate every customer transparently on core fabrics (Cotton Combed, CVC, Cotton Fleece), thickness options (20s, 24s, 30s), and ideal product pairings.',
        'Provide an effortless, clear shopping and consultation experience through our product showcase and real fabric Color Catalog.',
        'Support emerging local brands, communities, and business owners across Indonesia with friendly guidance and consistent production quality.',
      ],
      ctaCatalog: 'Browse Shop Catalog →',
      ctaStudio: 'Browse Color Catalog',
      ctaContact: 'Contact Us',
      backToHome: '← Back to Home',
    },
    guidePage: {
      breadcrumbHome: 'Home',
      breadcrumbGuide: 'Fabric Guide',
      heroTitle: 'Fabric & Printing Guide',
      heroSubtitle:
        'Not sure which fabric fits your tees, polos, or hoodies? Learn our 3 core fabrics, 20s/24s/30s thickness differences, and DTF vs Screen Print recommendations made simple.',
      jumpFabrics: '3 Core Fabrics',
      jumpThickness: '20s / 24s / 30s',
      jumpFinder: 'Fabric Finder',
      jumpPrinting: 'DTF vs Screen Print',
      jumpColors: '100-Color Catalog',
      compareKicker: 'MEET OUR CORE FABRICS',
      compareTitle: '3 Curated Fabrics at Peek Me Apparel',
      compareSub: 'Click any fabric card below to inspect real photos, key strengths, and ideal product pairings.',
      realPhotoTab: 'Real Fabric Photo',
      weaveSimTab: 'Macro Weave Texture',
      softnessLabel: 'Softness',
      prosLabel: 'Key Strengths',
      notesLabel: 'Good to Know',
      bestPrintLabel: 'Recommended Printing',
      compositionLabel: 'Composition',
      drapeLabel: 'Drape / Feel',
      shrinkLabel: 'Shrink Resistance',
      fabricDetails: {
        cotton_combed: {
          tagline: 'Soft, breathable & most versatile for custom tees',
          composition: '100% Combed Natural Cotton',
          drape: 'Soft & comfortable against skin',
          shrink: 'Normal (cold wash recommended)',
          softness: 96,
          pros: [
            'Ultra-soft touch and gentle for everyday wear',
            'High sweat absorption for warm climates',
            'Available in 3 weights (20s, 24s, 30s)',
          ],
          note: 'Pick 20s for boxy/oversized tees; choose 24s for balanced everyday wear.',
          bestPrint: 'DTF Printing & Screen Printing both bond crisply.',
          tags: ['T-Shirt', 'Merchandise', 'Daily Wear'],
        },
        cvc: {
          tagline: 'Cotton-rich blend that stays neat & durable',
          composition: 'Cotton-Dominant + Polyester Blend',
          drape: 'Structured & wrinkle-resistant',
          shrink: 'Very low shrinkage',
          softness: 82,
          pros: [
            'Long-lasting durability across frequent washes',
            'Resists wrinkles for uniforms & outdoor use',
            'Color stays consistent over time',
          ],
          note: 'Slightly warmer than Combed 30s, but far more stable and neat for team wear.',
          bestPrint: 'DTF Printing (crisp logos) & Screen Printing (wash-safe).',
          tags: ['Polo Shirt', 'Apron', 'Caps', 'Tote Bag'],
        },
        cotton_fleece: {
          tagline: 'Thick, warm with a soft brushed interior',
          composition: 'Heavyweight Knitted Cotton (Brushed Back)',
          drape: 'Full-bodied, boxy & structured',
          shrink: 'Low with standard care',
          softness: 90,
          pros: [
            'Plush brushed interior keeps you warm',
            'Holds a clean, premium hoodie/jacket shape',
            'Ideal for evenings, travel & AC rooms',
          ],
          note: 'Too warm for harsh midday outdoor heat due to its thick knit.',
          bestPrint: 'DTF Printing & Screen Printing (solid opaque ink).',
          tags: ['Hoodie', 'Jacket', 'Crewneck'],
        },
      },
      thicknessKicker: '20s vs 24s vs 30s',
      thicknessTitle: 'Cotton Combed Thickness Guide',
      thicknessSub: 'Lower number = thicker fabric. Compare visually to choose the exact tee weight you want.',
      thicknessRows: [
        {
          code: '20s',
          gsm: '±190–200 gsm',
          badge: 'Thickest',
          thicknessPct: 92,
          coolPct: 68,
          bestFor: 'Oversized tees, streetwear, local brands & non-sheer light colors.',
          feel: 'Dense, substantial, and holds a boxy silhouette.',
        },
        {
          code: '24s',
          gsm: '±170–185 gsm',
          badge: 'Most Popular',
          thicknessPct: 74,
          coolPct: 84,
          bestFor: 'Daily wear, community merch, team shirts & all-around custom orders.',
          feel: 'Ideal middle ground: not too thin, still breathable all day.',
        },
        {
          code: '30s',
          gsm: '±140–160 gsm',
          badge: 'Lightest',
          thicknessPct: 54,
          coolPct: 96,
          bestFor: 'Outdoor events, hot weather, promo shirts & lightweight drape.',
          feel: 'Airy, smooth, and fast to absorb sweat.',
        },
      ],
      finderKicker: 'INTERACTIVE FABRIC FINDER',
      finderTitle: 'Not Sure? Get an Instant Recommendation',
      finderSub: 'Pick your product type and top priority — we match the best fabric and print method.',
      finderStep1: '1. Select Product Type',
      finderStep2: '2. Your Main Priority',
      priorities: [
        { id: 'cool', label: 'Cool & Breathable', sub: 'Best comfort for daily wear' },
        { id: 'thick', label: 'Thick & Structured', sub: 'Premium boxy feel' },
        { id: 'neat', label: 'Neat & Durable', sub: 'Wrinkle-resistant & wash-safe' },
      ],
      resultLabel: 'BEST MATCH FOR YOU',
      resultFabricLabel: 'Recommended Fabric',
      resultPrintLabel: 'Printing Suggestion',
      resultReasonLabel: 'Why It Fits',
      resultCtaStudio: 'Consult Fabric via WA →',
      resultCtaShop: 'View in Shop Catalog',
      printKicker: 'PRINTING COMPARISON',
      printTitle: '6 Printing Methods at Peek Me Apparel',
      printSub:
        'Pick the best printing technique based on order size, fabric, and hand-feel — from DTF, Screen Print, Sublim, Rubber, Plastisol, to Discharge.',
      printSpecs: {
        bestQty: 'Best Order Size',
        colorDetail: 'Colors & Gradients',
        feel: 'Finish Character',
        idealFor: 'Best For',
      },
      sablonInfo: {
        bestQty: 'Medium – Bulk (36 pcs / 3 doz and up)',
        colorDetail: 'Solid spot colors (1–4 colors)',
        feel: 'Classic ink bond, extra durable',
        idealFor: 'Community logos, uniforms, event tees & large runs',
      },
      dtfInfo: {
        bestQty: 'Minimum order 36 pcs (3 dozen) – bulk runs',
        colorDetail: 'Full color, gradients & fine detail',
        feel: 'Crisp precision, flexible & vibrant',
        idealFor: 'Detailed illustrations, photos, gradients & vibrant artwork',
      },
      extraPrintMethods: [
        {
          id: 'sublim',
          title: 'Sublim',
          tag: 'Seamless & Full Color',
          bestQty: 'Minimum order 36 pcs (3 dozen) – bulk runs',
          colorDetail: 'Sharp full-color, photo & all-over artwork',
          feel: 'Infused into fibers with zero raised texture',
          idealFor: 'Light-colored / poly-rich / CVC items, activewear & bright merch',
        },
        {
          id: 'rubber',
          title: 'Print Rubber',
          tag: 'Elastic & Popular',
          bestQty: 'Medium – Bulk (36 pcs / 3 doz and up)',
          colorDetail: 'Vibrant opaque solids on dark or light garments',
          feel: 'Stretchy, smooth & crack-resistant under normal wear',
          idealFor: 'Brand tees, community events & Cotton Combed / Fleece orders',
        },
        {
          id: 'plastisol',
          title: 'Print Plastisol',
          tag: 'Crisp & Brand Standard',
          bestQty: 'Medium – Bulk (36 pcs / 3 doz and up)',
          colorDetail: 'Razor-sharp detail, rich hues & halftone support',
          feel: 'Slightly raised, durable & bold on dark shirts',
          idealFor: 'Streetwear brands, complex graphics & opaque dark-garment prints',
        },
        {
          id: 'discharge',
          title: 'Print Discharge',
          tag: 'Ultra-Soft & Breathable',
          bestQty: 'Medium – Bulk (36 pcs / 3 doz and up)',
          colorDetail: 'Natural/vintage matte tones blended into fabric',
          feel: 'Almost weightless hand-feel & breathable across the chest',
          idealFor: 'Dark Cotton Combed tees (black/navy/maroon) needing soft feel',
        },
      ],
      careKicker: 'QUICK CARE GUIDE',
      careTitle: 'Keep Fabrics & Prints Looking Fresh',
      careTips: [
        {
          title: 'Turn Inside Out',
          desc: 'Wash and air-dry garments inside out to preserve color richness and print edges.',
        },
        {
          title: 'Cold Wash Only',
          desc: 'Avoid hot water and bleach to protect Cotton Combed, CVC, and Cotton Fleece fibers.',
        },
        {
          title: 'Iron on Reverse',
          desc: 'Iron from the inside and never press directly onto DTF or screen-printed graphics.',
        },
      ],
      ctaTitle: 'Found Your Ideal Fabric?',
      ctaSub: 'Explore our fabric & color cards or chat with our 24-hour team for free guidance.',
      ctaWa: 'Free Consultation via WhatsApp',
      backToHome: '← Back to Home',
    },
    faqPage: {
      breadcrumbHome: 'Home',
      breadcrumbFaq: 'FAQ',
      heroTitle: 'Frequently Asked Questions',
      heroSubtitle:
        'Everything you need to know before ordering custom apparel — from minimum quantities, fabric selection, printing methods, pricing, shipping, to quality guarantees from Peek Me Apparel.',
      searchPlaceholder: 'Search questions (e.g. 36 pcs, 3 doz, 24s, DTF, deposit, warranty)...',
      clearSearch: 'Clear',
      allCategoryLabel: 'All',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      resultCount: (shown, total) => `Showing ${shown} of ${total} questions`,
      emptyTitle: 'No matching questions found',
      emptySub: 'Try another keyword or reach out directly to our 24-hour WhatsApp team.',
      tipLabel: 'Peek Me Team Note',
      highlights: [
        { value: '36 pcs', label: 'Minimum Order (3 Dozen)' },
        { value: '6 Options', label: 'Printing Methods' },
        { value: '3 Fabrics', label: 'Combed • CVC • Fleece' },
        { value: '24 Hours', label: 'Bandung WhatsApp Support' },
      ],
      categories: [
        { id: 'order', label: 'Orders & Pricing' },
        { id: 'fabric', label: 'Fabrics & Weight' },
        { id: 'printing', label: 'Printing & Artwork' },
        { id: 'production', label: 'Production & Shipping' },
        { id: 'warranty', label: 'Quality & Warranty' },
      ],
      items: [
        // Orders & Pricing
        {
          id: 'moq',
          category: 'order',
          q: 'What is the minimum order at Peek Me Apparel?',
          a: 'The minimum order at Peek Me Apparel is 36 pcs (3 dozen) for all orders — whether for brands, communities, events, or corporate teams.',
          tip: 'You can freely mix sizes (XS to 5XL depending on product) within your 36-pc minimum order.',
        },
        {
          id: 'mix-size-color',
          category: 'order',
          q: 'Can I mix sizes and colors within a single 36-pc (3-dozen) order?',
          a: 'Yes, you can freely mix sizes (XS up to 5XL depending on the garment). Mixing fabric colors is also possible as long as the artwork and print dimensions remain identical — please confirm fabric color stock with our team on WhatsApp first.',
        },
        {
          id: 'pricing',
          category: 'order',
          q: 'Why isn’t there one fixed price listed for custom items?',
          a: 'Custom apparel pricing depends on the product type, fabric & weight (Cotton Combed 20s/24s/30s, CVC, or Cotton Fleece), quantity, printing method (DTF Printing or Printing Sablon), and the size/number of print placements. Larger runs enjoy a lower unit price.',
          tip: 'Send your product type + fabric choice + estimated qty + artwork for a transparent quote with no hidden fees.',
        },
        {
          id: 'payment-dp',
          category: 'order',
          q: 'How does payment work? Full payment upfront or deposit?',
          a: 'You do not need to pay in full upfront for custom runs. A deposit (DP) confirms your production slot after final specs and digital mockup approval. The remaining balance is settled after production and QC photos are confirmed, prior to shipment.',
        },
        {
          id: 'sample-vs-mockup',
          category: 'order',
          q: 'Can I review a digital mockup before bulk production?',
          a: 'Definitely. We always send a digital mockup for your approval before printing to prevent placement, spelling, or color errors.',
        },
        {
          id: 'custom-label',
          category: 'order',
          q: 'Can I add my own custom brand neck labels or hang tags?',
          a: 'Yes. Peek Me Apparel supports local brands, communities, and corporates looking for retail-ready finishing with custom size labels, care labels, and hang tags. Chat with our admin for tag specifications and minimum quantities.',
        },
        // Fabrics & Weight
        {
          id: 'fabric-options',
          category: 'fabric',
          q: 'Which fabric types does Peek Me Apparel offer?',
          a: 'We focus strictly on 3 proven core fabrics: Cotton Combed (100% combed cotton in 20s, 24s, & 30s), CVC (cotton-rich polyester blend that stays neat and resists shrinking), and Cotton Fleece (thick brushed interior for hoodies and jackets).',
        },
        {
          id: 'combed-thickness',
          category: 'fabric',
          q: 'What is the difference between Cotton Combed 20s, 24s, and 30s?',
          a: 'Simple rule: lower number = thicker fabric. 20s is the thickest and most structured (great for oversized/streetwear tees). 24s is the balanced mid-weight favorite for daily wear and merch. 30s is the lightest and most breathable for hot weather or outdoor events.',
          tip: 'Try the interactive Fabric Finder on our Fabric Guide page if you are still deciding.',
        },
        {
          id: 'light-color-sheer',
          category: 'fabric',
          q: 'Are white or light-colored shirts see-through?',
          a: 'On lightweight Cotton Combed 30s, crisp white can appear slightly translucent compared to darker shades. If you want non-sheer light colors, we strongly recommend stepping up to Cotton Combed 24s or 20s.',
        },
        {
          id: 'color-accuracy',
          category: 'fabric',
          q: 'Will the real fabric color look 100% identical to my screen?',
          a: 'Our 20-color catalog closely reflects actual dye shades, though a slight 5–10% variance may occur due to screen calibration and lighting. If your brand requires strict color accuracy, ask our admin for real fabric photos or videos.',
        },
        {
          id: 'size-chart',
          category: 'fabric',
          q: 'Do you carry extended sizes (2XL–5XL) and how should I pick my size?',
          a: 'Selected items like T-Shirts and Hoodies go up to 5XL depending on the fit. Always request the latest size chart before confirming production because Regular Fit, Classic Fit, and Oversize cuts measure differently.',
          tip: 'Measure a favorite garment laid flat (chest width × body length) for the most reliable sizing.',
        },
        // Printing & Artwork
        {
          id: 'printing-methods',
          category: 'printing',
          q: 'Which printing methods are available and how do I choose?',
          a: 'We offer 6 printing options: (1) DTF Printing for sharp full-color gradients & fine detail, (2) Printing Sablon for classic solid runs, (3) Sublim for texture-free prints on light/CVC items, (4) Print Rubber for stretchy opaque prints on light or dark garments, (5) Print Plastisol for ultra-crisp brand-standard detail, and (6) Print Discharge for ultra-soft breathable prints on dark Cotton Combed.',
        },
        {
          id: 'print-durability',
          category: 'printing',
          q: 'Will DTF Printing or Screen Printing crack or peel over time?',
          a: 'Both hold up very well when cared for properly. Durability relies on proper heat-press/curing calibration at our workshop plus gentle washing habits (inside-out, cold water, no direct ironing on prints).',
        },
        {
          id: 'file-format',
          category: 'printing',
          q: 'What artwork file format gives the sharpest print?',
          a: 'Transparent PNG, vector SVG, or high-resolution PDF files (at least 300 DPI) are ideal. Avoid low-resolution social media screenshots as they blur fine edges.',
        },
        {
          id: 'no-design-yet',
          category: 'printing',
          q: 'What if I only have a rough sketch or low-resolution logo?',
          a: 'No problem at all. Send your reference image or idea directly to our team on WhatsApp so we can help prepare the right layout and advise on fabric and printing.',
        },
        {
          id: 'send-wa-mockup',
          category: 'printing',
          q: 'How do I send my design and order details to WhatsApp?',
          a: 'Pick your product in the Shop or shade in the Color Catalog, click the WhatsApp button, and attach your design file directly inside the chat.',
        },
        {
          id: 'print-areas',
          category: 'printing',
          q: 'Which print placement areas are supported?',
          a: 'Depending on the product: T-Shirts, Polo Shirts, Jerseys, Hoodies, and Crewnecks support Left Chest Logo, Center Chest, and Back Print. Caps & Hats, Aprons, Tote Bags, Pouches & Duffel Bags, and Bandanas focus on the Front Panel / main print area for balanced proportions.',
        },
        // Production & Shipping
        {
          id: 'lead-time',
          category: 'production',
          q: 'How long does production take before dispatch?',
          a: 'Typical turnaround ranges from a few business days to roughly 1–2 working weeks depending on queue volume, order size, product type, and print method. Please share any event deadline right at the start.',
        },
        {
          id: 'rush-order',
          category: 'production',
          q: 'I have an urgent event deadline. Do you accept rush orders?',
          a: 'It depends on our current production queue, order volume, and fabric stock. We are always upfront about feasibility — if we can hit your date reliably we will expedite it, and if not we will let you know immediately so your event stays safe.',
        },
        {
          id: 'order-flow',
          category: 'production',
          q: 'What does the step-by-step order process look like?',
          a: 'Five simple steps: (1) Pick products & fabric shades from our Shop or Color Catalog, (2) Send specs to WhatsApp for stock check, quote & timeline, (3) Approve the final mockup & pay the deposit, (4) Production & Quality Control (QC), (5) Final balance payment & delivery.',
        },
        {
          id: 'shipping',
          category: 'production',
          q: 'Do you ship outside Bandung or allow workshop pickup?',
          a: 'Yes, we ship nationwide across Indonesia using trusted couriers (cargo options available for heavy bulk orders). Local Bandung customers can also coordinate pickup or visit our workshop at Jl. BKR No.145, Cigereleng, Kec. Regol, Kota Bandung.',
        },
        {
          id: 'hours-24',
          category: 'production',
          q: 'What are your operating hours for consultations?',
          a: 'Our WhatsApp (0838-3591-8777) and Email (peekmeapparel@gmail.com) support are open 24 Hours, Monday through Sunday — message us anytime an idea or urgent inquiry comes up.',
        },
        // Quality & Warranty
        {
          id: 'qc-warranty',
          category: 'warranty',
          q: 'What happens if my order arrives with a print defect or wrong size caused by production?',
          a: 'Every batch passes Quality Control before shipping. If a manufacturing mistake still slips through (excluding misuse or buyer-submitted errors), contact us with an unboxing video and clear photos within 2×24 hours of delivery so we can resolve or replace it.',
        },
        {
          id: 'revision-after-production',
          category: 'warranty',
          q: 'Can I edit sizes, colors, or artwork after production starts?',
          a: 'Changes are welcome anytime before final mockup approval and fabric cutting. Once the deposit is confirmed and production begins, edits can no longer be made to avoid delays and material waste.',
          tip: 'Double-check your size breakdown (e.g. S:2 M:5 L:5), spelling, and color in the WhatsApp recap before approving production.',
        },
        {
          id: 'care-tips',
          category: 'warranty',
          q: 'How should I wash and care for my custom apparel so prints last?',
          a: 'Turn garments inside out before washing and drying, use cold water with mild detergent (no bleach), avoid heavy wringing, and iron from the reverse side — never press a hot iron directly onto DTF Printing or Screen Printing graphics.',
        },
      ],
      ctaKicker: 'STILL HAVE QUESTIONS?',
      ctaTitle: 'Our Peek Me Apparel Team Is Ready 24/7',
      ctaSub:
        'Didn’t find the exact answer you needed or want a quick custom quote? Drop us a message anytime.',
      ctaWa: 'Chat WhatsApp Admin →',
      ctaGuide: 'Read Fabric Guide',
      ctaStudio: 'Browse Color Catalog',
      backToHome: '← Back to Home',
      waConsultText:
        'Hi Peek Me Apparel, I read the FAQ page and still have a question about a custom order.',
    },
  },
};

export function translateFinishingLabel(value: string, lang: Lang): string {
  if (lang === 'en' && value === 'Printing Sablon') {
    return 'Printing Sablon (Screen Print)';
  }
  return value;
}
