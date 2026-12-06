import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { EditableStat, Language } from '../config/businessConfig';

interface MughalDividerProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function MughalDivider({ variant = 'light', className = '' }: MughalDividerProps) {
  const stroke = variant === 'light' ? '#E3C98F' : '#5A1428';
  const opacity = variant === 'light' ? '0.45' : '0.28';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 max-w-[140px]"
        style={{ background: `linear-gradient(to right, transparent, ${stroke})`, opacity }}
      />
      <svg width="44" height="22" viewBox="0 0 44 22" fill="none" className="shrink-0">
        <path
          d="M2 11 C10 11 14 2 22 2 C30 2 34 11 42 11 C34 11 30 20 22 20 C14 20 10 11 2 11 Z"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <circle cx="22" cy="11" r="2.5" fill={stroke} fillOpacity="0.7" />
      </svg>
      <span
        className="h-px flex-1 max-w-[140px]"
        style={{ background: `linear-gradient(to left, transparent, ${stroke})`, opacity }}
      />
    </div>
  );
}

interface MagneticLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
}

export function MagneticAnchor({ children, className = '', ...props }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: relX, y: relY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 22, mass: 0.4 }}
      className={className}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231218] via-[#170C10] to-[#0E0B0D] text-[#E3C98F] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.25} />
        <span className="font-display text-sm tracking-wide text-[#F7EDE8]/85">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface AnimatedStatItemProps {
  stat: EditableStat;
  lang: Language;
}

export function AnimatedStatItem({ stat, lang }: AnimatedStatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(stat.verifiedCount ?? 0);

  useEffect(() => {
    if (stat.verifiedCount === null) return;
    if (!inView || shouldReduceMotion) {
      setDisplayValue(stat.verifiedCount);
      return;
    }

    const target = stat.verifiedCount;
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(Math.round(target * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, stat.verifiedCount, shouldReduceMotion]);

  return (
    <div ref={ref} className="py-5 px-4 text-center">
      <div className="font-display text-3xl md:text-4xl font-semibold text-[#E3C98F] tabular-nums tracking-tight">
        {stat.verifiedCount !== null ? (
          <>
            {displayValue.toLocaleString()}
            {stat.suffix || ''}
          </>
        ) : (
          <span className="text-xl md:text-2xl font-normal text-[#E3C98F]/80">
            {stat.placeholderNote[lang]}
          </span>
        )}
      </div>
      <p
        className={`mt-2 text-xs md:text-sm text-[#F7EDE8]/80 ${
          lang === 'ur' ? 'font-urdu' : 'tracking-wide'
        }`}
      >
        {stat.label[lang]}
      </p>
    </div>
  );
}
