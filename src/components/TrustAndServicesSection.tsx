import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppLink,
  type Language,
} from '../config/businessConfig';
import { AnimatedStatItem, MughalDivider, ResilientImage } from './MughalOrnaments';

interface TrustAndServicesSectionProps {
  lang: Language;
}

export function TrustAndServicesSection({ lang }: TrustAndServicesSectionProps) {
  return (
    <>
      {/* 3. TRUST STRIP (Deep Burgundy + Mughal Jali) */}
      <section
        id="trust"
        className="relative bg-[#380A17] bg-jali-pattern border-y border-[#E3C98F]/20 text-[#F7EDE8]"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E3C98F]/15">
            {BUSINESS_CONFIG.trustPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="py-5 sm:py-2 sm:px-6 first:sm:ps-0 last:sm:pe-0"
              >
                <div className="text-xs text-[#E3C98F] tracking-[0.18em] mb-2 tabular-nums">
                  0{idx + 1}
                </div>
                <h2
                  className={`font-display text-lg font-medium text-[#F7EDE8] ${
                    lang === 'ur' ? 'font-urdu text-xl' : ''
                  }`}
                >
                  {pillar.title[lang]}
                </h2>
                <p
                  className={`mt-1.5 text-sm text-[#F7EDE8]/78 leading-relaxed ${
                    lang === 'ur' ? 'font-urdu text-base leading-[1.95]' : ''
                  }`}
                >
                  {pillar.note[lang]}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Editable Counter Placeholders Row (transparent, zero invented metrics) */}
          <div className="mt-10 pt-6 border-t border-[#E3C98F]/15 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E3C98F]/15">
            {BUSINESS_CONFIG.editableStats.map((stat) => (
              <AnimatedStatItem key={stat.id} stat={stat} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES ASYMMETRICAL BENTO GRID (Blush Ivory) */}
      <section
        id="services"
        className="relative bg-[#F7EDE8] bg-jali-pattern-dark text-[#261C1E] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14 lg:mb-16">
            <p
              className={`text-xs sm:text-sm text-[#5A1428] font-medium mb-3 ${
                lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {lang === 'ur' ? 'ہماری خدمات' : 'Our Craft & Hospitality'}
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0E0B0D] leading-tight [text-wrap:balance] ${
                lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
              }`}
            >
              {lang === 'ur'
                ? 'تقریب کی منصوبہ بندی سے لے کر آخری مہمان کی رخصتی تک'
                : 'Catering & Floral Artistry Tailored for Karachi Celebrations'}
            </h2>
            <p
              className={`mt-4 text-base text-[#261C1E]/80 leading-relaxed max-w-2xl ${
                lang === 'ur' ? 'font-urdu text-lg leading-[2]' : ''
              }`}
            >
              {lang === 'ur'
                ? 'ہر تقریب کے لیے الگ ذائقہ، معیاری برتن، تازہ پھول اور تربیت یافتہ عملہ۔ اپنی پسند کی سروس منتخب کر کے واٹس ایپ پر فوری رابطہ کریں۔'
                : 'From intimate family gatherings in Model Colony to grand Walima halls across Karachi, every menu and stage design is built fresh around your occasion.'}
            </p>
          </div>

          {/* Asymmetrical 12-Column Editorial Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
            {BUSINESS_CONFIG.services.map((service, index) => {
              const serviceWhatsApp = buildWhatsAppLink(
                lang === 'ur'
                  ? `السلام علیکم، میں ${service.title.ur} کے لیے بکنگ اور تفصیلات معلوم کرنا چاہتا/چاہتی ہوں۔`
                  : `Assalam-o-Alaikum, I want to book ${service.whatsappContext}.`
              );

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className={`group relative flex flex-col justify-between bg-[#0E0B0D] text-[#F7EDE8] border border-[#5A1428]/20 overflow-hidden ${service.spanClass}`}
                >
                  {/* Image Container with Zoom on Hover */}
                  <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden">
                    <ResilientImage
                      src={service.image.url}
                      alt={service.image.alt[lang]}
                      fallbackTitle={service.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(14,11,13,0.12) 0%, rgba(14,11,13,0.48) 55%, rgba(14,11,13,0.96) 100%)',
                      }}
                    />

                    {/* Subtle Arch Hairline Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-[#E3C98F]/20 group-hover:border-[#E3C98F]/45 transition-colors duration-300"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#E3C98F] mb-3">
                        <span className="tabular-nums font-medium">{service.index}.</span>
                        <span aria-hidden="true">·</span>
                        <span className={lang === 'ur' ? 'font-urdu text-sm' : 'tracking-wider'}>
                          {service.kicker[lang]}
                        </span>
                      </div>

                      <h3
                        className={`font-display text-2xl font-medium text-[#F7EDE8] group-hover:text-[#E3C98F] transition-colors ${
                          lang === 'ur' ? 'font-urdu text-2xl leading-[1.85]' : ''
                        }`}
                      >
                        {service.title[lang]}
                      </h3>

                      <p
                        className={`mt-3 text-sm sm:text-base text-[#F7EDE8]/78 leading-relaxed ${
                          lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                        }`}
                      >
                        {service.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E3C98F]/15 flex items-center justify-between gap-4">
                      <span
                        className={`text-xs text-[#C98B7B] ${
                          lang === 'ur' ? 'font-urdu text-sm' : ''
                        }`}
                      >
                        {lang === 'ur' ? 'حسبِ ضرورت کوٹیشن' : 'Custom quote on WhatsApp'}
                      </span>

                      <a
                        href={serviceWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-sm font-medium text-[#E3C98F] hover:text-[#F5E5BF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F] ${
                          lang === 'ur' ? 'font-urdu text-base' : ''
                        }`}
                      >
                        <span>{lang === 'ur' ? 'بکنگ کریں' : 'Book on WhatsApp'}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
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
