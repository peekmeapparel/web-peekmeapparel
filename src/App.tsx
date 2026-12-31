import { useCallback, useEffect, useState } from 'react';
import {
  BRAND_LOGO_URL,
  ColorSwatch,
  FabricType,
  Lang,
  PageView,
  ProductId,
  ShopFilterPreset,
  colorsData,
  productsData,
} from './data/appData';
import { translations } from './data/translations';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { ProductCatalog } from './components/ProductCatalog';
import { ShopPage } from './components/ShopPage';
import { GuidePage } from './components/GuidePage';
import { FaqPage } from './components/FaqPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { FabricGuide } from './components/FabricGuide';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import {
  DetailModal,
  FloatingWhatsApp,
  SearchModal,
} from './components/ModalsAndDrawers';

const LANG_STORAGE_KEY = 'peekme_lang_v1';

function loadInitialLang(): Lang {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [pageView, setPageView] = useState<PageView>('home');
  const [shopPreset, setShopPreset] = useState<ShopFilterPreset>({ category: 'all' });
  const [shopPresetVersion, setShopPresetVersion] = useState(0);

  const [activeSection, setActiveSection] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [detailProductId, setDetailProductId] = useState<ProductId | null>(null);
  const [activeColor, setActiveColor] = useState<ColorSwatch>(colorsData[0]);
  const [guideFocus, setGuideFocus] = useState<{ sectionId?: string | null; fabric?: FabricType | null; version: number }>({ version: 0 });
  const [faqFocus, setFaqFocus] = useState<{ faqId?: string | null; version: number }>({ version: 0 });

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDetailProductId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (pageView !== 'home') return;
    const ids = ['home', 'belanja', 'panduan', 'tentang', 'faq', 'kontak'];
    const onScroll = () => {
      const y = window.scrollY + 140;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pageView]);

  const scrollToSection = useCallback((id: string) => {
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const wasSubPage = pageView !== 'home';
      setPageView('home');
      if (sectionId && sectionId !== 'home') {
        setActiveSection(sectionId);
        if (wasSubPage) {
          scrollToSection(sectionId);
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        setActiveSection('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pageView, scrollToSection]
  );

  const handleNavigateShop = useCallback((preset?: ShopFilterPreset) => {
    setShopPreset(preset || { category: 'all' });
    setShopPresetVersion((v) => v + 1);
    setPageView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateGuide = useCallback((opts?: { sectionId?: string; fabric?: FabricType }) => {
    setPageView('guide');
    if (opts?.sectionId || opts?.fabric) {
      setGuideFocus((prev) => ({
        sectionId: opts.sectionId || null,
        fabric: opts.fabric || null,
        version: prev.version + 1,
      }));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateFaq = useCallback((faqId?: string) => {
    setPageView('faq');
    if (faqId) {
      setFaqFocus((prev) => ({ faqId, version: prev.version + 1 }));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateAbout = useCallback(() => {
    setPageView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateContact = useCallback(() => {
    setPageView('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectColor = useCallback((swatch: ColorSwatch) => {
    setActiveColor(swatch);
  }, []);

  const logoUrl = BRAND_LOGO_URL;

  return (
    <div className="min-h-screen bg-white text-[#0d0d0d]">
      <Header
        logoUrl={logoUrl}
        lang={lang}
        onChangeLang={setLang}
        t={t}
        pageView={pageView}
        activeSection={activeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateHome={handleNavigateHome}
        onNavigateShop={handleNavigateShop}
        onNavigateGuide={handleNavigateGuide}
        onNavigateFaq={handleNavigateFaq}
        onNavigateAbout={handleNavigateAbout}
        onNavigateContact={handleNavigateContact}
      />

      <main>
        {pageView === 'faq' ? (
          <FaqPage
            t={t}
            initialOpenId={faqFocus.faqId}
            focusVersion={faqFocus.version}
            onBackHome={() => handleNavigateHome('home')}
            onOpenGuide={() => handleNavigateGuide()}
            onOpenStudio={() => handleNavigateHome('color-catalog')}
          />
        ) : pageView === 'guide' ? (
          <GuidePage
            lang={lang}
            t={t}
            products={productsData}
            activeColor={activeColor}
            initialSection={guideFocus.sectionId}
            initialFabric={guideFocus.fabric}
            focusVersion={guideFocus.version}
            onSelectColor={handleSelectColor}
            onBackHome={() => handleNavigateHome('home')}
            onOpenShop={(preset) => handleNavigateShop(preset)}
          />
        ) : pageView === 'about' ? (
          <AboutPage
            logoUrl={logoUrl}
            t={t}
            onBackHome={() => handleNavigateHome('home')}
            onOpenShop={() => handleNavigateShop({ category: 'all' })}
            onOpenStudio={() => handleNavigateHome('color-catalog')}
            onOpenContact={handleNavigateContact}
          />
        ) : pageView === 'contact' ? (
          <ContactPage
            logoUrl={logoUrl}
            lang={lang}
            t={t}
            onBackHome={() => handleNavigateHome('home')}
            onOpenStudio={() => handleNavigateHome('color-catalog')}
          />
        ) : pageView === 'shop' ? (
          <ShopPage
            lang={lang}
            t={t}
            products={productsData}
            initialPreset={shopPreset}
            presetVersion={shopPresetVersion}
            onBackHome={() => handleNavigateHome('home')}
            onOpenDetail={(id) => setDetailProductId(id)}
          />
        ) : (
          <>
            <HeroCarousel t={t} />

            <ProductCatalog lang={lang} t={t} />

            <FabricGuide
              lang={lang}
              t={t}
              activeColor={activeColor}
              onSelectColor={handleSelectColor}
              onOpenGuide={handleNavigateGuide}
            />

            <AboutSection t={t} onOpenAbout={handleNavigateAbout} />

            <FaqSection t={t} onOpenFaq={handleNavigateFaq} />
          </>
        )}
      </main>

      <Footer
        logoUrl={logoUrl}
        lang={lang}
        t={t}
        onNavigateAbout={handleNavigateAbout}
        onNavigateContact={handleNavigateContact}
        onNavigateShop={() => handleNavigateShop({ category: 'all' })}
        onNavigateGuide={handleNavigateGuide}
        onNavigateFaq={handleNavigateFaq}
      />

      <FloatingWhatsApp t={t} />

      <SearchModal
        open={searchOpen}
        lang={lang}
        t={t}
        products={productsData}
        onClose={() => setSearchOpen(false)}
        onPickProduct={(product) =>
          handleNavigateShop({
            category: product.categoryKey,
            productId: product.id,
            label: product.name,
          })
        }
        onPickCategory={(cat) =>
          handleNavigateShop({
            category: cat,
            label: t.catalog.categories[cat],
          })
        }
        onPickPage={(page, sectionId) => {
          if (page === 'home') handleNavigateHome(sectionId || 'home');
          else if (page === 'shop') handleNavigateShop({ category: 'all' });
          else if (page === 'guide') handleNavigateGuide();
          else if (page === 'about') handleNavigateAbout();
          else if (page === 'faq') handleNavigateFaq();
          else if (page === 'contact') handleNavigateContact();
        }}
        onPickGuide={(opts) => handleNavigateGuide(opts)}
        onPickFaqItem={(faqId) => handleNavigateFaq(faqId)}
        onPickColorCatalog={() => handleNavigateHome('color-catalog')}
        onSearchInShop={(q) =>
          handleNavigateShop({
            category: 'all',
            searchQuery: q,
            label: lang === 'en' ? `Search: "${q}"` : `Hasil Pencarian: "${q}"`,
          })
        }
        onPickColor={(c) => {
          handleSelectColor(c);
          handleNavigateHome('color-catalog');
        }}
      />

      <DetailModal
        productId={detailProductId}
        lang={lang}
        t={t}
        products={productsData}
        onClose={() => setDetailProductId(null)}
      />
    </div>
  );
}
