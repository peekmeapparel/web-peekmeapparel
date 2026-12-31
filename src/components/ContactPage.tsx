import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Store,
} from 'lucide-react';
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_MAPS_DIR_URL,
  CONTACT_MAPS_EMBED_URL,
  CONTACT_MAPS_LINK_URL,
  INSTAGRAM_URL,
  Lang,
  WA_DISPLAY,
  WA_NUMBER,
} from '../data/appData';
import { Translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface ContactPageProps {
  logoUrl: string;
  lang: Lang;
  t: Translations;
  onBackHome: () => void;
  onOpenStudio: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  logoUrl,
  lang,
  t,
  onBackHome,
  onOpenStudio,
}) => {
  const [senderName, setSenderName] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const topic = t.contactPage.formTopics[topicIndex] || t.contactPage.formTopics[0];

  const waFaqHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    t.contactPage.waFaqText
  )}`;
  const waFeedbackHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    t.contactPage.waFeedbackText
  )}`;
  const waGeneralHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    t.footer.waGreeting
  )}`;

  const composedText = [
    lang === 'en' ? 'Hi Peek Me Apparel,' : 'Halo Peek Me Apparel,',
    `${lang === 'en' ? 'Name / Brand' : 'Nama / Brand'}: ${senderName.trim() || '-'}`,
    `${lang === 'en' ? 'Topic' : 'Topik'}: ${topic}`,
    '',
    message.trim() || (lang === 'en' ? '(Please share more details)' : '(Saya ingin konsultasi lebih lanjut)'),
  ].join('\n');

  const waFormHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(composedText)}`;
  const mailtoFormHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Peek Me Apparel] ${topic} - ${senderName.trim() || (lang === 'en' ? 'Customer' : 'Pelanggan')}`
  )}&body=${encodeURIComponent(composedText)}`;

  return (
    <section className="bg-white min-h-[75vh] border-b border-[#d4d4d4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Top Two-Column Section matching attached reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-14">
          {/* Left: Breadcrumb, Heading, and Contact Details */}
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#737373] mb-3"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="font-bold text-[#0d0d0d] hover:text-[#f97316] transition-colors cursor-pointer"
              >
                {t.contactPage.breadcrumbHome}
              </button>
              <span>/</span>
              <span>{t.contactPage.breadcrumbContact}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#0d0d0d] mb-3">
              {t.contactPage.title}
            </h1>
            <div className="w-12 h-[3px] rounded-full bg-[#f97316] mb-5" />
            <p className="text-sm sm:text-[15px] text-[#525252] leading-relaxed max-w-xl mb-10">
              {t.contactPage.subtitle}
            </p>

            {/* Email + WhatsApp side-by-side row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-full bg-[#0d0d0d] border border-[#0d0d0d] group-hover:border-[#f97316] text-white flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-5 h-5 text-[#e4cea4]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0d0d0d]">{t.contactPage.emailLabel}</p>
                  <p className="text-sm text-[#525252] group-hover:text-[#f97316] transition-colors break-all">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </a>

              <a
                href={waGeneralHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-full bg-[#22c55e] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0d0d0d]">{t.contactPage.csLabel}</p>
                  <p className="text-sm text-[#525252] group-hover:text-[#0d0d0d] transition-colors tabular-nums font-medium">
                    {WA_DISPLAY}
                  </p>
                </div>
              </a>
            </div>

            {/* Operating Hours + Instagram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#f8f8f8] border border-[#d4d4d4] text-[#0d0d0d] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#f97316]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0d0d0d] mb-1">
                    {t.contactPage.hoursLabel}
                  </p>
                  <ul className="space-y-1 text-sm text-[#525252] list-disc list-inside">
                    {t.contactPage.hoursItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#f8f8f8] border border-[#d4d4d4] text-[#0d0d0d] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-[#0d0d0d]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0d0d0d]">
                    {t.contactPage.instagramLabel}
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#525252] hover:text-[#f97316] transition-colors font-semibold"
                  >
                    @peekmeapparel
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Action Card (Brand-styled speech bubble card matching reference) */}
          <div className="lg:col-span-5 flex flex-col items-stretch lg:items-end">
            <div className="relative w-full max-w-sm bg-white rounded-2xl border border-[#d4d4d4] shadow-lg p-6 sm:p-7">
              <p className="text-sm text-[#2e2e2e] leading-relaxed mb-4">
                {t.contactPage.helperGreetingPrefix}{' '}
                <strong className="text-[#0d0d0d]">{t.contactPage.helperBrand}</strong>{' '}
                {t.contactPage.helperQuestion}
              </p>

              <div className="space-y-2.5">
                <a
                  href={waFaqHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold tracking-wide border border-[#0d0d0d] hover:border-[#f97316] transition-colors"
                >
                  {t.contactPage.helperBtnFaq}
                </a>
                <a
                  href={waFeedbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#171717] text-white text-xs font-bold tracking-wide border border-[#171717] hover:border-[#f97316] transition-colors"
                >
                  {t.contactPage.helperBtnFeedback}
                </a>
                <button
                  type="button"
                  onClick={onOpenStudio}
                  className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#f8f8f8] text-[#0d0d0d] text-xs font-bold tracking-wide border border-[#d4d4d4] hover:border-[#0d0d0d] transition-colors cursor-pointer"
                >
                  {t.contactPage.helperBtnStudio}
                </button>
              </div>

              {/* Speech bubble notch */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -bottom-2.5 right-12 w-5 h-5 bg-white border-r border-b border-[#d4d4d4] rounded-br-sm rotate-45"
              />
            </div>

            <div className="hidden lg:flex items-center gap-3 mt-7 mr-4">
              <div className="bg-[#0d0d0d] rounded-xl px-4 py-2 border border-[#2e2e2e] shadow-md">
                <BrandLogo logoUrl={logoUrl} className="h-10 w-auto" />
              </div>
            </div>
          </div>
        </div>

        {/* Store Location Section (Bandung + Embedded Map) */}
        <div className="border-t border-[#d4d4d4] pt-12 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl border-2 border-[#0d0d0d] bg-[#f8f8f8] flex items-center justify-center shrink-0">
                <Store className="w-8 h-8 text-[#0d0d0d]" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0d0d0d]">
                  {t.contactPage.cityLabel}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f97316] mt-1">
                  Open 24 Hours
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-[#0d0d0d] mb-1.5">
                  {t.contactPage.storeName}
                </h3>
                <p className="text-sm text-[#2e2e2e] flex items-start gap-2 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                  <span>{CONTACT_ADDRESS}</span>
                </p>
                <div className="mt-2 space-y-0.5 text-sm text-[#525252] pl-6">
                  <p className="tabular-nums">WhatsApp: {WA_DISPLAY}</p>
                  <p>Email: {CONTACT_EMAIL}</p>
                </div>
              </div>

              {/* Map Embed Container */}
              <div className="relative rounded-2xl border border-[#d4d4d4] bg-[#f8f8f8] overflow-hidden shadow-sm">
                <iframe
                  title="Peek Me Apparel Bandung Location"
                  src={CONTACT_MAPS_EMBED_URL}
                  className="w-full h-64 sm:h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <a
                    href={CONTACT_MAPS_LINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#0d0d0d] text-xs font-bold border border-[#d4d4d4] shadow hover:border-[#0d0d0d] transition-colors"
                  >
                    <span>{t.contactPage.openInMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="absolute bottom-3 left-3">
                  <a
                    href={CONTACT_MAPS_DIR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold border border-[#0d0d0d] shadow hover:border-[#f97316] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#f97316]" />
                    <span>{t.contactPage.directionsBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Message Form (sends directly via WA or Email) */}
        <div className="border-t border-[#d4d4d4] pt-12">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0d0d0d] mb-2">
              {t.contactPage.formTitle}
            </h2>
            <div className="w-10 h-[3px] rounded-full bg-[#f97316] mb-3" />
            <p className="text-sm text-[#525252] mb-6">{t.contactPage.formSub}</p>

            <div className="bg-[#f8f8f8] rounded-2xl border border-[#d4d4d4] p-5 sm:p-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-xs font-bold text-[#0d0d0d] mb-1.5"
                  >
                    {t.contactPage.formName}
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={t.contactPage.formNamePlaceholder}
                    className="w-full rounded-xl bg-white border border-[#d4d4d4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contactTopic"
                    className="block text-xs font-bold text-[#0d0d0d] mb-1.5"
                  >
                    {t.contactPage.formTopic}
                  </label>
                  <select
                    id="contactTopic"
                    value={topicIndex}
                    onChange={(e) => setTopicIndex(Number(e.target.value))}
                    className="w-full rounded-xl bg-white border border-[#d4d4d4] px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#f97316]"
                  >
                    {t.contactPage.formTopics.map((tp, idx) => (
                      <option key={tp} value={idx}>
                        {tp}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contactMessage"
                  className="block text-xs font-bold text-[#0d0d0d] mb-1.5"
                >
                  {t.contactPage.formMessage}
                </label>
                <textarea
                  id="contactMessage"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactPage.formMessagePlaceholder}
                  className="w-full rounded-xl bg-white border border-[#d4d4d4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={waFormHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 px-4 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] transition-colors"
                >
                  {t.contactPage.formSendWa}
                </a>
                <a
                  href={mailtoFormHref}
                  className="flex-1 text-center py-3 px-4 rounded-xl bg-white text-[#0d0d0d] text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:bg-[#f2f2f2] transition-colors"
                >
                  {t.contactPage.formSendEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#d4d4d4]">
          <button
            type="button"
            onClick={onBackHome}
            className="text-xs font-bold uppercase tracking-wider text-[#525252] hover:text-[#0d0d0d] cursor-pointer"
          >
            {t.contactPage.backToHome}
          </button>
        </div>
      </div>
    </section>
  );
};
