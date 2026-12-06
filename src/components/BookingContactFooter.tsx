import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  MEDIA_CONFIG,
  buildWhatsAppLink,
  type Language,
} from '../config/businessConfig';
import { MughalDivider, ResilientImage } from './MughalOrnaments';

interface BookingContactFooterProps {
  lang: Language;
}

interface BookingFormState {
  name: string;
  eventType: string;
  date: string;
  guests: string;
  area: string;
  notes: string;
}

const EVENT_TYPE_OPTIONS = [
  { value: 'Wedding / Baraat', en: 'Wedding / Baraat', ur: 'شادی / بارات' },
  { value: 'Walima Reception', en: 'Walima Reception', ur: 'ولیمہ استقبالیہ' },
  { value: 'Mehndi / Dholki', en: 'Mehndi / Dholki', ur: 'مہندی / ڈھولکی' },
  { value: 'Engagement / Nikah', en: 'Engagement / Nikah', ur: 'منگنی / نکاح' },
  { value: 'Birthday / Milad / Family', en: 'Birthday / Milad / Family Event', ur: 'سالگرہ / میلاد / خاندانی تقریب' },
  { value: 'Corporate Dinner / Hi-Tea', en: 'Corporate Dinner / Hi-Tea', ur: 'کارپوریٹ ڈنر / ہائی ٹی' },
];

export function BookingContactFooter({ lang }: BookingContactFooterProps) {
  const [form, setForm] = useState<BookingFormState>({
    name: '',
    eventType: EVENT_TYPE_OPTIONS[0].value,
    date: '',
    guests: '',
    area: BUSINESS_CONFIG.karachiAreas[0],
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.date || !form.guests.trim()) {
      setError(
        lang === 'ur'
          ? 'براہ کرم اپنا نام، تقریب کی تاریخ اور مہمانوں کی تعداد درج کریں۔'
          : 'Please enter your name, event date, and estimated guest count.'
      );
      return;
    }

    const messageLines = [
      'Assalam-o-Alaikum Muslim Caterers & Decorators,',
      `Name: ${form.name.trim()}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.date}`,
      `Estimated Guests: ${form.guests.trim()}`,
      `Karachi Area: ${form.area}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
      'Please share a custom quote and availability.',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppLink(messageLines);
    setGeneratedUrl(waUrl);

    // Open WhatsApp via temporary anchor click (avoids window.open popup blocks)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* 11. INLINE BOOKING SECTION (Blush Ivory, 2 Columns on Desktop) */}
      <section
        id="book"
        className="relative bg-[#F7EDE8] bg-jali-pattern-dark text-[#261C1E] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Consultation Narrative & Arch Image */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p
                  className={`text-xs sm:text-sm text-[#5A1428] font-medium mb-3 ${
                    lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
                  }`}
                >
                  {lang === 'ur' ? 'بکنگ اور مشاورت' : 'Reserve Your Date'}
                </p>
                <h2
                  className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0E0B0D] leading-tight [text-wrap:balance] ${
                    lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
                  }`}
                >
                  {lang === 'ur'
                    ? 'اپنی تقریب کی تفصیلات واٹس ایپ پر بھیجیں'
                    : 'Plan Your Dawat With Us'}
                </h2>
                <p
                  className={`mt-4 text-sm sm:text-base text-[#261C1E]/80 leading-relaxed ${
                    lang === 'ur' ? 'font-urdu text-lg leading-[2]' : ''
                  }`}
                >
                  {lang === 'ur'
                    ? 'فارم پُر کریں اور ایک کلک میں اپنی تقریب کی تمام تفصیلات براہِ راست ہمارے واٹس ایپ پر بھیجیں۔'
                    : 'Share your occasion details below. Submitting prepares a pre-formatted WhatsApp inquiry straight to our booking desk in Model Colony.'}
                </p>
              </div>

              <div className="mt-8 hidden lg:block overflow-hidden arch-frame border border-[#5A1428]/25 h-72">
                <ResilientImage
                  src={MEDIA_CONFIG.walimaTable.url}
                  alt={MEDIA_CONFIG.walimaTable.alt[lang]}
                  fallbackTitle={BUSINESS_CONFIG.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Inline Two-Column Desktop Booking Form */}
            <div className="lg:col-span-7 bg-white/85 border border-[#5A1428]/20 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                        lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                      }`}
                    >
                      {lang === 'ur' ? 'آپ کا نام *' : 'Your Name *'}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={lang === 'ur' ? 'مثال: طارق محمود' : 'e.g., Tariq Mahmood'}
                      className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] placeholder:text-[#261C1E]/45 focus:outline-none focus:border-[#5A1428]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-event"
                      className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                        lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                      }`}
                    >
                      {lang === 'ur' ? 'تقریب کی قسم *' : 'Event Type *'}
                    </label>
                    <select
                      id="booking-event"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] focus:outline-none focus:border-[#5A1428]"
                    >
                      {EVENT_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                        lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                      }`}
                    >
                      {lang === 'ur' ? 'تقریب کی تاریخ *' : 'Event Date *'}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] focus:outline-none focus:border-[#5A1428]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-guests"
                      className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                        lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                      }`}
                    >
                      {lang === 'ur' ? 'مہمانوں کی اندازاً تعداد *' : 'Estimated Guests *'}
                    </label>
                    <input
                      id="booking-guests"
                      type="number"
                      min={1}
                      required
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      placeholder={lang === 'ur' ? 'مثال: 250' : 'e.g., 250'}
                      className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] placeholder:text-[#261C1E]/45 focus:outline-none focus:border-[#5A1428] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-area"
                    className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                    }`}
                  >
                    {lang === 'ur' ? 'کراچی کا علاقہ / ہال' : 'Area in Karachi'}
                  </label>
                  <select
                    id="booking-area"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] focus:outline-none focus:border-[#5A1428]"
                  >
                    {BUSINESS_CONFIG.karachiAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className={`block text-xs font-medium text-[#5A1428] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-wider'
                    }`}
                  >
                    {lang === 'ur'
                      ? 'مزید تفصیلات (مینیو، اسٹیج، یا خواتین اسٹاف کی ضرورت)'
                      : 'Menu Preferences, Stage Theme or Special Notes'}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={
                      lang === 'ur'
                        ? 'مثال: لائیو بی بی کیو، مٹن بریانی اور سفید پھولوں کا اسٹیج...'
                        : 'e.g., Live BBQ + Mutton Biryani, ivory floral stage, female staff needed...'
                    }
                    className="w-full px-4 py-3 bg-[#F7EDE8]/55 border border-[#5A1428]/25 text-[#0E0B0D] placeholder:text-[#261C1E]/45 focus:outline-none focus:border-[#5A1428]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#8B1A2B]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-sm sm:text-base font-medium text-[#F7EDE8] bg-[#5A1428] hover:bg-[#380A17] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1428] ${
                    lang === 'ur' ? 'font-urdu text-lg py-2.5' : ''
                  }`}
                >
                  <MessageCircle className="w-5 h-5 text-[#E3C98F]" />
                  <span>
                    {lang === 'ur'
                      ? 'واٹس ایپ پر تفصیلات بھیجیں'
                      : 'Send Inquiry via WhatsApp'}
                  </span>
                </button>

                {generatedUrl && (
                  <div className="p-4 bg-[#F7EDE8] border border-[#5A1428]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-[#0E0B0D]">
                      <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0" />
                      <span className={lang === 'ur' ? 'font-urdu text-base' : ''}>
                        {lang === 'ur'
                          ? 'آپ کا واٹس ایپ پیغام تیار ہے۔ اگر ونڈو نہ کھلے تو یہاں کلک کریں:'
                          : 'Your WhatsApp message is ready. If it did not open automatically:'}
                      </span>
                    </div>
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5A1428] underline whitespace-nowrap shrink-0"
                    >
                      <span>{lang === 'ur' ? 'واٹس ایپ کھولیں' : 'Open WhatsApp'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT + LOCATION (Rich Noir) */}
      <section
        id="contact"
        className="relative bg-[#0E0B0D] text-[#F7EDE8] py-20 lg:py-24 border-t border-[#E3C98F]/20"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Address & Direct Contact Card */}
            <div className="lg:col-span-5 bg-[#161013] border border-[#E3C98F]/20 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p
                  className={`text-xs sm:text-sm text-[#E3C98F] mb-3 ${
                    lang === 'ur' ? 'font-urdu text-base' : 'uppercase tracking-[0.22em]'
                  }`}
                >
                  {lang === 'ur' ? 'ہمارا دفتر اور کچن' : 'Visit Our Office'}
                </p>
                <h2
                  className={`font-display text-3xl font-semibold text-[#F7EDE8] ${
                    lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
                  }`}
                >
                  {lang === 'ur' ? 'ماڈل کالونی، ملیر کینٹ' : 'Model Colony, Malir Cantonment'}
                </h2>

                <div className="mt-8 space-y-6 text-sm sm:text-base">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#E3C98F] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#E3C98F]/80 uppercase tracking-wider mb-1">
                        {lang === 'ur' ? 'پتہ' : 'Address'}
                      </div>
                      <p className="text-[#F7EDE8]/90 leading-relaxed">
                        {BUSINESS_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#E3C98F] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#E3C98F]/80 uppercase tracking-wider mb-1">
                        {lang === 'ur' ? 'فون اور واٹس ایپ' : 'Phone & WhatsApp'}
                      </div>
                      <div className="flex flex-col gap-1.5 tabular-nums">
                        <a
                          href={BUSINESS_CONFIG.phoneHref}
                          className="text-[#F7EDE8] hover:text-[#E3C98F] transition-colors font-medium"
                        >
                          {BUSINESS_CONFIG.phoneDisplay}
                        </a>
                        <a
                          href={BUSINESS_CONFIG.landlineHref}
                          className="text-[#F7EDE8]/80 hover:text-[#E3C98F] transition-colors"
                        >
                          {BUSINESS_CONFIG.landlineDisplay}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#E3C98F] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#E3C98F]/80 uppercase tracking-wider mb-1">
                        {lang === 'ur' ? 'اوقاتِ کار' : 'Consultation Hours'}
                      </div>
                      <p
                        className={`text-[#F7EDE8]/75 ${
                          lang === 'ur' ? 'font-urdu text-base' : ''
                        }`}
                      >
                        {BUSINESS_CONFIG.hoursPlaceholder[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E3C98F]/15 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink(
                    lang === 'ur'
                      ? 'السلام علیکم، میں ماڈل کالونی آفس میں ملاقات یا بکنگ کے لیے رابطہ کر رہا/رہی ہوں۔'
                      : 'Assalam-o-Alaikum, I would like to connect with Muslim Caterers & Decorators Services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0E0B0D] bg-champagne-gradient hover:brightness-110 transition-all whitespace-nowrap ${
                    lang === 'ur' ? 'font-urdu text-base py-2' : ''
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'ur' ? 'واٹس ایپ چیٹ' : 'Book on WhatsApp'}</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F7EDE8] border border-[#E3C98F]/35 hover:border-[#E3C98F] hover:text-[#E3C98F] transition-colors whitespace-nowrap ${
                    lang === 'ur' ? 'font-urdu text-base py-2' : ''
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  <span>{lang === 'ur' ? 'ابھی کال کریں' : 'Call Now'}</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map of Model Colony, Malir Cantonment */}
            <div className="lg:col-span-7 flex flex-col border border-[#E3C98F]/20 bg-[#161013] overflow-hidden min-h-[380px]">
              <iframe
                title="Muslim Caterers & Decorators Services Location in Model Colony, Malir Cantonment, Karachi"
                src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[360px] border-0 grayscale-[20%] contrast-[1.05]"
              />
              <div className="px-6 py-4 bg-[#120D10] border-t border-[#E3C98F]/15 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <span className="text-[#F7EDE8]/75">
                  Model Colony, Malir Cantonment, Karachi 75080
                </span>
                <a
                  href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E3C98F] hover:text-[#F5E5BF] font-medium whitespace-nowrap"
                >
                  <span>{lang === 'ur' ? 'راستہ دیکھیں' : 'Open Directions'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. ORNATE MULTI-COLUMN FOOTER */}
      <footer className="bg-[#090708] text-[#F7EDE8] border-t border-[#E3C98F]/25 pt-16 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <MughalDivider variant="light" className="mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E3C98F]/15">
            {/* Column 1: Brand Statement */}
            <div className="lg:col-span-5">
              <div className="font-display text-2xl font-semibold text-[#E3C98F]">
                {BUSINESS_CONFIG.name}
              </div>
              <p
                className={`mt-4 text-sm text-[#F7EDE8]/75 leading-relaxed max-w-md ${
                  lang === 'ur' ? 'font-urdu text-base leading-[2]' : ''
                }`}
              >
                {lang === 'ur'
                  ? 'ماڈل کالونی، ملیر کینٹ، کراچی میں شادی، ولیمہ، مہندی اور خاندانی تقریبات کے لیے معیاری کیٹرنگ اور نفیس سجاوٹ کی خدمات۔'
                  : 'Authentic Pakistani culinary hospitality and architectural floral stage design, rooted in Model Colony, Malir Cantonment and serving celebrations across Karachi.'}
              </p>
              <p dir="rtl" className="font-urdu text-xl text-[#E3C98F] mt-5">
                اللہ آپ کی خوشیوں میں برکت عطا فرمائے
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#E3C98F] mb-4">
                {lang === 'ur' ? 'اہم روابط' : 'Explore'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7EDE8]/78">
                <li>
                  <a href="#services" className="hover:text-[#E3C98F] transition-colors">
                    {lang === 'ur' ? 'خدمات' : 'Services'}
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#E3C98F] transition-colors">
                    {lang === 'ur' ? 'مینیو' : 'Signature Menu'}
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#E3C98F] transition-colors">
                    {lang === 'ur' ? 'پیکیجز' : 'Event Packages'}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#E3C98F] transition-colors">
                    {lang === 'ur' ? 'گیلری' : 'Decor Gallery'}
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-[#E3C98F] transition-colors">
                    {lang === 'ur' ? 'بکنگ فارم' : 'Book Event'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Occasions */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#E3C98F] mb-4">
                {lang === 'ur' ? 'تقریبات' : 'Occasions'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7EDE8]/78">
                <li>{lang === 'ur' ? 'بارات اور شادی' : 'Wedding & Baraat'}</li>
                <li>{lang === 'ur' ? 'ولیمہ استقبالیہ' : 'Walima Receptions'}</li>
                <li>{lang === 'ur' ? 'مہندی اور ڈھولکی' : 'Mehndi & Dholki'}</li>
                <li>{lang === 'ur' ? 'منگنی اور محفلِ میلاد' : 'Engagement & Milad'}</li>
                <li>{lang === 'ur' ? 'کارپوریٹ ڈنر' : 'Corporate Events'}</li>
              </ul>
            </div>

            {/* Column 4: Address & Phones */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#E3C98F] mb-4">
                {lang === 'ur' ? 'رابطہ' : 'Contact'}
              </h3>
              <p className="text-sm text-[#F7EDE8]/78 leading-relaxed">
                {BUSINESS_CONFIG.address}
              </p>
              <div className="mt-4 space-y-1.5 text-sm tabular-nums">
                <div>
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="text-[#E3C98F] hover:text-[#F5E5BF] transition-colors"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <a
                    href={BUSINESS_CONFIG.landlineHref}
                    className="text-[#F7EDE8]/80 hover:text-[#E3C98F] transition-colors"
                  >
                    {BUSINESS_CONFIG.landlineDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7EDE8]/55">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONFIG.name}.
            </p>
            <p dir="rtl" className="font-urdu text-sm text-[#E3C98F]/80">
              خوش آمدید · ماڈل کالونی، کراچی
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
