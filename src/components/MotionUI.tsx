import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Scroll-triggered reveal wrapper using IntersectionObserver.
 * Keeps compositor-only GPU transforms & respects prefers-reduced-motion.
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}> = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dirClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : direction === 'scale'
          ? 'reveal-scale'
          : '';

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-base ${dirClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Animated number counter triggered when scrolled into view.
 */
export const CountUp: React.FC<{
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}> = ({ target, decimals = 0, suffix = '', prefix = '', duration = 1200, className = '' }) => {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

/**
 * Subtle 3D tilt + pointer-tracked golden spotlight card surface.
 */
export const TiltSurface: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  intensity?: number;
}> = ({ children, className = '', onClick, intensity = 5 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glow, setGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity;
    const ry = (px - 0.5) * intensity;
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`,
      transition: 'transform 110ms ease-out',
    });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlow((g) => ({ ...g, active: false }));
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(300px circle at ${glow.x}% ${glow.y}%, rgba(255, 189, 36, 0.18), transparent 65%)`,
        }}
      />
    </div>
  );
};

/**
 * Animorio-style magnetic button: pulls gently toward cursor & springs back.
 */
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  type?: 'button' | 'submit';
  disabled?: boolean;
}> = ({
  children,
  className = '',
  onClick,
  strength = 0.28,
  type = 'button',
  disabled = false,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
      active: true,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.active
          ? 'transform 90ms ease-out'
          : 'transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </button>
  );
};

/**
 * Interactive pointer-tracked ambient golden spotlight container for dark sections.
 */
export const SpotlightSection: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 70, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(255, 189, 36, 0.14), transparent 62%)`,
        }}
      />
    </section>
  );
};

/**
 * Dual-row kinetic typography marquee strip inspired by Animorio showcases.
 */
export const KineticMarqueeBand: React.FC = () => {
  const row1 = [
    'FRESHLY SMASHED DAILY',
    'LACY CRISPY EDGES',
    'GOLDEN HOUSE SAUCE',
    '100% DRY-AGED BEEF',
    'BUTTER-TOASTED BRIOCHE',
  ];
  const row2 = [
    'OPEN LATE NIGHT',
    'FAST HOT DELIVERY',
    'LOADED MELT FRIES',
    'THICK GELATO SHAKES',
    'EVENT CATERING READY',
  ];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper bg-[#080808] py-7 overflow-hidden border-y border-white/10 select-none"
    >
      <div className="marquee-track-slow items-center mb-2.5">
        {[...row1, ...row1, ...row1, ...row1].map((item, idx) => (
          <span
            key={`r1-${idx}`}
            className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-wider text-white/95 inline-flex items-center shrink-0 px-5 whitespace-nowrap"
          >
            {item}
            <span className="ml-10 text-[#FFBD24] text-xl sm:text-2xl">✦</span>
          </span>
        ))}
      </div>
      <div className="marquee-track-reverse items-center">
        {[...row2, ...row2, ...row2, ...row2].map((item, idx) => (
          <span
            key={`r2-${idx}`}
            className="font-display text-xl sm:text-3xl font-bold uppercase tracking-wider text-[#FFBD24] inline-flex items-center shrink-0 px-5 whitespace-nowrap"
          >
            {item}
            <span className="ml-10 text-white/35 text-lg sm:text-xl">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/**
 * Slim top scroll progress bar tinted Burger Bros yellow (#FFBD24).
 */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="h-[3px] w-full bg-transparent overflow-hidden pointer-events-none"
    >
      <div
        className="h-full bg-[#FFBD24] origin-left transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
};

/**
 * Circular scroll-progress Back-to-Top floating button.
 */
export const ScrollToTopButton: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const y = window.scrollY;
      setVisible(y > 320);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`fixed bottom-5 left-5 z-40 w-12 h-12 rounded-full bg-[#080808] text-[#FFBD24] shadow-xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg className="absolute inset-0 -rotate-90 w-12 h-12" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#FFBD24"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 80ms linear' }}
        />
      </svg>
      <ArrowUp className="w-4 h-4 relative z-10" />
    </button>
  );
};
