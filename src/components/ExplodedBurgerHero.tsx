import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface BurgerLayer {
  id: string;
  src: string;
  alt: string;
  widthPct: number;
  stackedBottomPct: number;
  explodedOffsetPct: number;
  zIndex: number;
  delayMs: number;
  floatAmpPx: number;
  floatDur: string;
  floatDelay: string;
  rotateExplodedDeg: number;
}

const FLAME_BACKDROP_SRC = '/src/assets/images/hero_fire_flames_1798529994071.jpg';

const BURGER_LAYERS: BurgerLayer[] = [
  {
    id: 'bottom-bun',
    src: '/src/assets/images/layer_bottom_bun.png',
    alt: 'Toasted brioche bottom bun',
    widthPct: 64,
    stackedBottomPct: 14,
    explodedOffsetPct: 10.5,
    zIndex: 10,
    delayMs: 0,
    floatAmpPx: 4,
    floatDur: '3.6s',
    floatDelay: '0s',
    rotateExplodedDeg: -1,
  },
  {
    id: 'lettuce',
    src: '/src/assets/images/layer_lettuce.png',
    alt: 'Crisp green curly lettuce',
    widthPct: 72,
    stackedBottomPct: 20.5,
    explodedOffsetPct: 4.5,
    zIndex: 20,
    delayMs: 130,
    floatAmpPx: -5,
    floatDur: '3.2s',
    floatDelay: '0.2s',
    rotateExplodedDeg: 1.5,
  },
  {
    id: 'tomato',
    src: '/src/assets/images/layer_tomato.png',
    alt: 'Fresh ripe tomato slices',
    widthPct: 63,
    stackedBottomPct: 28,
    explodedOffsetPct: -1,
    zIndex: 30,
    delayMs: 260,
    floatAmpPx: -5.5,
    floatDur: '3.5s',
    floatDelay: '0.4s',
    rotateExplodedDeg: -1.4,
  },
  {
    id: 'onions',
    src: '/src/assets/images/layer_onions.png',
    alt: 'Crisp red onion rings',
    widthPct: 58,
    stackedBottomPct: 31,
    explodedOffsetPct: -7.5,
    zIndex: 40,
    delayMs: 400,
    floatAmpPx: -6,
    floatDur: '3.1s',
    floatDelay: '0.55s',
    rotateExplodedDeg: 1.8,
  },
  {
    id: 'bacon',
    src: '/src/assets/images/layer_bacon.png',
    alt: 'Crispy smoked bacon strips',
    widthPct: 70,
    stackedBottomPct: 32.5,
    explodedOffsetPct: -14.5,
    zIndex: 50,
    delayMs: 560,
    floatAmpPx: -6.5,
    floatDur: '3.4s',
    floatDelay: '0.3s',
    rotateExplodedDeg: -1.6,
  },
  {
    id: 'patty',
    src: '/src/assets/images/layer_patty.png',
    alt: 'Juicy flame-seared smash beef patty',
    widthPct: 65,
    stackedBottomPct: 39.5,
    explodedOffsetPct: -19.5,
    zIndex: 60,
    delayMs: 740,
    floatAmpPx: -7,
    floatDur: '3.3s',
    floatDelay: '0.1s',
    rotateExplodedDeg: 1.1,
  },
  {
    id: 'cheese',
    src: '/src/assets/images/layer_cheese.png',
    alt: 'Melted golden cheddar cheese',
    widthPct: 63.5,
    stackedBottomPct: 41.5,
    explodedOffsetPct: -25.8,
    zIndex: 70,
    delayMs: 920,
    floatAmpPx: -7.5,
    floatDur: '3.0s',
    floatDelay: '0.65s',
    rotateExplodedDeg: -1.2,
  },
  {
    id: 'top-bun',
    src: '/src/assets/images/layer_top_bun.png',
    alt: 'Glossy toasted sesame brioche top bun',
    widthPct: 66,
    stackedBottomPct: 47,
    explodedOffsetPct: -29,
    zIndex: 80,
    delayMs: 1120,
    floatAmpPx: -8,
    floatDur: '3.4s',
    floatDelay: '0.45s',
    rotateExplodedDeg: 1.3,
  },
];

const STEAM_PLUMES = [
  { left: '22%', bottom: '36%', size: '96px', drift: '-34px', dur: '4.6s', delay: '0s', opacity: '0.32' },
  { left: '50%', bottom: '38%', size: '112px', drift: '18px', dur: '5.1s', delay: '0.9s', opacity: '0.28' },
  { left: '72%', bottom: '35%', size: '98px', drift: '36px', dur: '4.4s', delay: '1.6s', opacity: '0.3' },
  { left: '34%', bottom: '40%', size: '84px', drift: '-18px', dur: '4.9s', delay: '2.4s', opacity: '0.25' },
  { left: '64%', bottom: '41%', size: '88px', drift: '28px', dur: '4.2s', delay: '3.0s', opacity: '0.27' },
];

export const ExplodedBurgerHero: React.FC<{
  introDone?: boolean;
  compact?: boolean;
}> = ({ introDone = true, compact = false }) => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [phase, setPhase] = useState<'exploded' | 'stacked'>(prefersReduced ? 'stacked' : 'exploded');
  const [settled, setSettled] = useState(prefersReduced);
  const [impactCycle, setImpactCycle] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();
    if (!introDone) {
      setPhase('exploded');
      setSettled(false);
      return;
    }
    if (prefersReduced) {
      setPhase('stacked');
      setSettled(true);
      return;
    }
    setPhase('exploded');
    setSettled(false);
    const t1 = window.setTimeout(() => {
      setPhase('stacked');
    }, 850);
    const t2 = window.setTimeout(() => {
      setSettled(true);
      setImpactCycle((c) => c + 1);
    }, 2200);
    timersRef.current = [t1, t2];
    return clearTimers;
  }, [introDone, prefersReduced]);

  const toggleStack = () => {
    clearTimers();
    if (phase === 'stacked') {
      setSettled(false);
      setPhase('exploded');
    } else {
      setPhase('stacked');
      const t = window.setTimeout(() => {
        setSettled(true);
        setImpactCycle((c) => c + 1);
      }, 1300);
      timersRef.current = [t];
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });
  const isStacked = phase === 'stacked';

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex flex-col items-center justify-center select-none w-full ${
        compact ? 'lg:items-end' : ''
      }`}
    >
      <button
        type="button"
        onClick={toggleStack}
        aria-label={isStacked ? 'Explode burger layers' : 'Stack burger layers together'}
        className={`group relative w-full aspect-[440/600] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD24] rounded-3xl ${
          compact
            ? 'max-w-[260px] sm:max-w-[300px] lg:max-w-[310px]'
            : 'max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]'
        }`}
      >
        {/* Warm radial ember glow blending seamlessly into the hero background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[8%] -translate-x-1/2 w-[118%] h-[78%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,152,24,0.42)_0%,rgba(214,76,12,0.18)_45%,transparent_72%)] blur-[26px]"
        />

        {/* Seamless radial-masked dual flickering flame backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-22%] bottom-[2%] h-[88%] overflow-visible"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 58% 62% at 50% 62%, #000 35%, transparent 82%)',
            maskImage: 'radial-gradient(ellipse 58% 62% at 50% 62%, #000 35%, transparent 82%)',
          }}
        >
          <img
            src={FLAME_BACKDROP_SRC}
            alt=""
            draggable={false}
            className="animate-flame-a absolute left-1/2 bottom-0 w-[108%] h-full object-cover object-bottom mix-blend-screen opacity-85"
          />
          <img
            src={FLAME_BACKDROP_SRC}
            alt=""
            draggable={false}
            className="animate-flame-b absolute left-1/2 bottom-[-4%] w-[98%] h-[92%] object-cover object-bottom mix-blend-screen opacity-50"
          />
        </div>

        {/* Golden impact glow pulse when layers slam into place */}
        {settled && impactCycle > 0 && (
          <div
            key={impactCycle}
            aria-hidden="true"
            className="animate-stack-impact pointer-events-none absolute left-1/2 bottom-[14%] w-[86%] h-[24%] rounded-full bg-[#FFBD24]/55 blur-[42px]"
          />
        )}

        {/* Dynamic ground shadow underneath bottom bun */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[11.5%] -translate-x-1/2 h-[7%] rounded-full bg-black/80 blur-[14px] transition-all duration-700"
          style={{
            width: isStacked ? '60%' : '46%',
            opacity: isStacked ? 0.9 : 0.45,
          }}
        />

        {/* Back rising warm steam plumes */}
        {settled && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-visible">
            {STEAM_PLUMES.slice(0, 3).map((plume, idx) => (
              <span
                key={`back-${idx}`}
                className="animate-steam-plume absolute rounded-full blur-[22px]"
                style={
                  {
                    left: plume.left,
                    bottom: plume.bottom,
                    width: plume.size,
                    height: plume.size,
                    marginLeft: `calc(${plume.size} / -2)`,
                    background:
                      'radial-gradient(circle, rgba(255,248,236,0.68) 0%, rgba(255,220,175,0.22) 52%, transparent 74%)',
                    '--steam-drift': plume.drift,
                    '--steam-dur': plume.dur,
                    '--steam-delay': plume.delay,
                    '--steam-opacity': plume.opacity,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Interactive pointer-parallax container holding all 8 burger layers */}
        <div
          className="relative w-full h-full transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)` }}
        >
          {BURGER_LAYERS.map((layer) => {
            const offsetPct = isStacked ? 0 : layer.explodedOffsetPct;
            const rotateDeg = isStacked ? 0 : layer.rotateExplodedDeg;
            const scaleVal = isStacked ? 1 : 0.97;
            const delay = isStacked
              ? `${layer.delayMs}ms`
              : `${Math.round((1120 - layer.delayMs) * 0.22)}ms`;

            return (
              <div
                key={layer.id}
                className="pointer-events-none absolute inset-0"
                style={{
                  zIndex: layer.zIndex,
                  transform: `translate3d(0, ${offsetPct}%, 0)`,
                  transition: `transform ${isStacked ? '680ms' : '640ms'} ${
                    isStacked
                      ? 'cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'cubic-bezier(0.16, 1, 0.3, 1)'
                  } ${delay}`,
                  willChange: 'transform',
                }}
              >
                <div
                  className={!isStacked && !prefersReduced ? 'animate-layer-float absolute inset-0' : 'absolute inset-0'}
                  style={
                    {
                      '--float-amp': `${layer.floatAmpPx}px`,
                      '--float-dur': layer.floatDur,
                      '--float-delay': layer.floatDelay,
                    } as React.CSSProperties
                  }
                >
                  <img
                    src={layer.src}
                    alt={layer.alt}
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    className="absolute left-1/2 select-none max-w-none drop-shadow-[0_14px_18px_rgba(0,0,0,0.68)]"
                    style={{
                      width: `${layer.widthPct}%`,
                      bottom: `${layer.stackedBottomPct}%`,
                      transform: `translate3d(-50%, 0, 0) rotate(${rotateDeg}deg) scale(${scaleVal})`,
                      transition: `transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Front wispy rising steam plumes */}
        {settled && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[95] overflow-visible">
            {STEAM_PLUMES.slice(2).map((plume, idx) => (
              <span
                key={`front-${idx}`}
                className="animate-steam-plume absolute rounded-full blur-[20px]"
                style={
                  {
                    left: idx === 0 ? '18%' : idx === 1 ? '80%' : '46%',
                    bottom: idx === 2 ? '34%' : '29%',
                    width: plume.size,
                    height: plume.size,
                    marginLeft: `calc(${plume.size} / -2)`,
                    background:
                      'radial-gradient(circle, rgba(255,250,242,0.58) 0%, rgba(255,232,200,0.18) 54%, transparent 74%)',
                    '--steam-drift': idx === 0 ? '-42px' : idx === 1 ? '44px' : '12px',
                    '--steam-dur': plume.dur,
                    '--steam-delay': `${idx * 0.85}s`,
                    '--steam-opacity': '0.26',
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}
      </button>

      {/* Clean minimal toggle matching burgerbros-theta.vercel.app */}
      <button
        type="button"
        onClick={toggleStack}
        className="relative z-10 -mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/55 hover:text-[#FFBD24] transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        {isStacked ? 'Tap To Explode' : 'Tap To Stack'}
      </button>
    </div>
  );
};
