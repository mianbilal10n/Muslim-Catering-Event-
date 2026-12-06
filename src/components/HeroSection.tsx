import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  MEDIA_CONFIG,
  buildWhatsAppLink,
  type Language,
} from '../config/businessConfig';
import { MagneticAnchor, MughalDivider, ResilientImage } from './MughalOrnaments';

interface HeroSectionProps {
  lang: Language;
}

const BOKEH_PARTICLES = [
  { left: '12%', top: '24%', size: 6, delay: 0, duration: 7 },
  { left: '22%', top: '62%', size: 4, delay: 1.2, duration: 8.5 },
  { left: '38%', top: '18%', size: 5, delay: 0.6, duration: 6.5 },
  { left: '54%', top: '72%', size: 7, delay: 2.1, duration: 9 },
  { left: '68%', top: '28%', size: 4, delay: 0.9, duration: 7.5 },
  { left: '81%', top: '52%', size: 6, delay: 1.8, duration: 8 },
  { left: '90%', top: '22%', size: 5, delay: 0.4, duration: 7.2 },
];

export function HeroSection({ lang }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, shouldReduceMotion ? 0 : 120]);
  const bgScale = useTransform(scrollY, [0, 700], [1.03, shouldReduceMotion ? 1.03 : 1.12]);

  const whatsappHeroHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم، میں اپنی آنے والی تقریب کے لیے بکنگ اور مینیو کی تفصیلات معلوم کرنا چاہتا/چاہتی ہوں۔'
      : 'Assalam-o-Alaikum, I would like to book catering and decor services for my upcoming event.'
  );

  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#0E0B0D] pt-24 pb-16"
    >
      {/* Parallax Background Stage Photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <ResilientImage
          src={MEDIA_CONFIG.heroStage.url}
          alt={MEDIA_CONFIG.heroStage.alt[lang]}
          eager
          fallbackTitle={BUSINESS_CONFIG.name}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Noir-Burgundy Contrast Scrims */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,11,13,0.78) 0%, rgba(14,11,13,0.52) 45%, rgba(56,10,23,0.72) 82%, rgba(14,11,13,0.98) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(14,11,13,0.55) 0%, rgba(14,11,13,0.22) 65%)',
        }}
      />

      {/* Subtle Drifting Golden Bokeh / Fairy-Light Particles */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {BOKEH_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              className="absolute rounded-full bg-[#E3C98F] blur-[1px]"
              initial={{ opacity: 0.15, y: 0 }}
              animate={{
                opacity: [0.15, 0.55, 0.18],
                y: [-10, -28, -10],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Hero Editorial Content */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <p
          className={`text-xs sm:text-sm text-[#E3C98F] mb-5 ${
            lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.26em]'
          }`}
        >
          {lang === 'ur'
            ? 'مسلم کیٹررز اینڈ ڈیکوریٹرز سروسز · ماڈل کالونی، ملیر کینٹ، کراچی'
            : `${BUSINESS_CONFIG.name} · ${BUSINESS_CONFIG.addressShort}`}
        </p>

        <h1
          className={`font-display font-medium text-[#F7EDE8] leading-[1.12] max-w-4xl mx-auto [text-wrap:balance] ${
            lang === 'ur'
              ? 'font-urdu text-3xl sm:text-5xl lg:text-6xl leading-[1.9]'
              : 'text-[clamp(2.4rem,5.2vw,4.75rem)] tracking-[-0.015em]'
          }`}
        >
          {lang === 'ur' ? (
            'جہاں ہر دعوت ایک یادگار جشن بن جائے'
          ) : (
            <>
              Where Every Dawat Becomes a{' '}
              <span className="italic text-champagne-gradient font-normal">Celebration</span>
            </>
          )}
        </h1>

        {/* Bilingual Urdu Nastaliq Signature Line */}
        <p
          dir="rtl"
          className="font-urdu text-xl sm:text-2xl lg:text-3xl text-[#E3C98F] mt-4 sm:mt-5"
        >
          {lang === 'ur'
            ? 'شادی، ولیمہ، مہندی اور کارپوریٹ تقریبات کے لیے شاہی کیٹرنگ اور پھولوں کی سجاوٹ'
            : BUSINESS_CONFIG.taglineUrdu}
        </p>

        <MughalDivider variant="light" className="my-7" />

        <p
          className={`max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-[#F7EDE8]/85 leading-relaxed ${
            lang === 'ur' ? 'font-urdu text-lg leading-[2]' : ''
          }`}
        >
          {lang === 'ur'
            ? 'ماڈل کالونی، ملیر کینٹ سے پورے کراچی تک — دیگی بریانی، لائیو باربی کیو، اور مغل طرز کے پھولوں والے اسٹیج کی مکمل ذمہ داری۔'
            : 'Bespoke Pakistani wedding, walima, mehndi, and corporate catering paired with floral stage architecture across Malir Cantonment and all of Karachi.'}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticAnchor
            href={whatsappHeroHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-medium text-[#0E0B0D] bg-champagne-gradient hover:brightness-110 transition-all shadow-[0_10px_30px_rgba(227,201,143,0.2)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F] ${
              lang === 'ur' ? 'font-urdu py-2.5' : 'tracking-wide'
            }`}
          >
            {lang === 'ur' ? 'واٹس ایپ پر بک کریں' : 'Book on WhatsApp'}
          </MagneticAnchor>

          <a
            href="#menu"
            className={`w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-medium text-[#F7EDE8] border border-[#E3C98F]/45 hover:border-[#E3C98F] hover:bg-[#E3C98F]/10 transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F] ${
              lang === 'ur' ? 'font-urdu py-2.5' : 'tracking-wide'
            }`}
          >
            {lang === 'ur' ? 'مینیو دیکھیں' : 'View Menus'}
          </a>
        </div>

        {/* Scroll Cue */}
        <a
          href="#trust"
          aria-label={lang === 'ur' ? 'نیچے اسکرول کریں' : 'Scroll to explore services'}
          className="mt-14 inline-flex flex-col items-center gap-2 text-xs text-[#E3C98F]/80 hover:text-[#E3C98F] transition-colors"
        >
          <span className={lang === 'ur' ? 'font-urdu text-sm' : 'tracking-[0.22em] uppercase'}>
            {lang === 'ur' ? 'مزید دیکھیں' : 'Explore'}
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
