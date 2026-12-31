import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, MapPin, MessageCircle, MessageSquare } from 'lucide-react';
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_MAPS_LINK_URL,
  INSTAGRAM_URL,
  Lang,
  WA_DISPLAY,
  WA_NUMBER,
} from '../data/appData';
import { Translations } from '../data/translations';

interface FooterProps {
  logoUrl: string;
  lang: Lang;
  t: Translations;
  onNavigateAbout?: () => void;
  onNavigateContact?: () => void;
  onNavigateShop?: () => void;
  onNavigateGuide?: () => void;
  onNavigateFaq?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  t,
  onNavigateAbout,
  onNavigateContact,
  onNavigateShop,
  onNavigateGuide,
  onNavigateFaq,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.footer.waGreeting)}`;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="kontak" className="bg-black text-[#d4d4d4] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16">
          {/* Column 1: Newsletter */}
          <div className="lg:col-span-5 lg:pr-10">
            <h3 className="text-xl font-bold text-white tracking-tight mb-2">
              {lang === 'en' ? 'Join our newsletter' : 'Gabung newsletter kami'}
            </h3>
            <p className="text-xs sm:text-sm text-[#a3a3a3] leading-relaxed max-w-sm mb-6">
              {lang === 'en'
                ? 'Get product promo information, fabric updates, and news straight to your email.'
                : 'Dapatkan info promo produk, update stok kain, dan kabar terbaru lewat email.'}
            </p>
            <form onSubmit={handleSubscribe} className="max-w-sm">
              <div className="flex items-center border-b border-[#525252] focus-within:border-white transition-colors pb-2.5 gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="E-MAIL"
                  aria-label="Email address"
                  required
                  className="w-full bg-transparent text-xs tracking-wider text-white placeholder-[#737373] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={lang === 'en' ? 'Subscribe newsletter' : 'Daftar newsletter'}
                  className="text-[#a3a3a3] hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#22c55e]">
                  <Check className="w-3.5 h-3.5" />
                  {lang === 'en'
                    ? 'Thanks! Your email has been noted.'
                    : 'Terima kasih! Email kamu sudah dicatat.'}
                </p>
              )}
            </form>
          </div>

          {/* Column 2: About Us + Help & Support */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">
                {lang === 'en' ? 'About Us' : 'Tentang Kami'}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#a3a3a3]">
                {onNavigateAbout && (
                  <li>
                    <button
                      type="button"
                      onClick={onNavigateAbout}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {lang === 'en' ? 'About Peek Me' : 'Tentang Peek Me'}
                    </button>
                  </li>
                )}
                <li>
                  {onNavigateShop ? (
                    <button
                      type="button"
                      onClick={onNavigateShop}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {lang === 'en' ? 'Product Catalog' : 'Katalog Produk'}
                    </button>
                  ) : (
                    <a href="#belanja" className="hover:text-white transition-colors">
                      {lang === 'en' ? 'Product Catalog' : 'Katalog Produk'}
                    </a>
                  )}
                </li>
                <li>
                  {onNavigateContact ? (
                    <button
                      type="button"
                      onClick={onNavigateContact}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {lang === 'en' ? 'Contact' : 'Kontak'}
                    </button>
                  ) : (
                    <a href="#kontak" className="hover:text-white transition-colors">
                      {lang === 'en' ? 'Contact' : 'Kontak'}
                    </a>
                  )}
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">
                {lang === 'en' ? 'Help & Support' : 'Bantuan & Panduan'}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#a3a3a3]">
                <li>
                  {onNavigateGuide ? (
                    <button
                      type="button"
                      onClick={onNavigateGuide}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t.footer.linkGuide}
                    </button>
                  ) : (
                    <a href="#panduan" className="hover:text-white transition-colors">
                      {t.footer.linkGuide}
                    </a>
                  )}
                </li>
                <li>
                  <a href="#color-catalog" className="hover:text-white transition-colors">
                    {t.footer.linkColor}
                  </a>
                </li>
                {onNavigateFaq && (
                  <li>
                    <button
                      type="button"
                      onClick={onNavigateFaq}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t.nav.faq}
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Column 3: Head Office */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">
              {lang === 'en' ? 'Head Office' : 'Workshop & Kantor'}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#a3a3a3] leading-relaxed">
              <li>
                <a
                  href={CONTACT_MAPS_LINK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_ADDRESS}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {WA_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="text-xs text-[#737373] pt-1">{t.footer.hours}</li>
            </ul>
          </div>

          {/* Column 4: Social Icons + Quick Chat Links */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @peekmeapparel"
                title="Instagram @peekmeapparel"
                className="w-8 h-8 rounded-lg bg-[#e5e5e5] hover:bg-white text-black flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${WA_DISPLAY}`}
                title={`WhatsApp ${WA_DISPLAY}`}
                className="w-8 h-8 rounded-lg bg-[#e5e5e5] hover:bg-white text-black flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={`Email ${CONTACT_EMAIL}`}
                title={`Email ${CONTACT_EMAIL}`}
                className="w-8 h-8 rounded-lg bg-[#e5e5e5] hover:bg-white text-black flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_MAPS_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Peek Me Apparel"
                title="Google Maps Peek Me Apparel"
                className="w-8 h-8 rounded-lg bg-[#e5e5e5] hover:bg-white text-black flex items-center justify-center transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-white hover:text-[#f97316] transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{lang === 'en' ? 'Chat WhatsApp' : 'Chat WhatsApp'}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-white hover:text-[#f97316] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>@peekmeapparel</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#737373]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
