export const WA_NUMBER = '6283835918777';
export const WA_DISPLAY = '0838-3591-8777';
export const CONTACT_EMAIL = 'peekmeapparel@gmail.com';
export const INSTAGRAM_URL =
  'https://www.instagram.com/peekmeapparel?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==';
export const CONTACT_ADDRESS =
  'Jl. BKR No.145, Cigereleng, Kec. Regol, Kota Bandung, Jawa Barat 40253';
export const CONTACT_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Jl.+BKR+No.145,+Cigereleng,+Kec.+Regol,+Kota+Bandung,+Jawa+Barat+40253&t=&z=16&ie=UTF8&iwloc=&output=embed';
export const CONTACT_MAPS_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=Jl.+BKR+No.145,+Cigereleng,+Kec.+Regol,+Kota+Bandung,+Jawa+Barat+40253';
export const CONTACT_MAPS_DIR_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Jl.+BKR+No.145,+Cigereleng,+Kec.+Regol,+Kota+Bandung,+Jawa+Barat+40253';
export const BRAND_LOGO_KEY = 'logo';
export const BRAND_LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-10_at_10.11.53_441b7aa8.jpeg';
export const PRINTING_SABLON_IMG = '/assets/aistudio/image_8278e1ba.png';
export const PRINTING_DTF_IMG = '/assets/aistudio/Custom_DTF_Prints_bei_Adesivedesign_e90582bd.jfif';
export const BRAND_LABEL_PDF_URL = '/assets/aistudio/LABEL_5ca7b474.pdf';
export const FABRIC_COMBED_IMG =
  '/assets/aistudio/300g_Combed_Cotton_Long_Sleeve_Basic_T-Shirt_-_S__Gray_43a0846c.jfif';
export const FABRIC_COMBED_HEAVY_IMG =
  '/assets/aistudio/Jual_HAENHA_Kaos_Oversized_Heavyweight_Limitless_Cotton_Combed_16S___Shopee_Indonesia_2951e858.jfif';
export const FABRIC_CVC_IMG =
  '/assets/aistudio/Navy_Blue_CVC_FR_Twill_Fabric_a50e45f2.jfif';
export const FABRIC_FLEECE_IMG =
  '/assets/aistudio/Siro_Micromodal_Sweatshirt_Fleece_-_Etsy_183c0d33.jfif';

export interface CatalogCarouselItem {
  id: string;
  imageUrl: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  category: string;
  categoryEn: string;
  isFullBleed?: boolean;
}

export const catalogCarouselItems: CatalogCarouselItem[] = [
  {
    id: 'feed-hoodie-rd',
    imageUrl: '/assets/catalog/Design_for_Feeds__22__19e17df9.png',
    title: 'Hoodie Fleece Custom',
    titleEn: 'Custom Fleece Hoodie',
    subtitle: 'Cotton Fleece • Burgundy Maroon',
    subtitleEn: 'Cotton Fleece • Burgundy Maroon',
    category: 'Jaket & Hoodie',
    categoryEn: 'Jackets & Hoodies',
  },
  {
    id: 'feed-cap-24th',
    imageUrl: '/assets/catalog/Design_for_Feeds__21__3ed88db3.png',
    title: 'Caps & Hat Custom',
    titleEn: 'Custom Caps & Hat',
    subtitle: 'CVC Twill • Two-Tone White & Green',
    subtitleEn: 'CVC Twill • Two-Tone White & Green',
    category: 'Caps & Hat',
    categoryEn: 'Caps & Hat',
  },
  {
    id: 'feed-totebag-99',
    imageUrl: '/assets/catalog/Design_for_Feeds__20__8f7530d6.png',
    title: 'Tote Bag Kanvas Custom',
    titleEn: 'Custom Canvas Tote Bag',
    subtitle: 'Kanvas / CVC • Natural Cream',
    subtitleEn: 'Canvas / CVC • Natural Cream',
    category: 'Tote Bag',
    categoryEn: 'Tote Bag',
  },
  {
    id: 'feed-crewneck-ion',
    imageUrl: '/assets/catalog/Design_for_Feeds__19__dcaafb77.png',
    title: 'Crewneck Tie-Dye Custom',
    titleEn: 'Custom Tie-Dye Crewneck',
    subtitle: 'Cotton Fleece • Blue Tie-Dye',
    subtitleEn: 'Cotton Fleece • Blue Tie-Dye',
    category: 'Jaket & Hoodie',
    categoryEn: 'Jackets & Hoodies',
  },
  {
    id: 'feed-tshirt-black',
    imageUrl: '/assets/catalog/Design_for_Feeds__18__3788598e.png',
    title: 'T-Shirt Basic Custom',
    titleEn: 'Custom Basic T-Shirt',
    subtitle: 'Cotton Combed • Jet Black',
    subtitleEn: 'Cotton Combed • Jet Black',
    category: 'T-Shirt',
    categoryEn: 'T-Shirt',
  },
  {
    id: 'feed-polo-anakkopi',
    imageUrl: '/assets/catalog/Design_for_Feeds__17__26e2787c.png',
    title: 'Polo Shirt Corporate',
    titleEn: 'Corporate Polo Shirt',
    subtitle: 'CVC Pique • Red & White Collar',
    subtitleEn: 'CVC Pique • Red & White Collar',
    category: 'Polo Shirt',
    categoryEn: 'Polo Shirt',
  },
  {
    id: 'feed-apron-tjokin',
    imageUrl: '/assets/catalog/Design_for_Feeds__23__c6b632fe.png',
    title: 'Apron Barista / Kitchen',
    titleEn: 'Barista / Kitchen Apron',
    subtitle: 'CVC / Kanvas • Jet Black',
    subtitleEn: 'CVC / Canvas • Jet Black',
    category: 'Apron',
    categoryEn: 'Apron',
    isFullBleed: true,
  },
  {
    id: 'feed-pouch-rumah123',
    imageUrl: '/assets/catalog/Design_for_Feeds__24__5fa09e62.png',
    title: 'Pouch Zipper Custom',
    titleEn: 'Custom Zipper Pouch',
    subtitle: 'CVC / Kanvas • Navy',
    subtitleEn: 'CVC / Canvas • Navy',
    category: 'Pouch & Tas',
    categoryEn: 'Pouch & Bag',
  },
  {
    id: 'feed-jersey-padel',
    imageUrl: '/assets/catalog/Design_for_Feeds__23__9db87f1a.png',
    title: 'Jersey Sublim Main Padel',
    titleEn: 'Main Padel Sublim Jersey',
    subtitle: 'Full Sublim • Hitam & Hijau',
    subtitleEn: 'Full Sublim • Black & Green',
    category: 'Jersey',
    categoryEn: 'Jersey',
  },
  {
    id: 'feed-crop-cream',
    imageUrl: '/assets/catalog/Design_for_Feeds__22__6198b763.png',
    title: 'Crop T-Shirt Cream',
    titleEn: 'Cream Crop T-Shirt',
    subtitle: 'Cotton Combed • Cream',
    subtitleEn: 'Cotton Combed • Cream',
    category: 'T-Shirt',
    categoryEn: 'T-Shirt',
  },
  {
    id: 'feed-crop-skyblue',
    imageUrl: '/assets/catalog/Design_for_Feeds__21__91cf9a5f.png',
    title: 'Crop T-Shirt Biru Muda',
    titleEn: 'Sky Blue Crop T-Shirt',
    subtitle: 'Cotton Combed • Sky Blue',
    subtitleEn: 'Cotton Combed • Sky Blue',
    category: 'T-Shirt',
    categoryEn: 'T-Shirt',
  },
  {
    id: 'feed-hoodie-white',
    imageUrl: '/assets/catalog/Design_for_Feeds__20__72206636.png',
    title: 'Hoodie Fleece Polos',
    titleEn: 'Basic Fleece Hoodie',
    subtitle: 'Cotton Fleece • Putih',
    subtitleEn: 'Cotton Fleece • White',
    category: 'Jaket & Hoodie',
    categoryEn: 'Jackets & Hoodies',
  },
  {
    id: 'feed-pouch-99group',
    imageUrl: '/assets/catalog/Design_for_Feeds__19__06261a4c.png',
    title: 'Pouch Travel 99 Group',
    titleEn: '99 Group Travel Pouch',
    subtitle: 'CVC / Kanvas • Royal Blue',
    subtitleEn: 'CVC / Canvas • Royal Blue',
    category: 'Pouch & Tas',
    categoryEn: 'Pouch & Bag',
  },
  {
    id: 'feed-tiedye-green',
    imageUrl: '/assets/catalog/Design_for_Feeds__18__3ad0a034.png',
    title: 'T-Shirt Tie-Dye Hijau',
    titleEn: 'Green Tie-Dye T-Shirt',
    subtitle: 'Cotton Combed • Hijau & Cream',
    subtitleEn: 'Cotton Combed • Green & Cream',
    category: 'T-Shirt',
    categoryEn: 'T-Shirt',
  },
  {
    id: 'feed-crop-tiedye-blue',
    imageUrl: '/assets/catalog/Design_for_Feeds__17__fdb059c9.png',
    title: 'Crop T-Shirt Tie-Dye Biru',
    titleEn: 'Blue Tie-Dye Crop T-Shirt',
    subtitle: 'Cotton Combed • Biru Tie-Dye',
    subtitleEn: 'Cotton Combed • Blue Tie-Dye',
    category: 'T-Shirt',
    categoryEn: 'T-Shirt',
  },
];

export type ColorSheetCategory = 'combed' | 'fleece' | 'cvc' | 'pique';

export interface FabricColorSheet {
  id: string;
  category: ColorSheetCategory;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  rangeLabel: string;
  specLabel: string;
  imageUrl: string;
}

export interface FabricColorEntry {
  id: string;
  category: ColorSheetCategory;
  code: string;
  name: string;
  hex: string;
  spec: string;
  tone: ColorTone;
}

export const fabricColorSheetTabs: Array<{
  id: 'all' | ColorSheetCategory;
  labelId: string;
  labelEn: string;
}> = [
  { id: 'all', labelId: 'Semua Katalog (5)', labelEn: 'All Sheets (5)' },
  { id: 'combed', labelId: 'Cotton Combed & Carded (46)', labelEn: 'Cotton Combed & Carded (46)' },
  { id: 'fleece', labelId: 'Cotton Fleece (13)', labelEn: 'Cotton Fleece (13)' },
  { id: 'cvc', labelId: 'CVC (17)', labelEn: 'CVC (17)' },
  { id: 'pique', labelId: 'CVC Lacoste Pique (24)', labelEn: 'CVC Lacoste Pique (24)' },
];

export const fabricColorSheets: FabricColorSheet[] = [
  {
    id: 'sheet-combed-1',
    category: 'combed',
    title: 'Cotton Combed & Carded — Hal. 1',
    titleEn: 'Cotton Combed & Carded — Page 1',
    subtitle: 'Putih, Netral, Abu, Biru, Tosca, Hijau & Butter',
    subtitleEn: 'White, Neutral, Grey, Blue, Teal, Green & Butter',
    rangeLabel: '01 – 30',
    specLabel: 'CM 24S / CD',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_0070d387e3bfb2ed_07c1224f.jpeg',
  },
  {
    id: 'sheet-combed-2',
    category: 'combed',
    title: 'Cotton Combed & Carded — Hal. 2',
    titleEn: 'Cotton Combed & Carded — Page 2',
    subtitle: 'Kuning, Mustard, Almond, Oranye, Merah, Maroon & Mauve',
    subtitleEn: 'Yellow, Mustard, Almond, Orange, Red, Maroon & Mauve',
    rangeLabel: '31 – 46',
    specLabel: 'CM 24S / CD',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_29338b1fb3ef7ea0_7d954ea5.jpeg',
  },
  {
    id: 'sheet-fleece',
    category: 'fleece',
    title: 'Cotton Fleece',
    titleEn: 'Cotton Fleece',
    subtitle: 'Pilihan warna solid & misty untuk hoodie, crewneck & jaket',
    subtitleEn: 'Solid & misty shades for hoodies, crewnecks & jackets',
    rangeLabel: '01 – 13',
    specLabel: '280 – 300 gsm [FLC]',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_30d9c9c6d89765eb_060e645e.jpeg',
  },
  {
    id: 'sheet-cvc',
    category: 'cvc',
    title: 'CVC / Chief Value Cotton',
    titleEn: 'CVC / Chief Value Cotton',
    subtitle: 'Koleksi warna misty & two-tone / three-tone CVC',
    subtitleEn: 'Misty, two-tone & three-tone CVC collection',
    rangeLabel: '01 – 17',
    specLabel: '30S',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_53866985342a4158_8c08619d.jpeg',
  },
  {
    id: 'sheet-pique',
    category: 'pique',
    title: 'CVC Lacoste Pique',
    titleEn: 'CVC Lacoste Pique',
    subtitle: 'Tekstur rajut pique untuk polo shirt & seragam corporate',
    subtitleEn: 'Pique knit texture for polo shirts & corporate uniforms',
    rangeLabel: '01 – 24',
    specLabel: '24S',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_158bde469983e36f_713b382b.jpeg',
  },
];

export const fabricColorCatalog: FabricColorEntry[] = [
  // Cotton Combed & Carded (01–30)
  { id: 'cc-01', category: 'combed', code: '01', name: 'Putih Natural', hex: '#f2f0f6', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-02', category: 'combed', code: '02', name: 'Putih Bluish', hex: '#e5e8f4', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-03', category: 'combed', code: '03', name: 'Off White', hex: '#f4f4ef', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-04', category: 'combed', code: '04', name: 'Cream', hex: '#f1e1ca', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-05', category: 'combed', code: '05', name: 'Latte', hex: '#d7bda6', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-06', category: 'combed', code: '06', name: 'Abu Sedang', hex: '#a2a2a7', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-07', category: 'combed', code: '07', name: 'Abu', hex: '#acacb1', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-08', category: 'combed', code: '08', name: 'Misty M71', hex: '#a7a7af', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-09', category: 'combed', code: '09', name: 'Abu Tua', hex: '#454549', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-10', category: 'combed', code: '10', name: 'Hitam Pekat', hex: '#131416', spec: 'CM 24S', tone: 'Netral' },
  { id: 'cc-11', category: 'combed', code: '11', name: 'Mineral Blue', hex: '#6a8997', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-12', category: 'combed', code: '12', name: 'Steel Blue', hex: '#3e5068', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-13', category: 'combed', code: '13', name: 'Denim Blue', hex: '#445677', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-14', category: 'combed', code: '14', name: 'Royal Blue', hex: '#15398b', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-15', category: 'combed', code: '15', name: 'Blue Sapphire', hex: '#0f437f', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-16', category: 'combed', code: '16', name: 'Navy', hex: '#161c33', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-17', category: 'combed', code: '17', name: 'Turq. Muda', hex: '#6ac4d7', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-18', category: 'combed', code: '18', name: 'Turq. Tua', hex: '#047aa6', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-19', category: 'combed', code: '19', name: 'Tosca', hex: '#0d8a97', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-20', category: 'combed', code: '20', name: 'Teal', hex: '#0d566c', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-21', category: 'combed', code: '21', name: 'Hijau Moss', hex: '#8c8f5d', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-22', category: 'combed', code: '22', name: 'Hijau Pucuk', hex: '#9bb647', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-23', category: 'combed', code: '23', name: 'Mineral Green', hex: '#516d5e', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-24', category: 'combed', code: '24', name: 'Parkia Bean', hex: '#6e7b58', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-25', category: 'combed', code: '25', name: 'Sage Green', hex: '#929c84', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-26', category: 'combed', code: '26', name: 'Burnt Olive', hex: '#574e32', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-27', category: 'combed', code: '27', name: 'Olive', hex: '#434627', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-28', category: 'combed', code: '28', name: 'Hijau Fuji', hex: '#0c8546', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-29', category: 'combed', code: '29', name: 'Hijau Botol', hex: '#10332d', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-30', category: 'combed', code: '30', name: 'Butter', hex: '#f9e9b1', spec: 'CM 24S', tone: 'Muted' },
  // Cotton Combed & Carded (31–46)
  { id: 'cc-31', category: 'combed', code: '31', name: 'Kuning Kenari', hex: '#f7df40', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-32', category: 'combed', code: '32', name: 'Kuning Emas', hex: '#f3b92f', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-33', category: 'combed', code: '33', name: 'Kuning Busuk', hex: '#bf8429', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-34', category: 'combed', code: '34', name: 'Dijon Yellow', hex: '#b38d22', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-35', category: 'combed', code: '35', name: 'Dark Mustard', hex: '#b47019', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-36', category: 'combed', code: '36', name: 'Almond', hex: '#ba814b', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-37', category: 'combed', code: '37', name: 'Cinnamon', hex: '#a25b37', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-38', category: 'combed', code: '38', name: 'Coral Rose', hex: '#e17763', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-39', category: 'combed', code: '39', name: 'Orange', hex: '#f26923', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-40', category: 'combed', code: '40', name: 'Terracotta', hex: '#b34a29', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-41', category: 'combed', code: '41', name: 'Autumn Org', hex: '#a53a15', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-42', category: 'combed', code: '42', name: 'Dusty Pink', hex: '#be777a', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-43', category: 'combed', code: '43', name: 'Mineral Red', hex: '#ae4547', spec: 'CM 24S', tone: 'Muted' },
  { id: 'cc-44', category: 'combed', code: '44', name: 'Merah', hex: '#c81722', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-45', category: 'combed', code: '45', name: 'Maroon', hex: '#671622', spec: 'CM 24S', tone: 'Bold' },
  { id: 'cc-46', category: 'combed', code: '46', name: 'Twilight Mauve', hex: '#91747b', spec: 'CM 24S', tone: 'Muted' },

  // Cotton Fleece (01–13)
  { id: 'fl-01', category: 'fleece', code: '01', name: 'Putih', hex: '#ecebf1', spec: '280–300 gsm [FLC]', tone: 'Netral' },
  { id: 'fl-02', category: 'fleece', code: '02', name: 'CVC Misty M71', hex: '#9b9ba0', spec: '280–300 gsm [FLC]', tone: 'Netral' },
  { id: 'fl-03', category: 'fleece', code: '03', name: 'Dark Grey', hex: '#3f3f43', spec: '280–300 gsm [FLC]', tone: 'Netral' },
  { id: 'fl-04', category: 'fleece', code: '04', name: 'Hitam Pekat', hex: '#121315', spec: '280–300 gsm [FLC]', tone: 'Netral' },
  { id: 'fl-05', category: 'fleece', code: '05', name: 'Beige', hex: '#c6ae90', spec: '280–300 gsm [FLC]', tone: 'Muted' },
  { id: 'fl-06', category: 'fleece', code: '06', name: 'Mustard', hex: '#cd881a', spec: '280–300 gsm [FLC]', tone: 'Bold' },
  { id: 'fl-07', category: 'fleece', code: '07', name: 'Almond', hex: '#a36f48', spec: '280–300 gsm [FLC]', tone: 'Muted' },
  { id: 'fl-08', category: 'fleece', code: '08', name: 'Merah', hex: '#c91822', spec: '280–300 gsm [FLC]', tone: 'Bold' },
  { id: 'fl-09', category: 'fleece', code: '09', name: 'Maroon', hex: '#631522', spec: '280–300 gsm [FLC]', tone: 'Bold' },
  { id: 'fl-10', category: 'fleece', code: '10', name: 'Hijau Botol', hex: '#16312d', spec: '280–300 gsm [FLC]', tone: 'Bold' },
  { id: 'fl-11', category: 'fleece', code: '11', name: 'Hijau Army', hex: '#373825', spec: '280–300 gsm [FLC]', tone: 'Muted' },
  { id: 'fl-12', category: 'fleece', code: '12', name: 'Vallarta Blue', hex: '#1c4b7c', spec: '280–300 gsm [FLC]', tone: 'Bold' },
  { id: 'fl-13', category: 'fleece', code: '13', name: 'Navy', hex: '#161c2f', spec: '280–300 gsm [FLC]', tone: 'Bold' },

  // CVC / Chief Value Cotton (01–17)
  { id: 'cv-01', category: 'cvc', code: '01', name: 'Misty M68', hex: '#b4b5bf', spec: '30S • D', tone: 'Netral' },
  { id: 'cv-02', category: 'cvc', code: '02', name: 'Misty M71', hex: '#9598a5', spec: '30S • D', tone: 'Netral' },
  { id: 'cv-03', category: 'cvc', code: '03', name: 'Hitam 2T', hex: '#100f13', spec: '30S • SP', tone: 'Netral' },
  { id: 'cv-04', category: 'cvc', code: '04', name: 'Biru Muda 2T', hex: '#7ea4cd', spec: '30S • D', tone: 'Muted' },
  { id: 'cv-05', category: 'cvc', code: '05', name: 'Turkis 2T', hex: '#1393c6', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-06', category: 'cvc', code: '06', name: 'Denim 2T', hex: '#3b4e68', spec: '30S • D', tone: 'Muted' },
  { id: 'cv-07', category: 'cvc', code: '07', name: 'Dongker 3T', hex: '#15192d', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-08', category: 'cvc', code: '08', name: 'Sage Green 2T', hex: '#7f8575', spec: '30S • D', tone: 'Muted' },
  { id: 'cv-09', category: 'cvc', code: '09', name: 'Hijau 2T', hex: '#31805f', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-10', category: 'cvc', code: '10', name: 'Tosca 2T', hex: '#107286', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-11', category: 'cvc', code: '11', name: 'Tosca 3T', hex: '#114450', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-12', category: 'cvc', code: '12', name: 'Coklat MD 2T', hex: '#997863', spec: '30S • D', tone: 'Muted' },
  { id: 'cv-13', category: 'cvc', code: '13', name: 'Coklat 2T', hex: '#432f2a', spec: '30S • D', tone: 'Netral' },
  { id: 'cv-14', category: 'cvc', code: '14', name: 'Salem 2T', hex: '#e46257', spec: '30S • D', tone: 'Muted' },
  { id: 'cv-15', category: 'cvc', code: '15', name: 'Merah 2T', hex: '#d31c2e', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-16', category: 'cvc', code: '16', name: 'Merah Ati 2T', hex: '#811526', spec: '30S • D', tone: 'Bold' },
  { id: 'cv-17', category: 'cvc', code: '17', name: 'Maroon 3T', hex: '#540e1a', spec: '30S • M', tone: 'Bold' },

  // CVC Lacoste Pique (01–24)
  { id: 'pq-01', category: 'pique', code: '01', name: 'Putih', hex: '#eeedf2', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-02', category: 'pique', code: '02', name: 'Misty M71', hex: '#a5a5aa', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-03', category: 'pique', code: '03', name: 'Abu Sedang', hex: '#908883', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-04', category: 'pique', code: '04', name: 'Abu Tua', hex: '#454348', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-05', category: 'pique', code: '05', name: 'Hitam 2T', hex: '#2c2c30', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-06', category: 'pique', code: '06', name: 'Hitam Pekat', hex: '#101114', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-07', category: 'pique', code: '07', name: 'Mineral Blue', hex: '#6b8d99', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-08', category: 'pique', code: '08', name: 'Steel Blue', hex: '#435570', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-09', category: 'pique', code: '09', name: 'Benhur', hex: '#11307a', spec: '24S • SP', tone: 'Bold' },
  { id: 'pq-10', category: 'pique', code: '10', name: 'Navy', hex: '#141c30', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-11', category: 'pique', code: '11', name: 'Cream', hex: '#e3cba9', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-12', category: 'pique', code: '12', name: 'Kuning Busuk', hex: '#c3811e', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-13', category: 'pique', code: '13', name: 'Coklat Muda', hex: '#ac7d56', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-14', category: 'pique', code: '14', name: 'Coklat Tua', hex: '#3c2922', spec: '24S • D', tone: 'Netral' },
  { id: 'pq-15', category: 'pique', code: '15', name: 'Tangerine Org', hex: '#ef5a24', spec: '24S • SP', tone: 'Bold' },
  { id: 'pq-16', category: 'pique', code: '16', name: 'Merah', hex: '#c51024', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-17', category: 'pique', code: '17', name: 'Maroon', hex: '#63121e', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-18', category: 'pique', code: '18', name: 'Tosca', hex: '#057481', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-19', category: 'pique', code: '19', name: 'Mineral Green', hex: '#607669', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-20', category: 'pique', code: '20', name: 'Pale Olive', hex: '#95916d', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-21', category: 'pique', code: '21', name: 'Hijau Army', hex: '#434327', spec: '24S • M', tone: 'Muted' },
  { id: 'pq-22', category: 'pique', code: '22', name: 'Hijau Botol', hex: '#16382c', spec: '24S • D', tone: 'Bold' },
  { id: 'pq-23', category: 'pique', code: '23', name: 'Kode 23', hex: '#b56e61', spec: '24S • D', tone: 'Muted' },
  { id: 'pq-24', category: 'pique', code: '24', name: 'Kode 24', hex: '#b0c1ae', spec: '24S • D', tone: 'Muted' },
];

export type Lang = 'id' | 'en';
export type PageView = 'home' | 'shop' | 'guide' | 'faq' | 'about' | 'contact';
export type ProductId = 'jacket' | 'tshirt' | 'totebag' | 'polo' | 'hoodie' | 'cap' | 'apron' | string;
export type WeaveType = 'nylon' | 'jersey' | 'canvas' | 'pique' | 'fleece' | 'twill';
export type FabricType = 'cotton_combed' | 'cvc' | 'cotton_fleece';
export type CottonWeight = '20s' | '24s' | '30s';
export type ColorTone = 'Netral' | 'Muted' | 'Bold';
export type StudioBg = 'light' | 'studio' | 'dark';
export type StudioMode = 'textured' | 'photo';
export type FinishingMethod =
  | 'DTF Printing'
  | 'Printing Sablon'
  | 'Sublim'
  | 'Print Rubber'
  | 'Print Plastisol'
  | 'Print Discharge';
export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | '4XL' | '5XL';
export type FitType = 'Classic Fit' | 'Regular Fit' | 'Oversize' | 'Adjustable';
export type ColorPattern = 'Solid' | 'Two-Tone' | 'Tie-Dye';
export type ColorFamilyId =
  | 'black'
  | 'blue'
  | 'green'
  | 'grey'
  | 'natural'
  | 'orange'
  | 'purple'
  | 'red'
  | 'white'
  | 'yellow';

export interface ProductVariant {
  id: string;
  colorName: string;
  colorHex: string;
  family: ColorFamilyId;
  pattern: ColorPattern;
  imageUrl?: string;
}

export interface ProductItem {
  id: ProductId;
  styleId: string;
  categoryKey:
    | 'jaket_hoodie'
    | 'tshirt'
    | 'jersey'
    | 'totebag'
    | 'pouch'
    | 'polo'
    | 'cap'
    | 'apron'
    | 'aksesoris';
  category: string;
  name: string;
  file: string;
  defaultImageUrl: string;
  portfolio: string;
  portfolioEn: string;
  material: string;
  materialEn: string;
  defaultFabric: FabricType;
  supportedFabrics?: FabricType[];
  printing: string;
  printingMethods: FinishingMethod[];
  minOrder: string;
  minOrderEn: string;
  weave: WeaveType;
  defaultColor: string;
  areas: string[];
  fit: FitType;
  sizes: GarmentSize[];
  colorFamilies: ColorFamilyId[];
  colorPatterns: ColorPattern[];
  popularity: number;
  variants: ProductVariant[];
  isCustom?: boolean;
}

export interface ColorFamilyDef {
  id: ColorFamilyId;
  labelId: string;
  labelEn: string;
  shades: string[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  tone: ColorTone;
}

export interface HeroSlide {
  id: string;
  weave: WeaveType;
  color: string;
  weight: CottonWeight;
  ctaHref: string;
}

export interface FabricSpec {
  id: FabricType;
  label: string;
  shortLabel: string;
  weave: WeaveType;
  gsm: string;
  thickness: number;
  cool: number;
}

export interface CartItem {
  id: string;
  product: string;
  material: string;
  color: string;
  qty: number;
  finishing: string;
  designName: string;
  thumb: string;
}

export interface ShopFilterPreset {
  category?: 'all' | ProductItem['categoryKey'];
  productId?: ProductId;
  fabric?: FabricType;
  printing?: FinishingMethod;
  fit?: FitType;
  colorFamily?: ColorFamilyId;
  colorPattern?: ColorPattern;
  searchQuery?: string;
  label?: string;
}

export const FINISHING_METHODS: FinishingMethod[] = [
  'DTF Printing',
  'Printing Sablon',
  'Sublim',
  'Print Rubber',
  'Print Plastisol',
  'Print Discharge',
];
export const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];
export const ALL_FITS: FitType[] = ['Classic Fit', 'Regular Fit', 'Oversize', 'Adjustable'];
export const ALL_PATTERNS: ColorPattern[] = ['Solid', 'Two-Tone', 'Tie-Dye'];

export const colorFamiliesData: ColorFamilyDef[] = [
  { id: 'black', labelId: 'Hitam', labelEn: 'Black', shades: ['#525252', '#3f3f46', '#262626', '#171717', '#0a0a0a'] },
  { id: 'blue', labelId: 'Biru / Navy', labelEn: 'Blue / Navy', shades: ['#bae6fd', '#60a5fa', '#2563eb', '#15398b', '#161c33'] },
  { id: 'green', labelId: 'Hijau', labelEn: 'Green', shades: ['#d9f99d', '#9bb647', '#31805f', '#14532d', '#10332d'] },
  { id: 'grey', labelId: 'Abu-abu', labelEn: 'Grey', shades: ['#e5e7eb', '#d4d4d4', '#a3a3a3', '#525252', '#3f3f46'] },
  { id: 'natural', labelId: 'Natural / Krem', labelEn: 'Natural / Cream', shades: ['#f5efe6', '#f1e1ca', '#eae0d5', '#d6c7b2', '#a36f48'] },
  { id: 'orange', labelId: 'Oranye', labelEn: 'Orange', shades: ['#fed7aa', '#fb923c', '#f97316', '#ea580c', '#c25e2e'] },
  { id: 'red', labelId: 'Merah / Maroon', labelEn: 'Red / Maroon', shades: ['#fca5a5', '#ef4444', '#c51024', '#811526', '#631522'] },
  { id: 'white', labelId: 'Putih', labelEn: 'White', shades: ['#ffffff', '#fafafa', '#f4f4ef', '#ecebf1', '#e5e7eb'] },
  { id: 'yellow', labelId: 'Kuning / Lime', labelEn: 'Yellow / Lime', shades: ['#fef9c3', '#e9f76b', '#d4e935', '#eab308', '#ca8a04'] },
];

export const BASE_PRODUCT_VARIANTS: ProductVariant[] = [];

export const productsData: ProductItem[] = [
  {
    id: 'hoodie-rd',
    styleId: 'PM-HD01',
    categoryKey: 'jaket_hoodie',
    category: 'Jaket & Hoodie',
    name: 'Hoodie Fleece RD (Maroon)',
    file: 'Design_for_Feeds__22__19e17df9.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__22__19e17df9.png',
    portfolio: 'Emblem RD — Burgundy Maroon, kantong kanguru, tali berujung metal',
    portfolioEn: 'RD Emblem — Burgundy Maroon, kangaroo pocket, metal-tipped drawstrings',
    material: 'Cotton Fleece 280–300 gsm',
    materialEn: 'Cotton Fleece 280–300 gsm',
    defaultFabric: 'cotton_fleece',
    supportedFabrics: ['cotton_fleece'],
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol', 'Print Discharge'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'fleece',
    defaultColor: '#631522',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Classic Fit',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['red'],
    colorPatterns: ['Solid'],
    popularity: 98,
    variants: [
      {
        id: 'hd-rd-maroon',
        colorName: 'Maroon',
        colorHex: '#631522',
        family: 'red',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__22__19e17df9.png',
      },
    ],
  },
  {
    id: 'hoodie-white',
    styleId: 'PM-HD02',
    categoryKey: 'jaket_hoodie',
    category: 'Jaket & Hoodie',
    name: 'Hoodie Fleece Polos (Putih)',
    file: 'Design_for_Feeds__20__72206636.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__20__72206636.png',
    portfolio: 'Hoodie pullover polos putih, siap custom sablon atau DTF',
    portfolioEn: 'Clean white pullover fleece hoodie, ready for custom print',
    material: 'Cotton Fleece 280–300 gsm',
    materialEn: 'Cotton Fleece 280–300 gsm',
    defaultFabric: 'cotton_fleece',
    supportedFabrics: ['cotton_fleece'],
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'fleece',
    defaultColor: '#ecebf1',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Classic Fit',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['white'],
    colorPatterns: ['Solid'],
    popularity: 92,
    variants: [
      {
        id: 'hd-white-solid',
        colorName: 'Putih',
        colorHex: '#ecebf1',
        family: 'white',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__20__72206636.png',
      },
    ],
  },
  {
    id: 'crewneck-ion',
    styleId: 'PM-CN01',
    categoryKey: 'jaket_hoodie',
    category: 'Jaket & Hoodie',
    name: 'Crewneck Tie-Dye Go Sweat',
    file: 'Design_for_Feeds__19__dcaafb77.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__19__dcaafb77.png',
    portfolio: 'Go Sweat Go Ion — Biru tie-dye dengan cetak tipografi putih dada tengah',
    portfolioEn: 'Go Sweat Go Ion — Blue tie-dye crewneck with crisp white chest print',
    material: 'Cotton Fleece 280–300 gsm',
    materialEn: 'Cotton Fleece 280–300 gsm',
    defaultFabric: 'cotton_fleece',
    supportedFabrics: ['cotton_fleece'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'fleece',
    defaultColor: '#3b82f6',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colorFamilies: ['blue', 'white'],
    colorPatterns: ['Tie-Dye'],
    popularity: 95,
    variants: [
      {
        id: 'cn-ion-blue',
        colorName: 'Blue Tie-Dye',
        colorHex: '#3b82f6',
        family: 'blue',
        pattern: 'Tie-Dye',
        imageUrl: '/assets/catalog/Design_for_Feeds__19__dcaafb77.png',
      },
    ],
  },
  {
    id: 'tshirt-black',
    styleId: 'PM-TS01',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Basic Hitam (~ ≠ ≡)',
    file: 'Design_for_Feeds__18__3788598e.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__18__3788598e.png',
    portfolio: 'Hitam pekat dengan detail sablon minimalis putih di dada kiri',
    portfolioEn: 'Jet black tee with minimalist white print on left chest',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol', 'Print Discharge'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black'],
    colorPatterns: ['Solid'],
    popularity: 99,
    variants: [
      {
        id: 'ts-black-solid',
        colorName: 'Hitam Pekat',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__18__3788598e.png',
      },
    ],
  },
  {
    id: 'tshirt-crop-cream',
    styleId: 'PM-TS02',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'Crop T-Shirt Cream (mp)',
    file: 'Design_for_Feeds__22__6198b763.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__22__6198b763.png',
    portfolio: 'Main Padel — Crop tee boxy warna cream dengan emblem biru dada kiri',
    portfolioEn: 'Main Padel — Boxy cream crop tee with blue emblem on left chest',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#f1e1ca',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colorFamilies: ['natural'],
    colorPatterns: ['Solid'],
    popularity: 93,
    variants: [
      {
        id: 'ts-crop-cream-v',
        colorName: 'Cream',
        colorHex: '#f1e1ca',
        family: 'natural',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__22__6198b763.png',
      },
    ],
  },
  {
    id: 'tshirt-crop-blue',
    styleId: 'PM-TS03',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'Crop T-Shirt Biru Muda (mp)',
    file: 'Design_for_Feeds__21__91cf9a5f.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__21__91cf9a5f.png',
    portfolio: 'Main Padel — Crop tee boxy biru muda pastel dengan emblem biru tua',
    portfolioEn: 'Main Padel — Pastel sky-blue boxy crop tee with royal blue emblem',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#c7e5ee',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 91,
    variants: [
      {
        id: 'ts-crop-blue-v',
        colorName: 'Biru Muda',
        colorHex: '#c7e5ee',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__21__91cf9a5f.png',
      },
    ],
  },
  {
    id: 'tshirt-tiedye-green',
    styleId: 'PM-TS04',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Tie-Dye Hijau & Cream',
    file: 'Design_for_Feeds__18__3ad0a034.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__18__3ad0a034.png',
    portfolio: 'Motif spiral tie-dye hijau botol, lime & dasar cream',
    portfolioEn: 'Spiral tie-dye motif in bottle green, lime & cream base',
    material: 'Cotton Combed (24s)',
    materialEn: 'Cotton Combed (24s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#9bb647',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colorFamilies: ['green', 'natural', 'yellow'],
    colorPatterns: ['Tie-Dye'],
    popularity: 90,
    variants: [
      {
        id: 'ts-tiedye-green-v',
        colorName: 'Hijau & Cream',
        colorHex: '#9bb647',
        family: 'green',
        pattern: 'Tie-Dye',
        imageUrl: '/assets/catalog/Design_for_Feeds__18__3ad0a034.png',
      },
    ],
  },
  {
    id: 'tshirt-crop-tiedye-blue',
    styleId: 'PM-TS05',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'Crop T-Shirt Tie-Dye Biru',
    file: 'Design_for_Feeds__17__fdb059c9.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__17__fdb059c9.png',
    portfolio: 'Every Woman Can Run — Tie-dye biru cerah dengan sablon putih dada tengah',
    portfolioEn: 'Every Woman Can Run — Bright blue tie-dye crop tee with white center print',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#2589f5',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colorFamilies: ['blue', 'white'],
    colorPatterns: ['Tie-Dye'],
    popularity: 94,
    variants: [
      {
        id: 'ts-crop-tiedye-blue-v',
        colorName: 'Biru Tie-Dye',
        colorHex: '#2589f5',
        family: 'blue',
        pattern: 'Tie-Dye',
        imageUrl: '/assets/catalog/Design_for_Feeds__17__fdb059c9.png',
      },
    ],
  },
  {
    id: 'jersey-padel',
    styleId: 'PM-JR01',
    categoryKey: 'jersey',
    category: 'Jersey',
    name: 'Jersey Sublim Main Padel',
    file: 'Design_for_Feeds__23__9db87f1a.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__23__9db87f1a.png',
    portfolio: 'Main Padel — Full printing sublim hitam & aksen hijau lime',
    portfolioEn: 'Main Padel — Full sublimation sports jersey in black & lime green',
    material: 'CVC / Sport Sublim',
    materialEn: 'CVC / Sport Sublim',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'Sublim • DTF',
    printingMethods: ['Sublim', 'DTF Printing'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Tengah', 'Dada Kiri Logo', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black', 'green', 'yellow'],
    colorPatterns: ['Two-Tone'],
    popularity: 97,
    variants: [
      {
        id: 'jr-padel-v',
        colorName: 'Hitam & Hijau Lime',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__23__9db87f1a.png',
      },
    ],
  },
  {
    id: 'polo-anakkopi',
    styleId: 'PM-PL01',
    categoryKey: 'polo',
    category: 'Polo Shirt',
    name: 'Polo Shirt Anak Kopi',
    file: 'Design_for_Feeds__17__26e2787c.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__17__26e2787c.png',
    portfolio: 'Kopi Toko Djawa Group — Merah kerah putih, cetak logo dada kiri & kanan',
    portfolioEn: 'Kopi Toko Djawa Group — Red polo with white collar, dual chest prints',
    material: 'CVC Lacoste Pique 24S',
    materialEn: 'CVC Lacoste Pique 24S',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'pique',
    defaultColor: '#c51024',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Classic Fit',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['red', 'white'],
    colorPatterns: ['Two-Tone'],
    popularity: 96,
    variants: [
      {
        id: 'pl-anakkopi-v',
        colorName: 'Merah & Putih',
        colorHex: '#c51024',
        family: 'red',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__17__26e2787c.png',
      },
    ],
  },
  {
    id: 'cap-24th',
    styleId: 'PM-CP01',
    categoryKey: 'cap',
    category: 'Caps & Hat',
    name: 'Caps & Hat 24th Anniversary',
    file: 'Design_for_Feeds__21__3ed88db3.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__21__3ed88db3.png',
    portfolio: 'Topi baseball two-tone putih & visor hijau botol dengan bordir/cetak depan',
    portfolioEn: 'Two-tone baseball cap in white crown & bottle green brim',
    material: 'CVC Twill',
    materialEn: 'CVC Twill',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'twill',
    defaultColor: '#f4f4ef',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['white', 'green'],
    colorPatterns: ['Two-Tone'],
    popularity: 85,
    variants: [
      {
        id: 'cp-24th-v',
        colorName: 'Putih & Hijau',
        colorHex: '#f4f4ef',
        family: 'white',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__21__3ed88db3.png',
      },
    ],
  },
  {
    id: 'apron-tjokin',
    styleId: 'PM-AP01',
    categoryKey: 'apron',
    category: 'Apron',
    name: 'Apron Barista Bakmi Tjo Kin',
    file: 'Design_for_Feeds__23__c6b632fe.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__23__c6b632fe.png',
    portfolio: 'Bakmi Tjo Kin — Hitam pekat, tali adjustable buckle & 2 kantong depan',
    portfolioEn: 'Bakmi Tjo Kin — Jet black apron, adjustable buckle strap & 2 front pockets',
    material: 'CVC / Kanvas',
    materialEn: 'CVC / Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'twill',
    defaultColor: '#131416',
    areas: ['Dada Tengah', 'Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L', 'XL'],
    colorFamilies: ['black'],
    colorPatterns: ['Solid'],
    popularity: 89,
    variants: [
      {
        id: 'ap-tjokin-v',
        colorName: 'Hitam Pekat',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__23__c6b632fe.png',
      },
    ],
  },
  {
    id: 'totebag-99',
    styleId: 'PM-TB01',
    categoryKey: 'totebag',
    category: 'Tote Bag',
    name: 'Tote Bag Kanvas 99 Group',
    file: 'Design_for_Feeds__20__8f7530d6.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__20__8f7530d6.png',
    portfolio: 'Life at 99 Group — Tote bag kanvas natural cream dengan cetak biru royal',
    portfolioEn: 'Life at 99 Group — Natural cream canvas tote bag with royal blue print',
    material: 'CVC / Kanvas Tebal',
    materialEn: 'CVC / Heavy Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc', 'cotton_combed'],
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#eae0d5',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['natural', 'blue'],
    colorPatterns: ['Solid'],
    popularity: 88,
    variants: [
      {
        id: 'tb-99-v',
        colorName: 'Natural Cream',
        colorHex: '#eae0d5',
        family: 'natural',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__20__8f7530d6.png',
      },
    ],
  },
  {
    id: 'pouch-rumah123',
    styleId: 'PM-PC01',
    categoryKey: 'pouch',
    category: 'Pouch & Tas',
    name: 'Pouch Zipper rumah123 (Navy)',
    file: 'Design_for_Feeds__24__5fa09e62.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__24__5fa09e62.png',
    portfolio: 'rumah123 — Pouch resleting navy dengan tali samping & cetak logo putih',
    portfolioEn: 'rumah123 — Navy zippered pouch with side loop & crisp white logo print',
    material: 'CVC / Kanvas',
    materialEn: 'CVC / Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#161c33',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['S', 'M'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 87,
    variants: [
      {
        id: 'pc-rumah123-v',
        colorName: 'Navy',
        colorHex: '#161c33',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__24__5fa09e62.png',
      },
    ],
  },
  {
    id: 'pouch-99group',
    styleId: 'PM-PC02',
    categoryKey: 'pouch',
    category: 'Pouch & Tas',
    name: 'Pouch Travel 99 Group',
    file: 'Design_for_Feeds__19__06261a4c.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__19__06261a4c.png',
    portfolio: '99 Group — Dopp kit / pouch travel kotak royal blue dengan resleting senada',
    portfolioEn: '99 Group — Boxy royal blue travel pouch / dopp kit with matching zipper',
    material: 'CVC / Kanvas',
    materialEn: 'CVC / Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#15398b',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 86,
    variants: [
      {
        id: 'pc-99group-v',
        colorName: 'Royal Blue',
        colorHex: '#15398b',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__19__06261a4c.png',
      },
    ],
  },
  {
    id: 'tshirt-newjeans',
    styleId: 'PM-TS06',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt NewJeans (Putih)',
    file: 'Design_for_Feeds__28__031a65e7.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__28__031a65e7.png',
    portfolio: 'Kaos putih lengan pendek dengan sablon tipografi biru "NewJeans" di dada tengah',
    portfolioEn: 'White short-sleeve tee with blue "NewJeans" script chest print',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#f4f4ef',
    areas: ['Dada Tengah', 'Dada Kiri Logo', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['white', 'blue'],
    colorPatterns: ['Solid'],
    popularity: 84,
    variants: [
      {
        id: 'ts-newjeans-white',
        colorName: 'Putih',
        colorHex: '#f4f4ef',
        family: 'white',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__28__031a65e7.png',
      },
    ],
  },
  {
    id: 'tshirt-makmur',
    styleId: 'PM-TS07',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Makmur Leisure Club (Putih)',
    file: 'Design_for_Feeds__27__acef2fbd.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__27__acef2fbd.png',
    portfolio: 'Kaos putih grafis full color "Makmur Leisure Club" di dada tengah',
    portfolioEn: 'White tee with colorful vintage "Makmur Leisure Club" graphic print',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#f4f4ef',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['white'],
    colorPatterns: ['Solid'],
    popularity: 83,
    variants: [
      {
        id: 'ts-makmur-white',
        colorName: 'Putih',
        colorHex: '#f4f4ef',
        family: 'white',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__27__acef2fbd.png',
      },
    ],
  },
  {
    id: 'tshirt-exotica',
    styleId: 'PM-TS08',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Exotica (Hitam)',
    file: 'Design_for_Feeds__26__ab253b1a.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__26__ab253b1a.png',
    portfolio: 'Kaos hitam pekat dengan cetak grafis retro sunset "Colombia E·X·O·T·I·C·A"',
    portfolioEn: 'Jet black tee with retro sunset "Colombia E·X·O·T·I·C·A" chest graphic',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol', 'Print Discharge'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black'],
    colorPatterns: ['Solid'],
    popularity: 85,
    variants: [
      {
        id: 'ts-exotica-black',
        colorName: 'Hitam Pekat',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__26__ab253b1a.png',
      },
    ],
  },
  {
    id: 'jersey-troy',
    styleId: 'PM-JR02',
    categoryKey: 'jersey',
    category: 'Jersey',
    name: 'Jersey Troy House of Machines',
    file: 'Design_for_Feeds__25__bde02253.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__25__bde02253.png',
    portfolio: 'Jersey hitam dengan aksen strip oranye pada lengan & sisi badan, logo dada kiri',
    portfolioEn: 'Black athletic jersey with orange sleeve/side stripes and chest logo',
    material: 'CVC / Sport Sublim',
    materialEn: 'CVC / Sport Sublim',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'Sublim • DTF',
    printingMethods: ['Sublim', 'DTF Printing'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black', 'orange'],
    colorPatterns: ['Two-Tone'],
    popularity: 88,
    variants: [
      {
        id: 'jr-troy-v',
        colorName: 'Hitam & Oranye',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__25__bde02253.png',
      },
    ],
  },
  {
    id: 'apron-rendang',
    styleId: 'PM-AP02',
    categoryKey: 'apron',
    category: 'Apron',
    name: 'Apron Denim Totally Rendang',
    file: 'Design_for_Feeds__19__64db0485.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__19__64db0485.png',
    portfolio: 'Apron denim navy dengan jahitan kontras krem, kantong dada & pinggang, patch logo bulat',
    portfolioEn: 'Navy denim apron with contrast stitching, chest & waist pockets, round logo patch',
    material: 'CVC / Denim Kanvas',
    materialEn: 'CVC / Denim Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'twill',
    defaultColor: '#1f2f54',
    areas: ['Dada Tengah', 'Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L', 'XL'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 86,
    variants: [
      {
        id: 'ap-rendang-navy',
        colorName: 'Navy / Denim',
        colorHex: '#1f2f54',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__19__64db0485.png',
      },
    ],
  },
  {
    id: 'cap-black-emblem',
    styleId: 'PM-CP02',
    categoryKey: 'cap',
    category: 'Caps & Hat',
    name: 'Caps & Hat Hitam Emblem',
    file: 'Design_for_Feeds__29__f0c36a96.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__29__f0c36a96.png',
    portfolio: 'Topi baseball hitam pekat dengan bordir emblem emas & salib hitam di panel depan',
    portfolioEn: 'Jet black baseball cap with gold & black cross embroidered front emblem',
    material: 'CVC Twill',
    materialEn: 'CVC Twill',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'twill',
    defaultColor: '#171717',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['black', 'yellow'],
    colorPatterns: ['Solid'],
    popularity: 84,
    variants: [
      {
        id: 'cp-black-emblem-v',
        colorName: 'Hitam & Gold',
        colorHex: '#171717',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__29__f0c36a96.png',
      },
    ],
  },
  {
    id: 'tshirt-janson-geisha',
    styleId: 'PM-TS09',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Janson Geisha (Hitam & Gold)',
    file: 'Design_for_Feeds__29__f8287ba2.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__29__f8287ba2.png',
    portfolio: 'Kaos hitam dengan grafis kuning emas edisi WBC Panama 2026 "JANSON GEISHA"',
    portfolioEn: 'Black tee with bold gold graphic print "JANSON GEISHA — WBC Panama 2026"',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol', 'Print Discharge'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black', 'yellow'],
    colorPatterns: ['Solid'],
    popularity: 88,
    variants: [
      {
        id: 'ts-janson-v',
        colorName: 'Hitam & Gold',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__29__f8287ba2.png',
      },
    ],
  },
  {
    id: 'duffel-aurora',
    styleId: 'PM-PC03',
    categoryKey: 'pouch',
    category: 'Pouch & Tas',
    name: 'Duffel Bag Aurora (Biru)',
    file: 'Design_for_Feeds__28__c4d5c9ed.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__28__c4d5c9ed.png',
    portfolio: 'Tas duffel silinder biru muda dengan tali webbing biru royal & bordir "Aurora"',
    portfolioEn: 'Light blue cylinder duffel bag with royal blue straps & embroidered "Aurora"',
    material: 'CVC / Kanvas',
    materialEn: 'CVC / Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#5b8fb4',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 84,
    variants: [
      {
        id: 'pc-aurora-v',
        colorName: 'Biru Muda',
        colorHex: '#5b8fb4',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__28__c4d5c9ed.png',
      },
    ],
  },
  {
    id: 'cap-tani-murni',
    styleId: 'PM-CP03',
    categoryKey: 'cap',
    category: 'Caps & Hat',
    name: 'Caps & Hat Tani Murni x Takii Seed',
    file: 'Design_for_Feeds__27__7a0d0fc5.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__27__7a0d0fc5.png',
    portfolio: 'Topi baseball two-tone navy & visor maroon dengan patch karet depan',
    portfolioEn: 'Two-tone navy crown & maroon visor baseball cap with custom front rubber patch',
    material: 'CVC Twill',
    materialEn: 'CVC Twill',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'twill',
    defaultColor: '#1f3057',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['blue', 'red'],
    colorPatterns: ['Two-Tone'],
    popularity: 83,
    variants: [
      {
        id: 'cp-tanimurni-v',
        colorName: 'Navy & Maroon',
        colorHex: '#1f3057',
        family: 'blue',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__27__7a0d0fc5.png',
      },
    ],
  },
  {
    id: 'tshirt-lighter-smiley',
    styleId: 'PM-TS10',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Lighter Smiley (Putih)',
    file: 'Design_for_Feeds__26__fdf20279.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__26__fdf20279.png',
    portfolio: 'Kaos oversize putih polos dengan cetak grafis minimalis korek & smiley hitam',
    portfolioEn: 'White oversize tee with minimalist black lighter & smiley graphic chest print',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#f4f4ef',
    areas: ['Dada Tengah', 'Dada Kiri Logo', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['white'],
    colorPatterns: ['Solid'],
    popularity: 82,
    variants: [
      {
        id: 'ts-lighter-v',
        colorName: 'Putih',
        colorHex: '#f4f4ef',
        family: 'white',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__26__fdf20279.png',
      },
    ],
  },
  {
    id: 'tshirt-sobat-libi',
    styleId: 'PM-TS11',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Read Learn Grow #SobatLIBI',
    file: 'Design_for_Feeds__25__140f8ff5.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__25__140f8ff5.png',
    portfolio: 'Kaos putih dengan ilustrasi karakter bohlam kuning & tipografi "READ LEARN GROW"',
    portfolioEn: 'White tee with yellow lightbulb character illustration & "READ LEARN GROW" print',
    material: 'Cotton Combed (24s / 30s)',
    materialEn: 'Cotton Combed (24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#f4f4ef',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colorFamilies: ['white', 'yellow'],
    colorPatterns: ['Solid'],
    popularity: 84,
    variants: [
      {
        id: 'ts-libi-v',
        colorName: 'Putih & Kuning',
        colorHex: '#f4f4ef',
        family: 'white',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__25__140f8ff5.png',
      },
    ],
  },
  {
    id: 'totebag-rumah123',
    styleId: 'PM-TB02',
    categoryKey: 'totebag',
    category: 'Tote Bag',
    name: 'Tote Bag Boxy rumah123 (Navy)',
    file: 'Design_for_Feeds__24__1ba91577.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__24__1ba91577.png',
    portfolio: 'rumah123 — Tote bag boxy biru navy dengan gusset samping & cetak logo putih',
    portfolioEn: 'rumah123 — Structured navy boxy tote bag with side gusset & white logo print',
    material: 'CVC / Kanvas Tebal',
    materialEn: 'CVC / Heavy Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc'],
    printing: 'DTF • Sablon • Sublim • Rubber',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#161c33',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['blue'],
    colorPatterns: ['Solid'],
    popularity: 86,
    variants: [
      {
        id: 'tb-rumah123-v',
        colorName: 'Navy',
        colorHex: '#161c33',
        family: 'blue',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__24__1ba91577.png',
      },
    ],
  },
  {
    id: 'totebag-art-graphic',
    styleId: 'PM-TB03',
    categoryKey: 'totebag',
    category: 'Tote Bag',
    name: 'Tote Bag Kanvas Art Graphic',
    file: 'Design_for_Feeds__22__0d3c4209.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__22__0d3c4209.png',
    portfolio: 'Tote bag kanvas krem lebar dengan tali biru cobalt & cetak artwork abstrak oranye',
    portfolioEn: 'Wide cream canvas tote bag with cobalt blue handles & abstract orange artwork',
    material: 'CVC / Kanvas Tebal',
    materialEn: 'CVC / Heavy Canvas',
    defaultFabric: 'cvc',
    supportedFabrics: ['cvc', 'cotton_combed'],
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Sublim', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'canvas',
    defaultColor: '#eae0d5',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['natural', 'blue', 'orange'],
    colorPatterns: ['Two-Tone'],
    popularity: 85,
    variants: [
      {
        id: 'tb-art-v',
        colorName: 'Cream & Biru',
        colorHex: '#eae0d5',
        family: 'natural',
        pattern: 'Two-Tone',
        imageUrl: '/assets/catalog/Design_for_Feeds__22__0d3c4209.png',
      },
    ],
  },
  {
    id: 'bandana-mahenal',
    styleId: 'PM-AK01',
    categoryKey: 'aksesoris',
    category: 'Aksesoris',
    name: 'Bandana Scarf Mahenal (Hitam)',
    file: 'Design_for_Feeds__21__3af7679e.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__21__3af7679e.png',
    portfolio: 'Mahenal — Bandana / scarf segi empat hitam dengan motif geometris & border putih',
    portfolioEn: 'Mahenal — Square black bandana/scarf with crisp white geometric & border motif',
    material: 'Cotton Combed / Voal Sublim',
    materialEn: 'Cotton Combed / Voal Sublim',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed', 'cvc'],
    printing: 'Sublim • Sablon • DTF',
    printingMethods: ['Sublim', 'Printing Sablon', 'DTF Printing'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Panel Depan'],
    fit: 'Adjustable',
    sizes: ['M', 'L'],
    colorFamilies: ['black', 'white'],
    colorPatterns: ['Solid'],
    popularity: 82,
    variants: [
      {
        id: 'ak-mahenal-v',
        colorName: 'Hitam & Putih',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__21__3af7679e.png',
      },
    ],
  },
  {
    id: 'tshirt-jura',
    styleId: 'PM-TS12',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt JURA (Hitam & Oranye)',
    file: 'Design_for_Feeds__18__9c88465b.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__18__9c88465b.png',
    portfolio: 'Kaos oversize hitam dengan tipografi vertikal "JURA" oranye & label woven samping',
    portfolioEn: 'Black oversize tee with bold vertical orange "JURA" print & woven hem label',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol', 'Print Discharge'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Oversize',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black', 'orange'],
    colorPatterns: ['Solid'],
    popularity: 89,
    variants: [
      {
        id: 'ts-jura-v',
        colorName: 'Hitam & Oranye',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__18__9c88465b.png',
      },
    ],
  },
  {
    id: 'tshirt-btd-neon',
    styleId: 'PM-TS13',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt btd Neon (Hitam & Hijau)',
    file: 'Design_for_Feeds__30__96e3549d.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__30__96e3549d.png',
    portfolio: 'btd — Kaos hitam pekat dengan logo oval hijau neon dada kiri & label kerah kontras',
    portfolioEn: 'btd — Jet black tee with neon green oval chest logo & contrast woven neck tag',
    material: 'Cotton Combed (20s / 24s / 30s)',
    materialEn: 'Cotton Combed (20s / 24s / 30s)',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#131416',
    areas: ['Dada Kiri Logo', 'Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['black', 'green'],
    colorPatterns: ['Solid'],
    popularity: 86,
    variants: [
      {
        id: 'ts-btd-neon-v',
        colorName: 'Hitam & Hijau Neon',
        colorHex: '#131416',
        family: 'black',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__30__96e3549d.png',
      },
    ],
  },
  {
    id: 'tshirt-merry-christmas',
    styleId: 'PM-TS14',
    categoryKey: 'tshirt',
    category: 'T-Shirt',
    name: 'T-Shirt Merry Christmas (Abu Misty)',
    file: 'Design_for_Feeds__20__37a1f28a.png',
    defaultImageUrl: '/assets/catalog/Design_for_Feeds__20__37a1f28a.png',
    portfolio: 'Kaos abu misty dengan ilustrasi rusa & tipografi "Merry Christmas" full color',
    portfolioEn: 'Heather grey tee with full-color reindeer & "Merry Christmas" chest print',
    material: 'Cotton Combed / CVC Misty',
    materialEn: 'Cotton Combed / CVC Misty',
    defaultFabric: 'cotton_combed',
    supportedFabrics: ['cotton_combed', 'cvc'],
    printing: 'DTF • Sablon • Rubber • Plastisol',
    printingMethods: ['DTF Printing', 'Printing Sablon', 'Print Rubber', 'Print Plastisol'],
    minOrder: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
    weave: 'jersey',
    defaultColor: '#a3a3a3',
    areas: ['Dada Tengah', 'Punggung Belakang'],
    fit: 'Regular Fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colorFamilies: ['grey', 'red', 'green'],
    colorPatterns: ['Solid'],
    popularity: 81,
    variants: [
      {
        id: 'ts-xmas-v',
        colorName: 'Abu Misty',
        colorHex: '#a3a3a3',
        family: 'grey',
        pattern: 'Solid',
        imageUrl: '/assets/catalog/Design_for_Feeds__20__37a1f28a.png',
      },
    ],
  },
];

export const catalogCategoryKeys = [
  'all',
  'tshirt',
  'polo',
  'jaket_hoodie',
  'jersey',
  'cap',
  'apron',
  'totebag',
  'pouch',
  'aksesoris',
] as const;

export type CatalogFilterKey = (typeof catalogCategoryKeys)[number];

export interface CategoryMatrixRow {
  categoryKey: ProductItem['categoryKey'];
  labelId: string;
  labelEn: string;
  materialId: string;
  materialEn: string;
  printing: string;
  minOrderId: string;
  minOrderEn: string;
}

export const productCategoryMatrix: CategoryMatrixRow[] = [
  {
    categoryKey: 'tshirt',
    labelId: 'T-Shirt',
    labelEn: 'T-Shirt',
    materialId: 'Cotton Combed (20s / 24s / 30s) • CVC Misty',
    materialEn: 'Cotton Combed (20s / 24s / 30s) • CVC Misty',
    printing: 'DTF • Sablon • Rubber • Plastisol • Discharge',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'polo',
    labelId: 'Polo Shirt',
    labelEn: 'Polo Shirt',
    materialId: 'CVC Lacoste Pique 24S',
    materialEn: 'CVC Lacoste Pique 24S',
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'jaket_hoodie',
    labelId: 'Jaket & Hoodie',
    labelEn: 'Jackets & Hoodies',
    materialId: 'Cotton Fleece 280–300 gsm',
    materialEn: 'Cotton Fleece 280–300 gsm',
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'jersey',
    labelId: 'Jersey',
    labelEn: 'Jersey',
    materialId: 'CVC / Sport Sublim',
    materialEn: 'CVC / Sport Sublim',
    printing: 'Sublim • DTF',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'cap',
    labelId: 'Caps & Hat',
    labelEn: 'Caps & Hat',
    materialId: 'CVC Twill',
    materialEn: 'CVC Twill',
    printing: 'DTF • Sablon • Sublim • Rubber',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'apron',
    labelId: 'Apron',
    labelEn: 'Apron',
    materialId: 'CVC / Kanvas • Denim Kanvas',
    materialEn: 'CVC / Canvas • Denim Canvas',
    printing: 'DTF • Sablon • Rubber • Plastisol',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'totebag',
    labelId: 'Tote Bag',
    labelEn: 'Tote Bag',
    materialId: 'CVC / Kanvas Tebal',
    materialEn: 'CVC / Heavy Canvas',
    printing: 'DTF • Sablon • Sublim • Rubber • Plastisol',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'pouch',
    labelId: 'Pouch & Tas',
    labelEn: 'Pouch & Bag',
    materialId: 'CVC / Kanvas',
    materialEn: 'CVC / Canvas',
    printing: 'DTF • Sablon • Sublim • Rubber',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
  {
    categoryKey: 'aksesoris',
    labelId: 'Aksesoris (Bandana / Scarf)',
    labelEn: 'Accessories (Bandana / Scarf)',
    materialId: 'Cotton Combed / Voal Sublim',
    materialEn: 'Cotton Combed / Voal Sublim',
    printing: 'Sublim • Sablon • DTF',
    minOrderId: 'Minimal order 36 pcs (3 lusin)',
    minOrderEn: 'Minimum order 36 pcs (3 dozen)',
  },
];

export const colorsData: ColorSwatch[] = [
  { name: 'Jet Black', hex: '#171717', tone: 'Netral' },
  { name: 'Broken White', hex: '#f8f8f8', tone: 'Netral' },
  { name: 'Off-White', hex: '#f2f0ea', tone: 'Netral' },
  { name: 'Charcoal', hex: '#2e2e2e', tone: 'Netral' },
  { name: 'Heather Gray', hex: '#a3a3a3', tone: 'Netral' },
  { name: 'Taupe', hex: '#9e9284', tone: 'Muted' },
  { name: 'Sage Green', hex: '#8a9a86', tone: 'Muted' },
  { name: 'Jade Green', hex: '#4f7a6a', tone: 'Muted' },
  { name: 'Army', hex: '#4d533c', tone: 'Muted' },
  { name: 'Lagoon Blue', hex: '#35687a', tone: 'Muted' },
  { name: 'Navy', hex: '#1e293b', tone: 'Bold' },
  { name: 'Royal Blue', hex: '#1d4ed8', tone: 'Bold' },
  { name: 'Maroon / Burgundy', hex: '#5c1e26', tone: 'Bold' },
  { name: 'Dusty Pink', hex: '#c8a2a8', tone: 'Muted' },
  { name: 'Rose Quartz', hex: '#d8bcc0', tone: 'Muted' },
  { name: 'Mauve', hex: '#8e6d77', tone: 'Muted' },
  { name: 'Mustard', hex: '#c4912a', tone: 'Bold' },
  { name: 'Terracotta', hex: '#c25e2e', tone: 'Bold' },
  { name: 'Cream Canvas', hex: '#eae0d5', tone: 'Netral' },
  { name: 'Espresso', hex: '#3d2c24', tone: 'Netral' },
];

export const colorTones: Array<'Semua' | ColorTone> = ['Semua', 'Netral', 'Muted', 'Bold'];

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide1',
    weave: 'jersey',
    color: '#2e2e2e',
    weight: '24s',
    ctaHref: '#belanja',
  },
  {
    id: 'slide2',
    weave: 'fleece',
    color: '#1e293b',
    weight: '20s',
    ctaHref: '#belanja',
  },
  {
    id: 'slide3',
    weave: 'pique',
    color: '#171717',
    weight: '24s',
    ctaHref: '#color-catalog',
  },
];

export const fabricSpecs: FabricSpec[] = [
  {
    id: 'cotton_combed',
    label: 'Cotton Combed',
    shortLabel: 'Cotton Combed',
    weave: 'jersey',
    gsm: '±140–200 gsm',
    thickness: 68,
    cool: 94,
  },
  {
    id: 'cvc',
    label: 'CVC',
    shortLabel: 'CVC',
    weave: 'pique',
    gsm: '±180–220 gsm',
    thickness: 78,
    cool: 78,
  },
  {
    id: 'cotton_fleece',
    label: 'Cotton Fleece',
    shortLabel: 'Cotton Fleece',
    weave: 'fleece',
    gsm: '±280–300 gsm',
    thickness: 95,
    cool: 58,
  },
];

export function fabricToWeave(fabric: FabricType, fallback: WeaveType): WeaveType {
  if (fabric === 'cotton_combed') return 'jersey';
  if (fabric === 'cvc') return fallback === 'canvas' || fallback === 'twill' ? fallback : 'pique';
  return 'fleece';
}
