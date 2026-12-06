import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppLink,
  type Language,
  type MenuCategoryKey,
} from '../config/businessConfig';
import { MagneticAnchor, MughalDivider } from './MughalOrnaments';

interface MenuAndPackagesSectionProps {
  lang: Language;
}

export function MenuAndPackagesSection({ lang }: MenuAndPackagesSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuCategoryKey>('bbq');

  const activeCategory =
    BUSINESS_CONFIG.menuCategories.find((c) => c.key === activeTab) ||
    BUSINESS_CONFIG.menuCategories[0];

  const customMenuHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم، میں اپنی تقریب کے لیے کسٹم مینیو اور فی کس قیمت معلوم کرنا چاہتا/چاہتی ہوں۔'
      : 'Assalam-o-Alaikum, I would like to request per-head pricing and customize a catering menu.'
  );

  return (
    <>
      {/* 5. SIGNATURE MENU SHOWCASE (Rich Noir) */}
      <section
        id="menu"
        className="relative bg-[#0E0B0D] bg-jali-pattern text-[#F7EDE8] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p
                className={`text-xs sm:text-sm text-[#E3C98F] mb-3 ${
                  lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
                }`}
              >
                {lang === 'ur' ? 'دعوتِ خاص' : 'Signature Culinary Archive'}
              </p>
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7EDE8] leading-tight [text-wrap:balance] ${
                  lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
                }`}
              >
                {lang === 'ur'
                  ? 'کراچی کے روایتی ذائقے، تازہ تیاری کے ساتھ'
                  : 'Curated Pakistani Dawat Menus'}
              </h2>
            </div>

            <a
              href={customMenuHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-sm font-medium text-[#E3C98F] border-b border-[#E3C98F]/45 pb-1 hover:border-[#E3C98F] hover:text-[#F5E5BF] transition-colors self-start lg:self-auto whitespace-nowrap ${
                lang === 'ur' ? 'font-urdu text-base' : ''
              }`}
            >
              <span>
                {lang === 'ur'
                  ? 'مکمل مینیو کوٹیشن واٹس ایپ پر حاصل کریں'
                  : 'Request Custom Menu Quote on WhatsApp'}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Desktop & Tablet Tabbed Interface (hidden on phones) */}
          <div className="hidden md:block">
            <div
              role="tablist"
              aria-label={lang === 'ur' ? 'مینیو کی اقسام' : 'Menu categories'}
              className="flex flex-wrap items-center gap-2 border-b border-[#E3C98F]/20 pb-3 mb-10"
            >
              {BUSINESS_CONFIG.menuCategories.map((cat) => {
                const isSelected = cat.key === activeTab;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(cat.key)}
                    className={`relative px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F] ${
                      isSelected
                        ? 'text-[#0E0B0D] bg-champagne-gradient'
                        : 'text-[#F7EDE8]/75 hover:text-[#E3C98F]'
                    } ${lang === 'ur' ? 'font-urdu text-base py-1.5' : ''}`}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}
            </div>

            <p
              className={`text-sm text-[#C98B7B] mb-8 ${
                lang === 'ur' ? 'font-urdu text-base' : ''
              }`}
            >
              {activeCategory.subtitle[lang]}
            </p>

            <motion.div
              key={activeCategory.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {activeCategory.items.map((dish, idx) => (
                <article
                  key={dish.id}
                  className="p-6 lg:p-7 bg-[#161013] border border-[#E3C98F]/18 hover:border-[#E3C98F]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-[#E3C98F]/80 tabular-nums">
                        <span>0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeCategory.label[lang]}</span>
                      </div>
                      <span dir="rtl" className="font-urdu text-base text-[#E3C98F] shrink-0">
                        {dish.urduScript}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-display text-xl lg:text-2xl font-medium text-[#F7EDE8] ${
                        lang === 'ur' ? 'font-urdu text-2xl leading-[1.85]' : ''
                      }`}
                    >
                      {dish.name[lang]}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm text-[#F7EDE8]/75 leading-relaxed ${
                        lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                      }`}
                    >
                      {dish.description[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E3C98F]/12 flex items-center justify-between gap-4 text-xs">
                    <span className={`text-[#C98B7B] ${lang === 'ur' ? 'font-urdu text-sm' : ''}`}>
                      {dish.priceLabel[lang]}
                    </span>
                    <a
                      href={buildWhatsAppLink(
                        lang === 'ur'
                          ? `السلام علیکم، براہ کرم "${dish.name.ur}" کی فی کس قیمت بتائیں۔`
                          : `Assalam-o-Alaikum, could you share the per-head quote for ${dish.name.en}?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-[#E3C98F] hover:text-[#F5E5BF] transition-colors whitespace-nowrap ${
                        lang === 'ur' ? 'font-urdu text-sm' : ''
                      }`}
                    >
                      {lang === 'ur' ? 'ریٹ معلوم کریں' : 'Inquire'}
                    </a>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Mobile Stacked List (visible only on phones < 768px) */}
          <div className="md:hidden space-y-10">
            {BUSINESS_CONFIG.menuCategories.map((category) => (
              <div key={category.key} className="border-t border-[#E3C98F]/20 pt-6">
                <h3
                  className={`font-display text-2xl font-semibold text-[#E3C98F] ${
                    lang === 'ur' ? 'font-urdu text-2xl' : ''
                  }`}
                >
                  {category.label[lang]}
                </h3>
                <p
                  className={`mt-1 text-xs text-[#F7EDE8]/70 mb-5 ${
                    lang === 'ur' ? 'font-urdu text-sm' : ''
                  }`}
                >
                  {category.subtitle[lang]}
                </p>

                <div className="space-y-4">
                  {category.items.map((dish) => (
                    <article
                      key={dish.id}
                      className="p-5 bg-[#161013] border border-[#E3C98F]/18"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h4
                          className={`font-display text-lg font-medium text-[#F7EDE8] ${
                            lang === 'ur' ? 'font-urdu text-xl' : ''
                          }`}
                        >
                          {dish.name[lang]}
                        </h4>
                        <span dir="rtl" className="font-urdu text-sm text-[#E3C98F] shrink-0">
                          {dish.urduScript}
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm text-[#F7EDE8]/75 leading-relaxed ${
                          lang === 'ur' ? 'font-urdu text-base leading-[1.95]' : ''
                        }`}
                      >
                        {dish.description[lang]}
                      </p>
                      <div className="mt-3 pt-3 border-t border-[#E3C98F]/10 flex items-center justify-between text-xs">
                        <span className="text-[#C98B7B]">{dish.priceLabel[lang]}</span>
                        <a
                          href={buildWhatsAppLink(
                            `Assalam-o-Alaikum, please share per-head pricing for ${dish.name.en}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#E3C98F] font-medium"
                        >
                          {lang === 'ur' ? 'واٹس ایپ' : 'Ask Quote'}
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EVENT PACKAGES (Blush Ivory, 3 Tiers, Middle Highlighted) */}
      <section
        id="packages"
        className="relative bg-[#F7EDE8] bg-jali-pattern-dark text-[#261C1E] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
            <p
              className={`text-xs sm:text-sm text-[#5A1428] font-medium mb-3 ${
                lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {lang === 'ur' ? 'تقریبات کے پیکیجز' : 'Curated Tiers'}
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0E0B0D] [text-wrap:balance] ${
                lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
              }`}
            >
              {lang === 'ur'
                ? 'آپ کی تقریب کے مطابق تین خاص پیکیجز'
                : 'Catering & Decor Packages'}
            </h2>
            <p
              className={`mt-4 text-sm sm:text-base text-[#261C1E]/80 ${
                lang === 'ur' ? 'font-urdu text-lg leading-[2]' : ''
              }`}
            >
              {lang === 'ur'
                ? 'ہر پیکیج میں مہمانوں کی تعداد اور مینیو کے مطابق تبدیلی کی جا سکتی ہے۔ حتمی قیمت واٹس ایپ پر طے کی جاتی ہے۔'
                : 'Every package is customized to your guest count, venue, and dish selection. All bullet points can be tailored during your consultation.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {BUSINESS_CONFIG.packages.map((pkg, idx) => {
              const isHighlighted = Boolean(pkg.highlighted);
              const quoteHref = buildWhatsAppLink(
                lang === 'ur'
                  ? `السلام علیکم، براہ کرم "${pkg.name.ur}" پیکیج کا کوٹیشن اور تفصیلات ارسال کریں۔`
                  : `Assalam-o-Alaikum, I would like to get a quote on WhatsApp for the ${pkg.whatsappContext}.`
              );

              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`flex flex-col justify-between p-8 lg:p-10 transition-transform duration-300 ${
                    isHighlighted
                      ? 'bg-[#5A1428] text-[#F7EDE8] border-2 border-[#E3C98F] shadow-[0_24px_60px_rgba(90,20,40,0.22)] lg:-translate-y-3'
                      : 'bg-white/80 text-[#261C1E] border border-[#5A1428]/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`text-xs tracking-[0.18em] tabular-nums ${
                          isHighlighted ? 'text-[#E3C98F]' : 'text-[#5A1428]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      {pkg.highlightNote && (
                        <span
                          className={`text-xs font-medium ${
                            isHighlighted ? 'text-[#E3C98F]' : 'text-[#5A1428]'
                          } ${lang === 'ur' ? 'font-urdu text-sm' : 'tracking-wider uppercase'}`}
                        >
                          {pkg.highlightNote[lang]}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-display text-2xl sm:text-3xl font-semibold ${
                        isHighlighted ? 'text-[#F7EDE8]' : 'text-[#0E0B0D]'
                      } ${lang === 'ur' ? 'font-urdu leading-[1.85]' : ''}`}
                    >
                      {pkg.name[lang]}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isHighlighted ? 'text-[#F7EDE8]/82' : 'text-[#261C1E]/75'
                      } ${lang === 'ur' ? 'font-urdu text-base leading-[1.95]' : ''}`}
                    >
                      {pkg.subtitle[lang]}
                    </p>

                    <div
                      className={`my-6 py-4 border-y ${
                        isHighlighted ? 'border-[#E3C98F]/25' : 'border-[#5A1428]/15'
                      }`}
                    >
                      <span
                        className={`font-display text-lg italic ${
                          isHighlighted ? 'text-[#E3C98F]' : 'text-[#5A1428]'
                        } ${lang === 'ur' ? 'font-urdu not-italic text-xl' : ''}`}
                      >
                        {pkg.priceNote[lang]}
                      </span>
                    </div>

                    <ul className="space-y-3.5">
                      {pkg.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3 text-sm">
                          <Check
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isHighlighted ? 'text-[#E3C98F]' : 'text-[#5A1428]'
                            }`}
                            strokeWidth={2}
                          />
                          <span
                            className={`leading-relaxed ${
                              isHighlighted ? 'text-[#F7EDE8]/90' : 'text-[#261C1E]/85'
                            } ${lang === 'ur' ? 'font-urdu text-base leading-[1.95]' : ''}`}
                          >
                            {feat[lang]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6">
                    <MagneticAnchor
                      href={quoteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isHighlighted
                          ? 'bg-champagne-gradient text-[#0E0B0D] hover:brightness-110 focus-visible:outline-[#E3C98F]'
                          : 'bg-[#0E0B0D] text-[#F7EDE8] hover:bg-[#5A1428] focus-visible:outline-[#5A1428]'
                      } ${lang === 'ur' ? 'font-urdu text-base py-2.5' : ''}`}
                    >
                      <span>
                        {lang === 'ur' ? 'واٹس ایپ پر قیمت پوچھیں' : 'Get Quote on WhatsApp'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticAnchor>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <MughalDivider variant="dark" className="mt-16" />
        </div>
      </section>
    </>
  );
}
