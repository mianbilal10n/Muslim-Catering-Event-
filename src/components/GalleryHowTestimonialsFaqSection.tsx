import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Quote,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppLink,
  type GalleryFilterKey,
  type GalleryItem,
  type Language,
} from '../config/businessConfig';
import { MughalDivider, ResilientImage } from './MughalOrnaments';

interface GalleryHowTestimonialsFaqSectionProps {
  lang: Language;
}

const GALLERY_FILTERS: { key: GalleryFilterKey; en: string; ur: string }[] = [
  { key: 'all', en: 'All', ur: 'تمام' },
  { key: 'stage', en: 'Stage', ur: 'اسٹیج' },
  { key: 'entrance', en: 'Entrance', ur: 'داخلی راستہ' },
  { key: 'table', en: 'Table Settings', ur: 'ٹیبل سیٹنگ' },
  { key: 'lighting', en: 'Lighting', ur: 'لائٹنگ' },
];

export function GalleryHowTestimonialsFaqSection({
  lang,
}: GalleryHowTestimonialsFaqSectionProps) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilterKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(BUSINESS_CONFIG.faqs[0]?.id ?? null);

  const filteredGallery: GalleryItem[] =
    galleryFilter === 'all'
      ? BUSINESS_CONFIG.galleryItems
      : BUSINESS_CONFIG.galleryItems.filter((item) => item.category === galleryFilter);

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const currentReview = BUSINESS_CONFIG.testimonials[reviewIndex];

  return (
    <>
      {/* 7. DECOR GALLERY WITH MASONRY & LIGHTBOX (Rich Noir) */}
      <section
        id="gallery"
        className="relative bg-[#0E0B0D] bg-jali-pattern text-[#F7EDE8] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p
                className={`text-xs sm:text-sm text-[#E3C98F] mb-3 ${
                  lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
                }`}
              >
                {lang === 'ur' ? 'سجاوٹ اور روشنیوں کا ذوق' : 'Decor Portfolio'}
              </p>
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7EDE8] [text-wrap:balance] ${
                  lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
                }`}
              >
                {lang === 'ur'
                  ? 'اسٹیج، داخلی راستے اور شاہی دسترخوان کی جھلکیاں'
                  : 'Stages, Walkways & Candlelit Tables'}
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="group"
              aria-label={lang === 'ur' ? 'گیلری فلٹر' : 'Filter decor gallery'}
              className="flex flex-wrap items-center gap-2"
            >
              {GALLERY_FILTERS.map((f) => {
                const active = galleryFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(f.key);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'bg-champagne-gradient text-[#0E0B0D] border-transparent'
                        : 'border-[#E3C98F]/25 text-[#F7EDE8]/80 hover:border-[#E3C98F] hover:text-[#E3C98F]'
                    } ${lang === 'ur' ? 'font-urdu text-sm py-1' : ''}`}
                  >
                    {f[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item, idx) => {
              const useArchMask = item.category === 'entrance' || idx === 0;
              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid group relative bg-[#161013] border border-[#E3C98F]/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title[lang]} in lightbox`}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F]"
                  >
                    <div
                      className={`relative overflow-hidden ${item.aspectClass} ${
                        useArchMask ? 'arch-frame mt-3 mx-3' : ''
                      }`}
                    >
                      <ResilientImage
                        src={item.image.url}
                        alt={item.image.alt[lang]}
                        fallbackTitle={item.title[lang]}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0E0B0D]/20 group-hover:bg-[#0E0B0D]/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-11 h-11 rounded-full bg-[#0E0B0D]/80 border border-[#E3C98F]/60 flex items-center justify-center text-[#E3C98F]">
                          <ZoomIn className="w-5 h-5" />
                        </span>
                      </div>
                    </div>

                    <figcaption className="p-5">
                      <div className="text-xs text-[#E3C98F] mb-1.5">
                        <span className={lang === 'ur' ? 'font-urdu text-sm' : 'tracking-wider'}>
                          {item.categoryLabel[lang]}
                        </span>
                      </div>
                      <h3
                        className={`font-display text-lg font-medium text-[#F7EDE8] group-hover:text-[#E3C98F] transition-colors ${
                          lang === 'ur' ? 'font-urdu text-xl' : ''
                        }`}
                      >
                        {item.title[lang]}
                      </h3>
                      <p
                        className={`mt-1 text-xs sm:text-sm text-[#F7EDE8]/70 ${
                          lang === 'ur' ? 'font-urdu text-sm leading-[1.9]' : ''
                        }`}
                      >
                        {item.caption[lang]}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Dialog */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title[lang]}
          className="fixed inset-0 z-50 bg-[#0E0B0D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#161013] border border-[#E3C98F]/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-11 h-11 bg-[#0E0B0D]/80 border border-[#E3C98F]/40 text-[#F7EDE8] hover:text-[#E3C98F] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-8 bg-[#0E0B0D] max-h-[65vh] lg:max-h-[75vh] overflow-hidden flex items-center justify-center">
                <ResilientImage
                  src={activeLightboxItem.image.url}
                  alt={activeLightboxItem.image.alt[lang]}
                  fallbackTitle={activeLightboxItem.title[lang]}
                  className="w-full h-full object-contain max-h-[65vh] lg:max-h-[75vh]"
                />
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-s border-[#E3C98F]/20">
                <div>
                  <span className="text-xs text-[#E3C98F] tracking-widest uppercase">
                    {activeLightboxItem.categoryLabel[lang]}
                  </span>
                  <h3
                    className={`mt-2 font-display text-2xl font-medium text-[#F7EDE8] ${
                      lang === 'ur' ? 'font-urdu text-2xl leading-[1.85]' : ''
                    }`}
                  >
                    {activeLightboxItem.title[lang]}
                  </h3>
                  <p
                    className={`mt-3 text-sm text-[#F7EDE8]/78 leading-relaxed ${
                      lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                    }`}
                  >
                    {activeLightboxItem.caption[lang]}
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  <a
                    href={buildWhatsAppLink(
                      lang === 'ur'
                        ? `السلام علیکم، مجھے "${activeLightboxItem.title.ur}" جیسی سجاوٹ کے بارے میں معلومات درکار ہیں۔`
                        : `Assalam-o-Alaikum, I would like to inquire about the "${activeLightboxItem.title.en}" decor style.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0E0B0D] bg-champagne-gradient hover:brightness-110 ${
                      lang === 'ur' ? 'font-urdu text-base py-2' : ''
                    }`}
                  >
                    <span>
                      {lang === 'ur' ? 'اس ڈیزائن پر بات کریں' : 'Inquire About This Look'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  {filteredGallery.length > 1 && (
                    <div className="flex items-center justify-between pt-3 border-t border-[#E3C98F]/15">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((prev) =>
                            prev === null
                              ? 0
                              : (prev - 1 + filteredGallery.length) % filteredGallery.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-[#E3C98F] hover:text-[#F5E5BF] py-2 px-2 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>{lang === 'ur' ? 'پچھلی' : 'Previous'}</span>
                      </button>

                      <span className="text-xs text-[#F7EDE8]/60 tabular-nums">
                        {(lightboxIndex ?? 0) + 1} / {filteredGallery.length}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((prev) =>
                            prev === null ? 0 : (prev + 1) % filteredGallery.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-[#E3C98F] hover:text-[#F5E5BF] py-2 px-2 cursor-pointer"
                      >
                        <span>{lang === 'ur' ? 'اگلی' : 'Next'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. HOW IT WORKS (4 Animated Steps — Deep Burgundy Gradient) */}
      <section className="relative bg-gradient-to-b from-[#380A17] to-[#1A080E] text-[#F7EDE8] py-20 lg:py-24 border-y border-[#E3C98F]/20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p
              className={`text-xs sm:text-sm text-[#E3C98F] mb-3 ${
                lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {lang === 'ur' ? 'طریقہ کار' : 'Seamless Planning'}
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7EDE8] [text-wrap:balance] ${
                lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
              }`}
            >
              {lang === 'ur'
                ? 'آپ کی تقریب کے انتظام کے چار آسان مراحل'
                : 'From First Message to Last Toast'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {BUSINESS_CONFIG.howItWorks.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pt-6 border-t border-[#E3C98F]/35"
              >
                <span className="font-display text-4xl font-semibold text-[#E3C98F]/90 tabular-nums">
                  {step.step}
                </span>
                <h3
                  className={`mt-4 font-display text-xl font-medium text-[#F7EDE8] ${
                    lang === 'ur' ? 'font-urdu text-2xl' : ''
                  }`}
                >
                  {step.title[lang]}
                </h3>
                <p
                  className={`mt-2.5 text-sm text-[#F7EDE8]/78 leading-relaxed ${
                    lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                  }`}
                >
                  {step.description[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS CAROUSEL (Editable Placeholders — Blush Ivory) */}
      <section className="relative bg-[#F7EDE8] text-[#261C1E] py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <p
            className={`text-xs sm:text-sm text-[#5A1428] font-medium mb-3 ${
              lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
            }`}
          >
            {lang === 'ur' ? 'میزبانوں کے تاثرات' : 'Client Reflections'}
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-semibold text-[#0E0B0D] mb-10 ${
              lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
            }`}
          >
            {lang === 'ur' ? 'خاندانوں کا اعتماد اور آراء' : 'Words From Our Hosts'}
          </h2>

          <div className="relative bg-white/80 border border-[#5A1428]/20 p-8 sm:p-12 lg:p-14">
            <Quote className="w-8 h-8 text-[#C98B7B] mx-auto mb-6 opacity-80" strokeWidth={1.25} />

            <blockquote
              className={`font-display text-xl sm:text-2xl lg:text-[26px] text-[#0E0B0D] leading-relaxed max-w-3xl mx-auto ${
                lang === 'ur' ? 'font-urdu text-2xl leading-[2.1]' : 'italic'
              }`}
            >
              “{currentReview.quote[lang]}”
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[#5A1428]/12 inline-flex flex-col items-center">
              <cite
                className={`not-italic font-medium text-base text-[#5A1428] ${
                  lang === 'ur' ? 'font-urdu text-lg' : ''
                }`}
              >
                {currentReview.clientName[lang]}
              </cite>
              <span
                className={`mt-1 text-xs sm:text-sm text-[#261C1E]/70 ${
                  lang === 'ur' ? 'font-urdu text-sm' : ''
                }`}
              >
                {currentReview.eventDetail[lang]}
              </span>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setReviewIndex(
                    (prev) =>
                      (prev - 1 + BUSINESS_CONFIG.testimonials.length) %
                      BUSINESS_CONFIG.testimonials.length
                  )
                }
                className="w-11 h-11 border border-[#5A1428]/25 text-[#5A1428] hover:bg-[#5A1428] hover:text-[#F7EDE8] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {BUSINESS_CONFIG.testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show testimonial slot ${idx + 1}`}
                    onClick={() => setReviewIndex(idx)}
                    className={`h-2 transition-all cursor-pointer ${
                      idx === reviewIndex ? 'w-8 bg-[#5A1428]' : 'w-2.5 bg-[#5A1428]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setReviewIndex((prev) => (prev + 1) % BUSINESS_CONFIG.testimonials.length)
                }
                className="w-11 h-11 border border-[#5A1428]/25 text-[#5A1428] hover:bg-[#5A1428] hover:text-[#F7EDE8] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <MughalDivider variant="dark" className="mt-16" />
        </div>
      </section>

      {/* 10. FAQ ACCORDION (Rich Noir) */}
      <section className="relative bg-[#0E0B0D] text-[#F7EDE8] py-20 lg:py-24 border-b border-[#E3C98F]/15">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p
              className={`text-xs sm:text-sm text-[#E3C98F] mb-3 ${
                lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {lang === 'ur' ? 'عام سوالات' : 'Common Questions'}
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl font-semibold text-[#F7EDE8] ${
                lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
              }`}
            >
              {lang === 'ur' ? 'بکنگ سے قبل اہم معلومات' : 'Planning Details & FAQs'}
            </h2>
          </div>

          <div className="divide-y divide-[#E3C98F]/18 border-y border-[#E3C98F]/18">
            {BUSINESS_CONFIG.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-start group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F]"
                  >
                    <span
                      className={`font-display text-lg sm:text-xl font-medium text-[#F7EDE8] group-hover:text-[#E3C98F] transition-colors ${
                        lang === 'ur' ? 'font-urdu text-xl leading-[1.9]' : ''
                      }`}
                    >
                      {faq.question[lang]}
                    </span>
                    <span className="w-8 h-8 shrink-0 border border-[#E3C98F]/35 flex items-center justify-center text-[#E3C98F]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pe-8">
                      <p
                        className={`text-sm sm:text-base text-[#F7EDE8]/78 leading-relaxed ${
                          lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                        }`}
                      >
                        {faq.answer[lang]}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
