import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import {
  BRAND_LABEL_PDF_URL,
  PRINTING_DTF_IMG,
  PRINTING_SABLON_IMG,
} from '../data/appData';
import { Translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface AboutPageProps {
  logoUrl: string;
  t: Translations;
  onBackHome: () => void;
  onOpenShop: () => void;
  onOpenStudio: () => void;
  onOpenContact: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  logoUrl,
  t,
  onBackHome,
  onOpenShop,
  onOpenStudio,
  onOpenContact,
}) => {
  return (
    <div className="bg-white">
      {/* 1. Full-Width Hero Banner (matching reference screenshot 1 in Peek Me palette) */}
      <section className="relative bg-[#0d0d0d] text-white overflow-hidden border-b border-[#2e2e2e]">
        <div className="absolute inset-0 hero-knit-bg opacity-35" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-[#171717]/60"
          aria-hidden="true"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#d4d4d4] mb-4"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="font-bold text-white hover:text-[#f97316] transition-colors cursor-pointer"
            >
              {t.aboutPage.breadcrumbHome}
            </button>
            <span>/</span>
            <span className="text-[#e4cea4]">{t.aboutPage.breadcrumbAbout}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
            {t.aboutPage.heroTitle}
          </h1>
          <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-5" />
          <p className="text-sm sm:text-base text-[#d4d4d4] max-w-2xl leading-relaxed">
            {t.aboutPage.heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Staggered Two-Paragraph Brand Intro (matching reference screenshot 1 white band) */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#d4d4d4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xl sm:text-2xl lg:text-[26px] font-medium text-[#2e2e2e] leading-relaxed max-w-4xl mb-10 sm:mb-14">
            {t.aboutPage.introLead}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-start-5 md:col-span-8">
              <p className="text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                {t.aboutPage.introDetail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Production Facilities Section with Real DTF & Sablon Photos */}
      <section className="bg-[#0d0d0d] text-white py-16 sm:py-24 border-b border-[#2e2e2e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e4cea4] mb-2">
                {t.aboutPage.facilityKicker}
              </p>
              <h2 className="inline-block rounded-xl bg-[#f97316] text-white text-xl sm:text-2xl font-extrabold px-4 py-1.5 tracking-tight">
                {t.aboutPage.facilityTitle}
              </h2>
            </div>
            <p className="text-sm text-[#a3a3a3] max-w-md leading-relaxed">
              {t.aboutPage.facilitySub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            {/* Printing Sablon Card */}
            <article className="bg-[#171717] rounded-2xl border border-[#2e2e2e] hover:border-[#f97316] transition-colors flex flex-col overflow-hidden group">
              <div className="relative aspect-[4/3] bg-[#0d0d0d] overflow-hidden">
                <img
                  src={PRINTING_SABLON_IMG}
                  alt={t.aboutPage.sablonTitle}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-lg bg-[#0d0d0d]/90 text-[#e4cea4] border border-[#2e2e2e] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  {t.aboutPage.sablonTag}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                  {t.aboutPage.sablonTitle}
                </h3>
                <p className="text-sm text-[#d4d4d4] leading-relaxed">
                  {t.aboutPage.sablonDesc}
                </p>
              </div>
            </article>

            {/* DTF Printing Card */}
            <article className="bg-[#171717] rounded-2xl border border-[#2e2e2e] hover:border-[#f97316] transition-colors flex flex-col overflow-hidden group">
              <div className="relative aspect-[4/3] bg-[#0d0d0d] overflow-hidden">
                <img
                  src={PRINTING_DTF_IMG}
                  alt={t.aboutPage.dtfTitle}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-lg bg-[#0d0d0d]/90 text-[#e4cea4] border border-[#2e2e2e] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  {t.aboutPage.dtfTag}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                  {t.aboutPage.dtfTitle}
                </h3>
                <p className="text-sm text-[#d4d4d4] leading-relaxed">
                  {t.aboutPage.dtfDesc}
                </p>
              </div>
            </article>
          </div>

          {/* 20s / 24s / 30s Fabric Thickness Education Strip */}
          <div className="border-t border-[#2e2e2e] pt-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e4cea4] mb-5">
              {t.aboutPage.thicknessKicker}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {t.aboutPage.thicknessItems.map((item) => (
                <div
                  key={item.code}
                  className="bg-[#171717] rounded-2xl border border-[#2e2e2e] p-5 flex flex-col"
                >
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="text-3xl font-bold text-[#e4cea4] tabular-nums">
                      {item.code}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#a3a3a3] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Story Behind the Brand (matching reference screenshot 2) */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#d4d4d4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d0d0d] tracking-tight mb-3">
                {t.aboutPage.storyTitle}
              </h2>
              <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-7" />
              <div className="space-y-4 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                {t.aboutPage.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center gap-6">
              <div className="w-full max-w-sm bg-[#0d0d0d] rounded-2xl border border-[#2e2e2e] p-10 flex items-center justify-center shadow-xl">
                <BrandLogo logoUrl={logoUrl} className="w-full max-w-[260px] h-auto" />
              </div>

              {/* Official Brand Label & Hangtag Spec Preview (from uploaded LABEL PDF) */}
              <div className="w-full max-w-sm bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d0d0d]">
                  <span className="w-7 h-7 rounded-lg bg-[#0d0d0d] flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 h-3.5 text-[#f97316]" />
                  </span>
                  <span>{t.aboutPage.labelCardTitle}</span>
                </div>
                <p className="italic text-xs sm:text-[13px] text-[#2e2e2e] leading-relaxed border-l-2 border-l-[#e4cea4] pl-3">
                  {t.aboutPage.labelCardQuote}
                </p>
                <p className="text-[11px] font-semibold text-[#737373]">
                  {t.aboutPage.labelCardMeta}
                </p>
                <a
                  href={BRAND_LABEL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0d0d0d] hover:text-[#f97316] transition-colors pt-1"
                >
                  <span>{t.aboutPage.labelCardBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vision & Mission Centered Band (matching reference screenshot 3) */}
      <section className="relative bg-[#f8f8f8] py-20 sm:py-28 border-b border-[#d4d4d4] overflow-hidden">
        <div className="absolute inset-0 hero-knit-bg opacity-[0.04]" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Vision */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d0d0d] tracking-tight mb-3">
              {t.aboutPage.visionTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mx-auto mb-6" />
            <p className="text-base sm:text-lg font-semibold text-[#2e2e2e] leading-relaxed max-w-2xl mx-auto">
              {t.aboutPage.visionText}
            </p>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d0d0d] tracking-tight mb-3">
              {t.aboutPage.missionTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mx-auto mb-7" />
            <div className="space-y-4 max-w-2xl mx-auto">
              {t.aboutPage.missionItems.map((item, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15px] font-semibold text-[#2e2e2e] leading-relaxed"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* CTA Actions */}
          <div className="mt-14 pt-8 border-t border-[#d4d4d4] flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenShop}
              className="px-6 py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors cursor-pointer"
            >
              {t.aboutPage.ctaCatalog}
            </button>
            <button
              type="button"
              onClick={onOpenStudio}
              className="px-6 py-3 rounded-xl bg-white text-[#0d0d0d] text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:bg-[#f2f2f2] transition-colors cursor-pointer"
            >
              {t.aboutPage.ctaStudio}
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-6 py-3 rounded-xl bg-white text-[#525252] text-xs font-bold uppercase tracking-wider border border-[#d4d4d4] hover:border-[#0d0d0d] hover:text-[#0d0d0d] transition-colors cursor-pointer"
            >
              {t.aboutPage.ctaContact}
            </button>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-bold uppercase tracking-wider text-[#737373] hover:text-[#0d0d0d] cursor-pointer"
            >
              {t.aboutPage.backToHome}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
