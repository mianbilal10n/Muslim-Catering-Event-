import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppLink, type Language } from '../config/businessConfig';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

const NAV_LINKS = [
  { href: '#services', en: 'Services', ur: 'خدمات' },
  { href: '#menu', en: 'Menu', ur: 'مینیو' },
  { href: '#packages', en: 'Packages', ur: 'پیکیجز' },
  { href: '#gallery', en: 'Gallery', ur: 'گیلری' },
  { href: '#contact', en: 'Contact', ur: 'رابطہ' },
];

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم، میں مسلم کیٹررز اینڈ ڈیکوریٹرز کی خدمات کے بارے میں معلومات چاہتا/چاہتی ہوں۔'
      : 'Assalam-o-Alaikum, I would like to inquire about booking Muslim Caterers & Decorators Services.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0E0B0D]/90 backdrop-blur-md border-b border-[#E3C98F]/20 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0E0B0D]/75 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className={`font-display text-lg sm:text-xl font-semibold tracking-wide text-[#F7EDE8] hover:text-[#E3C98F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F] ${
            lang === 'ur' ? 'font-urdu text-xl' : ''
          }`}
        >
          {lang === 'ur' ? 'مسلم کیٹررز' : BUSINESS_CONFIG.shortName}
        </a>

        {/* Zone 2: Horizontal Navigation Links (Desktop) */}
        <nav
          aria-label={lang === 'ur' ? 'مرکزی نیویگیشن' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-sm font-medium text-[#F7EDE8]/85 hover:text-[#E3C98F] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#E3C98F] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F] ${
                lang === 'ur' ? 'font-urdu text-base' : 'tracking-wide'
              }`}
            >
              {item[lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary WhatsApp Action */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
            className="px-3 py-2 text-xs font-medium tracking-wider text-[#E3C98F] border border-[#E3C98F]/35 hover:border-[#E3C98F] hover:bg-[#E3C98F]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F]"
          >
            {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-5 py-2.5 text-sm font-medium text-[#0E0B0D] bg-champagne-gradient hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F] ${
              lang === 'ur' ? 'font-urdu py-1.5' : 'tracking-wide'
            }`}
          >
            {lang === 'ur' ? 'واٹس ایپ پر بک کریں' : 'Book on WhatsApp'}
          </a>
        </div>

        {/* Mobile Controls (<= 1024px) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#E3C98F] border border-[#E3C98F]/35 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F7EDE8] hover:text-[#E3C98F] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E0B0D]/95 backdrop-blur-lg border-t border-[#E3C98F]/15 px-5 py-6">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 text-base font-medium text-[#F7EDE8]/90 hover:text-[#E3C98F] border-b border-[#E3C98F]/10 ${
                  lang === 'ur' ? 'font-urdu text-lg' : ''
                }`}
              >
                {item[lang]}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className={`mt-3 w-full py-3 px-5 text-center text-sm font-medium text-[#0E0B0D] bg-champagne-gradient ${
                lang === 'ur' ? 'font-urdu text-base py-2' : ''
              }`}
            >
              {lang === 'ur' ? 'واٹس ایپ پر بک کریں' : 'Book on WhatsApp'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
