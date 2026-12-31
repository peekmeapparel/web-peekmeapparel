import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Lang, PageView, ShopFilterPreset } from '../data/appData';
import { Translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  logoUrl: string;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: Translations;
  pageView: PageView;
  activeSection: string;
  onOpenSearch: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: (preset?: ShopFilterPreset) => void;
  onNavigateGuide: () => void;
  onNavigateFaq: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  logoUrl,
  lang,
  onChangeLang,
  t,
  pageView,
  activeSection,
  onOpenSearch,
  onNavigateHome,
  onNavigateShop,
  onNavigateGuide,
  onNavigateFaq,
  onNavigateAbout,
  onNavigateContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const openMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 180);
  };

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const handleMegaPick = (preset: ShopFilterPreset) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    onNavigateShop(preset);
  };

  const navBtnClass = (isActive: boolean) =>
    `nav-link whitespace-nowrap shrink-0 hover:text-[#0d0d0d] transition-colors cursor-pointer ${
      isActive ? 'active text-[#0d0d0d]' : ''
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseMega}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#d4d4d4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigateHome('home')}
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] rounded-xl cursor-pointer"
          aria-label="Peek Me Apparel Home"
        >
          <div className="bg-[#0d0d0d] rounded-xl px-2.5 py-1.5 border border-[#2e2e2e] shadow-sm flex items-center justify-center transition-transform group-hover:scale-[1.02]">
            <BrandLogo logoUrl={logoUrl} />
          </div>
        </button>

        <nav
          className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-[0.12em] uppercase text-[#2e2e2e]"
          aria-label="Main Navigation"
        >
          <button
            type="button"
            onClick={() => onNavigateHome('home')}
            className={navBtnClass(pageView === 'home' && activeSection === 'home')}
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={onNavigateAbout}
            className={navBtnClass(pageView === 'about')}
          >
            {t.nav.about}
          </button>

          <div
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                onNavigateShop({ category: 'all' });
              }}
              aria-expanded={megaOpen}
              className={`${navBtnClass(pageView === 'shop' || megaOpen)} inline-flex items-center gap-1`}
            >
              <span>{t.nav.shop}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180 text-[#f97316]' : ''}`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={onNavigateGuide}
            className={navBtnClass(pageView === 'guide')}
          >
            {t.nav.guide}
          </button>

          <button
            type="button"
            onClick={onNavigateFaq}
            className={navBtnClass(pageView === 'faq')}
          >
            {t.nav.faq}
          </button>

          <button
            type="button"
            onClick={onNavigateContact}
            className={navBtnClass(pageView === 'contact')}
          >
            {t.nav.contact}
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center border border-[#d4d4d4] rounded-full bg-[#f8f8f8] p-0.5 text-[11px] font-bold tracking-wider"
            role="group"
            aria-label="Language switcher"
          >
            {(['id', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                aria-pressed={lang === code}
                className={`px-2.5 py-1 rounded-full uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-[#0d0d0d] text-white'
                    : 'text-[#525252] hover:text-[#0d0d0d]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d0d0d] text-white flex items-center justify-center border border-transparent hover:border-[#f97316] transition-all cursor-pointer"
            aria-label={t.nav.searchAria}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 rounded-full border border-[#d4d4d4] bg-[#f8f8f8] text-[#0d0d0d] flex items-center justify-center cursor-pointer"
            aria-label={t.nav.menuAria}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu Dropdown (Gildan-style) */}
      {megaOpen && (
        <div
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#d4d4d4] rounded-b-2xl shadow-xl z-50"
        >
          <div className="max-w-7xl mx-auto px-8 py-9 grid grid-cols-5 gap-8">
            {/* Col 1: Fabric Collections */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0d0d0d] mb-3.5 tracking-wide">
                {t.megaMenu.colFabrics}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#525252]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cotton_combed', label: 'Cotton Combed' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Cotton Combed (20s/24s/30s)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cvc', label: 'CVC' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    CVC (Chief Value Cotton)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cotton_fleece', label: 'Cotton Fleece' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Cotton Fleece (280–300 gsm)
                  </button>
                </li>
                <li className="pt-2 border-t border-[#f2f2f2]">
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'all' })}
                    className="font-bold text-[#0d0d0d] hover:text-[#f97316] cursor-pointer"
                  >
                    {t.megaMenu.viewAll} →
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: Tops */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0d0d0d] mb-3.5 tracking-wide">
                {t.megaMenu.colTops}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#525252]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'tshirt', label: t.megaMenu.tshirtItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.tshirtItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'polo', label: t.megaMenu.poloItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.poloItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'jersey', label: t.megaMenu.jerseyItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.jerseyItem}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Outerwear */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0d0d0d] mb-3.5 tracking-wide">
                {t.megaMenu.colOuterwear}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#525252]">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      handleMegaPick({ category: 'jaket_hoodie', label: t.megaMenu.outerAllItem })
                    }
                    className="font-semibold text-[#0d0d0d] hover:text-[#f97316] cursor-pointer"
                  >
                    {t.megaMenu.outerAllItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      handleMegaPick({ productId: 'hoodie-rd', label: t.megaMenu.hoodieRdItem })
                    }
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.hoodieRdItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      handleMegaPick({ productId: 'hoodie-white', label: t.megaMenu.hoodieWhiteItem })
                    }
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.hoodieWhiteItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      handleMegaPick({ productId: 'crewneck-ion', label: t.megaMenu.crewneckItem })
                    }
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.crewneckItem}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Bags & Accessories */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0d0d0d] mb-3.5 tracking-wide">
                {t.megaMenu.colAccessories}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#525252]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'cap', label: t.megaMenu.capItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.capItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'apron', label: t.megaMenu.apronItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.apronItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'totebag', label: t.megaMenu.totebagItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.totebagItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'pouch', label: t.megaMenu.pouchItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.pouchItem}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ category: 'aksesoris', label: t.megaMenu.aksesorisItem })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.aksesorisItem}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 5: Printing & Color Pattern */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0d0d0d] mb-3.5 tracking-wide">
                {t.megaMenu.colPrinting}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#525252]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'DTF Printing', label: 'DTF Printing' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    DTF Printing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'Printing Sablon', label: 'Printing Sablon' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Printing Sablon
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'Sublim', label: 'Sublim' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Sublim
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'Print Rubber', label: 'Print Rubber' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Print Rubber
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'Print Plastisol', label: 'Print Plastisol' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Print Plastisol
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ printing: 'Print Discharge', label: 'Print Discharge' })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    Print Discharge
                  </button>
                </li>
                <li className="pt-2 border-t border-[#f2f2f2]">
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ colorPattern: 'Solid', label: t.megaMenu.solidPattern })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.solidPattern}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ colorPattern: 'Tie-Dye', label: t.megaMenu.heatherPattern })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.heatherPattern}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ colorPattern: 'Two-Tone', label: t.megaMenu.twoTonePattern })}
                    className="hover:text-[#0d0d0d] hover:underline cursor-pointer"
                  >
                    {t.megaMenu.twoTonePattern}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#f8f8f8] border-t border-[#d4d4d4] rounded-b-2xl px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto shadow-lg">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome('home');
            }}
            className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d] border-b border-[#d4d4d4]/70"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateAbout();
            }}
            className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d] border-b border-[#d4d4d4]/70"
          >
            {t.nav.about}
          </button>

          {/* Mobile expandable Shop submenu */}
          <div className="border-b border-[#d4d4d4]/70">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleMegaPick({ category: 'all' })}
                className="flex-1 text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d]"
              >
                {t.nav.shop}
              </button>
              <button
                type="button"
                onClick={() => setMobileShopOpen((p) => !p)}
                className="p-2 text-[#525252]"
                aria-label="Toggle shop categories"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileShopOpen ? 'rotate-180 text-[#f97316]' : ''}`}
                />
              </button>
            </div>
            {mobileShopOpen && (
              <div className="pl-3 pb-3 space-y-2 text-xs text-[#525252]">
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'all' })}
                  className="block w-full text-left py-1 font-bold text-[#0d0d0d]"
                >
                  {t.megaMenu.viewAll}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'tshirt' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.tshirtItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'polo' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.poloItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'jaket_hoodie' })}
                  className="block w-full text-left py-1"
                >
                  {t.catalog.categories.jaket_hoodie}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'jersey' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.jerseyItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'cap' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.capItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'apron' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.apronItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'totebag' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.totebagItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'pouch' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.pouchItem}
                </button>
                <button
                  type="button"
                  onClick={() => handleMegaPick({ category: 'aksesoris' })}
                  className="block w-full text-left py-1"
                >
                  {t.megaMenu.aksesorisItem}
                </button>
                <div className="pt-2 border-t border-[#d4d4d4]/60 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cotton_combed' })}
                    className="block w-full text-left py-0.5"
                  >
                    Cotton Combed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cvc' })}
                    className="block w-full text-left py-0.5"
                  >
                    CVC
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMegaPick({ fabric: 'cotton_fleece' })}
                    className="block w-full text-left py-0.5"
                  >
                    Cotton Fleece
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateGuide();
            }}
            className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d] border-b border-[#d4d4d4]/70"
          >
            {t.nav.guide}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateFaq();
            }}
            className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d] border-b border-[#d4d4d4]/70"
          >
            {t.nav.faq}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateContact();
            }}
            className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0d0d0d]"
          >
            {t.nav.contact}
          </button>
        </div>
      )}
    </header>
  );
};
