/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { Language } from './config/businessConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustAndServicesSection } from './components/TrustAndServicesSection';
import { MenuAndPackagesSection } from './components/MenuAndPackagesSection';
import { GalleryHowTestimonialsFaqSection } from './components/GalleryHowTestimonialsFaqSection';
import { BookingContactFooter } from './components/BookingContactFooter';
import { WhatsAppFloating } from './components/WhatsAppFloating';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[#0E0B0D] text-[#F7EDE8]"
      >
        <Navbar lang={lang} onToggleLang={toggleLang} />

        <main>
          <HeroSection lang={lang} />
          <TrustAndServicesSection lang={lang} />
          <MenuAndPackagesSection lang={lang} />
          <GalleryHowTestimonialsFaqSection lang={lang} />
          <BookingContactFooter lang={lang} />
        </main>

        <WhatsAppFloating lang={lang} />
      </div>
    </MotionConfig>
  );
}
