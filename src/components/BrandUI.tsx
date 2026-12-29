import React, { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Heart,
  Plus,
  Star,
  Utensils,
  Layers,
  Package,
  CupSoda,
  IceCream,
  Sparkles,
  Check,
} from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { FloatingEmbers, SplitHeading, TiltSurface } from './MotionUI';

export const LOGO_SRC = '/src/assets/images/burger_bros_logo_1798529135210.jpg';

export const BurgerBrosLogo: React.FC<{
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ inverted = true, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const textClass =
    size === 'sm'
      ? 'text-lg tracking-wider'
      : size === 'lg'
        ? 'text-3xl tracking-wider'
        : 'text-xl sm:text-2xl tracking-wider';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <img
        src={LOGO_SRC}
        alt="Burger Bros logo"
        decoding="async"
        className={`${iconSize} rounded-lg object-cover shrink-0 bg-[#080808] ${
          inverted ? 'ring-1 ring-[#FFBD24]/45' : 'ring-1 ring-[#080808]/15 shadow-sm'
        }`}
      />
      <span
        className={`font-display font-bold uppercase leading-none ${textClass} ${
          inverted ? 'text-white' : 'text-[#080808]'
        }`}
      >
        BURGER <span className="text-[#FFBD24]">BROS</span>
      </span>
    </span>
  );
};

export const CategoryIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Flame':
      return <Flame className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Package':
      return <Package className={className} />;
    case 'CupSoda':
      return <CupSoda className={className} />;
    case 'IceCream':
      return <IceCream className={className} />;
    default:
      return <Utensils className={className} />;
  }
};

export const SmartImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imagePosition?: string;
  eager?: boolean;
}> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  imagePosition,
  eager = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] to-[#080808] flex flex-col items-center justify-center p-4 text-center">
        <Flame className="w-8 h-8 text-[#FFBD24] mb-2" />
        <span className="font-display text-xs tracking-wider uppercase text-white/80 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
      style={imagePosition ? { objectPosition: imagePosition } : undefined}
    />
  );
};

export const StarRating: React.FC<{
  rating: number;
  count?: number;
  size?: 'sm' | 'md';
  dark?: boolean;
}> = ({ rating, count, size = 'sm', dark = false }) => {
  const starClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      <Star className={`${starClass} fill-[#FFBD24] text-[#FFBD24]`} aria-hidden="true" />
      <span
        className={`${size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold ${
          dark ? 'text-white' : 'text-[#080808]'
        }`}
      >
        {rating.toFixed(1)}
      </span>
      {count !== undefined && (
        <span
          className={`${size === 'sm' ? 'text-xs' : 'text-sm'} ${
            dark ? 'text-white/60' : 'text-[#5C5A55]'
          }`}
        >
          ({count})
        </span>
      )}
    </span>
  );
};

export const ProductCard: React.FC<{
  product: Product;
  compact?: boolean;
}> = ({ product, compact = false }) => {
  const { navigate, addToCart, wishlist, toggleWishlist, formatPrice } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isSaved = wishlist.includes(product.id);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, { quantity: 1 });
    setJustAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <TiltSurface
      intensity={3}
      onClick={() => navigate(`/product/${product.slug}`)}
      className="group bg-white rounded-xl border border-[#E7E5DF]/90 overflow-hidden flex flex-col h-full cursor-pointer transition-shadow duration-300 hover:shadow-[0_16px_36px_-14px_rgba(8,8,8,0.16)]"
    >
      <div className={`relative w-full ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'} bg-[#141414] overflow-hidden`}>
        <SmartImage
          src={product.image}
          alt={product.name}
          imagePosition={product.imagePosition}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 hover:scale-105 cursor-pointer ${
            isSaved
              ? 'bg-[#FFBD24] text-[#080808]'
              : 'bg-white/95 text-[#080808] hover:bg-[#FFBD24]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#080808]' : ''}`} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-[#080808]/65 flex items-center justify-center">
            <span className="font-display uppercase tracking-widest text-white text-sm font-semibold px-4 py-1.5 border border-white/40 rounded-md">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C5A55] mb-2">
          <span className="font-semibold uppercase tracking-[0.12em] truncate">
            {product.category}
            <span aria-hidden="true" className="mx-1.5 text-[#C9C5BC]">·</span>
            {product.flavour}
          </span>
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        <h3 className="font-display text-[19px] font-bold uppercase tracking-wide text-[#080808] leading-snug mb-1.5 group-hover:text-[#9E6F00] transition-colors">
          {product.name}
        </h3>

        <p className="text-[13px] text-[#5C5A55] line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.shortDescription}
        </p>

        <div className="pt-3 border-t border-[#F0EEE9] flex items-center justify-between gap-2 min-w-0">
          <div className="tabular-nums flex items-baseline gap-1.5 min-w-0 flex-wrap">
            <span className="text-lg font-extrabold text-[#080808]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#5C5A55] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleQuickAdd}
            className={`btn-sheen inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              justAdded
                ? 'bg-[#FFBD24] text-[#080808]'
                : 'bg-[#080808] text-white hover:bg-[#FFBD24] hover:text-[#080808]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </TiltSurface>
  );
};

export const PageBanner: React.FC<{
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; path?: string }[];
  image: string;
  rightElement?: React.ReactNode;
}> = ({ title, subtitle, breadcrumb, image, rightElement }) => {
  const { navigate } = useApp();

  if (rightElement) {
    return (
      <section className="relative bg-[#080808] overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            aria-hidden="true"
            className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#FF7A00]/16 blur-[110px]"
          />
          <FloatingEmbers />
        </div>
        <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              {breadcrumb && (
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-2 text-xs font-semibold text-white/90 mb-4 animate-hero-up drop-shadow-sm"
                >
                  {breadcrumb.map((item, idx) => (
                    <React.Fragment key={item.label}>
                      {idx > 0 && <span aria-hidden="true" className="text-white/60">/</span>}
                      {item.path ? (
                        <button
                          type="button"
                          onClick={() => navigate(item.path!)}
                          className="hover:text-[#FFBD24] transition-colors cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <span className="text-[#FFBD24]">{item.label}</span>
                      )}
                    </React.Fragment>
                  ))}
                </nav>
              )}
              <SplitHeading
                text={title}
                as="h1"
                immediate
                baseDelay={60}
                wordStep={55}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide text-white leading-[1.02] max-w-3xl text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
              />
              <p
                className="mt-4 text-base sm:text-lg text-white/90 max-w-xl leading-relaxed animate-hero-up"
                style={{ animationDelay: '160ms' }}
              >
                {subtitle}
              </p>
            </div>
            <div className="lg:col-span-5">{rightElement}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-[#080808] overflow-hidden border-b border-white/10 min-h-[260px] sm:min-h-[300px] flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <SmartImage
          src={image}
          alt={title}
          eager
          className="w-full h-full object-cover object-center brightness-105 contrast-105"
        />
        {/* Clean left-only scrim so the banner photo stays bright and crystal clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-[#080808]/32 to-transparent"
        />
        <FloatingEmbers />
      </div>
      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-white/90 mb-4 animate-hero-up drop-shadow-sm"
          >
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={item.label}>
                {idx > 0 && <span aria-hidden="true" className="text-white/60">/</span>}
                {item.path ? (
                  <button
                    type="button"
                    onClick={() => navigate(item.path!)}
                    className="hover:text-[#FFBD24] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className="text-[#FFBD24]">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <SplitHeading
          text={title}
          as="h1"
          immediate
          baseDelay={60}
          wordStep={55}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide text-white leading-[1.02] max-w-3xl text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
        />
        <p
          className="mt-4 text-base sm:text-lg text-white/95 max-w-xl leading-relaxed animate-hero-up drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]"
          style={{ animationDelay: '160ms' }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
};
