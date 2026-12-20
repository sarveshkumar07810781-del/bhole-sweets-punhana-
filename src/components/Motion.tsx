import { ReactNode, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1200,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number>(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(end);
      return;
    }

    let rafId = 0;

    const startCount = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(end * eased);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setValue(end);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCount();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, duration]);

  const formatted = value.toFixed(decimals);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function FloatingWhatsAppButton() {
  const href = buildWhatsAppUrl(
    'Namaste Bhole Sweets & Caterers! I would like to place an order or inquire about catering.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="wa-float-ring absolute inset-0 rounded-full bg-[#1F8A4C]"
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp (${BRAND.whatsappDisplay})`}
          title={`WhatsApp ${BRAND.whatsappDisplay}`}
          className="wa-float-btn relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1F8A4C] hover:bg-[#176E3B] text-white shadow-lg shadow-[#2A0A10]/25 ring-2 ring-[#F3D06B]/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A0E17]"
        >
          <MessageCircle className="w-7 h-7" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
