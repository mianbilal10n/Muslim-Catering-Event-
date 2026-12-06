import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppLink, type Language } from '../config/businessConfig';

interface WhatsAppFloatingProps {
  lang: Language;
}

export function WhatsAppFloating({ lang }: WhatsAppFloatingProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const floatingHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم! میں اپنی تقریب کی کیٹرنگ اور سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔'
      : 'Assalam-o-Alaikum! I am planning an event and would like to inquire about your catering and decor services.'
  );

  return (
    <div
      dir="ltr"
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-50 flex items-end gap-3"
    >
      {/* Dismissible Greeting Bubble (appears after 3 seconds) */}
      {showBubble && !dismissed && (
        <div className="relative max-w-[260px] bg-[#F7EDE8] text-[#0E0B0D] border border-[#5A1428]/25 shadow-[0_14px_40px_rgba(0,0,0,0.45)] p-3.5 pe-8 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss WhatsApp greeting"
            className="absolute top-2 right-2 w-6 h-6 inline-flex items-center justify-center text-[#261C1E]/65 hover:text-[#0E0B0D] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <a
            href={floatingHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`block text-xs sm:text-sm font-medium leading-snug hover:text-[#5A1428] transition-colors ${
              lang === 'ur' ? 'font-urdu text-right text-sm leading-[1.9]' : ''
            }`}
            dir={lang === 'ur' ? 'rtl' : 'ltr'}
          >
            {lang === 'ur'
              ? 'السلام علیکم! کسی تقریب کی منصوبہ بندی کر رہے ہیں؟ ہم سے بات کریں 👋'
              : 'Assalam-o-Alaikum! Planning an event? Chat with us 👋'}
          </a>
        </div>
      )}

      {/* Official #25D366 Floating WhatsApp Button (60px, badge "1", pulse ring, 6s bounce) */}
      <div className="relative shrink-0 animate-whatsapp-bounce">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ring pointer-events-none"
        />

        <a
          href={floatingHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Muslim Caterers & Decorators Services"
          className="relative w-[60px] h-[60px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C98F]"
        >
          {/* Official WhatsApp SVG Glyph */}
          <svg
            viewBox="0 0 32 32"
            width="30"
            height="30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.667L2.548 29.33l6.843-1.793A13.277 13.277 0 0016.002 29.33c7.361 0 13.331-5.97 13.331-13.33 0-7.36-5.97-13.333-13.331-13.333zm7.768 18.884c-.325.918-1.915 1.755-2.648 1.86-.68.097-1.539.138-2.482-.163-.574-.183-1.312-.428-2.256-.835-3.972-1.716-6.566-5.714-6.765-5.98-.198-.266-1.617-2.152-1.617-4.104 0-1.951 1.023-2.91 1.387-3.307.364-.397.794-.496 1.059-.496.265 0 .53.003.761.014.244.012.571-.093.893.681.325.786 1.114 2.717 1.213 2.916.099.198.165.43.033.695-.132.265-.198.43-.397.662-.198.232-.417.518-.596.695-.198.198-.404.413-.173.81.231.397 1.03 1.7 2.212 2.753 1.52 1.354 2.801 1.774 3.198 1.972.397.199.628.166.86-.099.232-.265.992-1.158 1.257-1.555.264-.397.529-.331.893-.199.364.132 2.315 1.092 2.712 1.29.397.199.662.298.761.464.1.165.1.959-.225 1.877z" />
          </svg>

          {/* Red Notification Badge Showing "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E11D48] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-[#0E0B0D] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
