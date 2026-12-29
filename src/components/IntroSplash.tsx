import React, { useEffect, useRef, useState } from 'react';
import { LOGO_SRC } from './BrandUI';
import { FloatingEmbers } from './MotionUI';

const INTRO_DURATION_MS = 5000;

const STATUS_MESSAGES = [
  'Firing Up The Grill',
  'Searing Lacy Edges',
  'Melting Aged Cheddar',
  'Toasting Brioche Buns',
  'Ready To Serve',
];

/**
 * 5-second cinematic startup splash intro showcasing the animated Burger Bros
 * crest logo, counter-rotating golden rings, light sheen sweep, embers,
 * progress counter, and curtain wipe-up exit.
 */
export const IntroSplash: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const dismissedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setExiting(true);
    onCompleteRef.current?.();
    exitTimerRef.current = window.setTimeout(() => setVisible(false), 720);
  };

  useEffect(() => {
    if (!visible && !dismissedRef.current) {
      dismissedRef.current = true;
      onCompleteRef.current?.();
    }
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (dismissedRef.current) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / INTRO_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    if (!exiting) return;
    document.body.style.overflow = '';
  }, [exiting]);

  if (!visible) return null;

  const statusIdx = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length),
  );

  return (
    <div
      role="status"
      aria-label="Loading Burger Bros"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#080808] overflow-hidden select-none"
      style={{
        transform: exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 700ms cubic-bezier(0.76, 0, 0.24, 1)',
        willChange: 'transform',
      }}
    >
      {/* Ambient radial golden glow + grill embers */}
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[#FFBD24]/20 blur-[130px]"
      />
      <FloatingEmbers />

      {/* Minimal corner accents */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-6 left-6 w-9 h-9 border-t-2 border-l-2 border-[#FFBD24]/55 animate-hero-up"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-6 right-6 w-9 h-9 border-t-2 border-r-2 border-[#FFBD24]/55 animate-hero-up"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-6 left-6 w-9 h-9 border-b-2 border-l-2 border-[#FFBD24]/55 animate-hero-up"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-6 right-6 w-9 h-9 border-b-2 border-r-2 border-[#FFBD24]/55 animate-hero-up"
      />

      {/* Center Animated Logo Emblem + Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="relative mb-8 flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64">
          {/* Outer rotating dashed golden ring */}
          <svg
            viewBox="0 0 220 220"
            className="absolute inset-0 w-full h-full animate-slow-spin text-[#FFBD24]/55"
            aria-hidden="true"
          >
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="10 12"
            />
          </svg>

          {/* Counter-rotating orbit ring with glowing golden dot */}
          <div
            aria-hidden="true"
            className="absolute inset-3.5 rounded-full border border-[#FFBD24]/30 animate-reverse-spin"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FFBD24] shadow-[0_0_16px_rgba(255,189,36,0.95)]" />
          </div>

          {/* Animated Burger Bros Shield Crest Logo with float & sheen sweep */}
          <div className="relative z-10 animate-intro-logo">
            <div className="animate-intro-float">
              <div className="logo-sheen-overlay relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden bg-[#080808] ring-2 ring-[#FFBD24]/75 animate-pulse-glow shadow-[0_0_60px_rgba(255,189,36,0.34)]">
                <img
                  src={LOGO_SRC}
                  alt="Burger Bros logo"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Masked Brand Title */}
        <div className="overflow-hidden">
          <h1
            className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-[0.06em] leading-none animate-mask-reveal"
            style={{ animationDelay: '240ms' }}
          >
            <span className="text-white">BURGER </span>
            <span className="text-[#FFBD24]">BROS</span>
          </h1>
        </div>

        {/* Accent sweep divider */}
        <div
          aria-hidden="true"
          className="mt-4 h-[2px] w-28 bg-[#FFBD24] origin-center animate-intro-line"
          style={{ animationDelay: '420ms' }}
        />

        {/* Subtitle */}
        <p
          className="mt-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-white/80 animate-hero-up"
          style={{ animationDelay: '520ms' }}
        >
          Craft Smash Kitchen · Est. 2019
        </p>

        {/* 5-Second Loading Progress Bar */}
        <div className="mt-9 w-64 sm:w-72 space-y-2.5">
          <div className="h-[4px] w-full bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FFBD24] origin-left transition-transform duration-75 ease-linear"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 tabular-nums">
            <span key={statusIdx} className="animate-hero-up">
              {STATUS_MESSAGES[statusIdx]}
            </span>
            <span className="text-[#FFBD24]">{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>

      {/* Crisp yellow edge accent along the bottom of the lifting curtain */}
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[4px] bg-[#FFBD24]" />
    </div>
  );
};
