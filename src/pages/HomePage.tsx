import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Flame,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import {
  ProductCard,
  SmartImage,
  StarRating,
} from '../components/BrandUI';
import { ExplodedBurgerHero } from '../components/ExplodedBurgerHero';
import {
  ClipReveal,
  CountUp,
  FloatingEmbers,
  KineticMarqueeBand,
  MagneticButton,
  ParallaxFrame,
  Reveal,
  SpinningStampBadge,
  SplitHeading,
  SpotlightSection,
} from '../components/MotionUI';

export const HomePage: React.FC<{ introDone?: boolean }> = ({ introDone = true }) => {
  const { navigate, products, categories, reviews, settings } = useApp();
  const [featuredTab, setFeaturedTab] = useState<string>('Bestsellers');

  const displayProducts = useMemo(() => {
    if (featuredTab === 'Bestsellers') {
      const bestsellers = products.filter((p) => p.isBestseller).slice(0, 6);
      return bestsellers.length >= 3 ? bestsellers : products.slice(0, 6);
    }
    return products.filter((p) => p.category === featuredTab).slice(0, 6);
  }, [featuredTab, products]);

  const approvedReviews = reviews.filter((r) => r.approved).slice(0, 3);
  const FEATURED_TABS = ['Bestsellers', 'Burgers', 'Loaded Fries', 'Combos', 'Desserts'];

  return (
    <div className="bg-[#F8F7F4]">
      {/* HERO SECTION WITH 8-LAYER EXPLODED FLAME-GRILLED BURGER */}
      <SpotlightSection className="bg-[#080808] overflow-hidden">
        {/* Background atmosphere: warm ember glow & floating sparks */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="animate-orb-drift absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#FFBD24]/10 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#E86F0C]/14 blur-[130px]"
          />
          <FloatingEmbers />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left column: Headline, subheading, CTAs, stats */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p
                className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FFBD24] mb-4 animate-hero-up"
                style={{ animationDelay: '40ms' }}
              >
                Craft Smash Kitchen · Est. 2019
              </p>
              <SplitHeading
                text={settings.heroHeading}
                as="h1"
                immediate
                baseDelay={90}
                wordStep={55}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white leading-[0.98] text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
              />
              <p
                className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl animate-hero-up"
                style={{ animationDelay: '220ms' }}
              >
                {settings.heroSubheading}
              </p>
              <div
                className="mt-9 flex flex-wrap items-center gap-4 animate-hero-up"
                style={{ animationDelay: '320ms' }}
              >
                <MagneticButton
                  onClick={() => navigate('/shop')}
                  className="btn-sheen inline-flex items-center gap-2 px-8 h-13 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shadow-[0_8px_28px_rgba(255,189,36,0.28)]"
                >
                  Order Online
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={() => navigate('/menu')}
                  strength={0.2}
                  className="inline-flex items-center gap-2 px-8 h-13 rounded-lg border-2 border-white/85 bg-[#080808]/35 backdrop-blur-[2px] hover:border-[#FFBD24] hover:text-[#FFBD24] text-white text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                >
                  View Menu
                </MagneticButton>
              </div>
              <div
                className="mt-10 pt-8 border-t border-white/20 grid grid-cols-3 gap-6 max-w-lg tabular-nums animate-hero-up"
                style={{ animationDelay: '420ms' }}
              >
                <div>
                  <p className="font-display text-3xl font-bold text-[#FFBD24]">
                    <CountUp target={100} suffix="%" />
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">Fresh Dry-Aged Beef</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    <CountUp target={4.9} decimals={1} suffix=" / 5" />
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">Avg. Guest Rating</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    <CountUp target={25} suffix=" Min" />
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">Hot Avg. Delivery</p>
                </div>
              </div>
            </div>

            {/* Right column: Interactive 8-Layer Exploded Flame-Grilled Burger */}
            <div className="lg:col-span-6 order-1 lg:order-2 relative flex items-center justify-center">
              <div
                className="hidden sm:block absolute top-2 right-0 lg:-right-2 z-20 animate-hero-up"
                style={{ animationDelay: '460ms' }}
              >
                <SpinningStampBadge />
              </div>
              <ExplodedBurgerHero introDone={introDone} />
            </div>
          </div>
        </div>

        {/* Animated scroll-down cue line */}
        <div
          aria-hidden="true"
          className="hidden sm:flex flex-col items-center gap-2 absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/60">
            Scroll
          </span>
          <span className="w-[1px] h-7 bg-white/25 overflow-hidden relative">
            <span className="animate-scroll-cue block w-full h-1/2 bg-[#FFBD24]" />
          </span>
        </div>
      </SpotlightSection>

      {/* FOOD CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Browse The Grill
            </p>
            <SplitHeading
              text="Food Categories"
              as="h2"
              className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]"
            />
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop', { searchCategory: 'All' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#080808] hover:text-[#B37E00] transition-colors cursor-pointer"
          >
            Explore All Items
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5">
          {categories.map((cat, idx) => {
            const catProducts = products.filter((p) => p.category === cat.name);
            const cover = catProducts[0]?.image || IMAGES.heroBurger;
            return (
              <Reveal key={cat.id} delay={idx * 45} direction="up">
                <button
                  type="button"
                  onClick={() => navigate('/shop', { searchCategory: cat.name })}
                  className="group w-full bg-white hover:bg-[#080808] border border-[#E7E5DF] hover:border-[#080808] rounded-xl p-2.5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                >
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#141414] mb-3">
                    <SmartImage
                      src={cover}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                    />
                  </div>
                  <span className="font-display text-[14px] font-bold uppercase tracking-wide text-[#080808] group-hover:text-white leading-tight">
                    {cat.name}
                  </span>
                  <span className="text-[11px] text-[#5C5A55] group-hover:text-white/60 mt-0.5 mb-1 tabular-nums">
                    {catProducts.length} {catProducts.length === 1 ? 'item' : 'items'}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SIGNATURE COLLECTION WITH INLINE CATEGORY TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Guest Favorites
            </p>
            <SplitHeading
              text="Signature Collection"
              as="h2"
              className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE7E0]/75 overflow-x-auto max-w-full">
              {FEATURED_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFeaturedTab(tab)}
                  className={`px-3.5 py-2 rounded-md text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    featuredTab === tab
                      ? 'bg-[#080808] text-[#FFBD24] shadow-sm'
                      : 'text-[#5C5A55] hover:text-[#080808]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                navigate('/shop', {
                  searchCategory: featuredTab === 'Bestsellers' ? 'All' : featuredTab,
                })
              }
              className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>

        <div
          key={featuredTab}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 animate-page-enter"
        >
          {displayProducts.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 55} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* KINETIC MARQUEE BAND */}
      <KineticMarqueeBand />

      {/* COMBO & DESSERTS PROMOTIONAL BANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Combo Promo Banner */}
          <ClipReveal origin="left" className="h-full rounded-2xl">
            <div className="group relative rounded-2xl overflow-hidden bg-[#080808] min-h-[380px] h-full flex items-end p-8 sm:p-10">
              <div className="absolute inset-0 overflow-hidden">
                <SmartImage
                  src={IMAGES.loadedFriesCombo}
                  alt="Double Smash Loaded Combo meal with cheesy fries and iced drink"
                  className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent" />
              </div>
              <div className="relative max-w-md">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-2">
                  Save Up To 18%
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight drop-shadow-sm">
                  Feast Combos Built For The Crew
                </h3>
                <p className="mt-3 text-sm text-white/90 leading-relaxed">
                  Stack double smash burgers with loaded cheddar fries, smoky BBQ wings, and icy drinks in one value box.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { searchCategory: 'Combos' })}
                  className="btn-sheen mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Shop Combos
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ClipReveal>

          {/* Desserts Promo Banner */}
          <ClipReveal origin="right" delay={120} className="h-full rounded-2xl">
            <div className="group relative rounded-2xl overflow-hidden bg-[#080808] min-h-[380px] h-full flex items-end p-8 sm:p-10">
              <div className="absolute inset-0 overflow-hidden">
                <SmartImage
                  src={IMAGES.dessertShakeBrownie}
                  alt="Fudge brownie thick shake paired with warm skillet brownie sundae"
                  className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent" />
              </div>
              <div className="relative max-w-md">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-2">
                  Sweet Late-Night Finish
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight drop-shadow-sm">
                  Thick Shakes & Warm Skillet Brownies
                </h3>
                <p className="mt-3 text-sm text-white/90 leading-relaxed">
                  Hand-spun chocolate custard shakes served beside molten fudge brownies, Belgian waffles, and cinnamon churros.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { searchCategory: 'Desserts' })}
                  className="btn-sheen mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Explore Desserts
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* KITCHEN STANDARDS — EDITORIAL NUMBERED BAND */}
      <SpotlightSection className="bg-[#080808] text-white py-16 sm:py-22 border-y border-white/10">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-xl mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFBD24] mb-2">
              Kitchen Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight text-balance">
              Why Every Smash Hits Harder Than The First
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {[
              {
                num: '01',
                title: 'Ground Fresh Daily',
                desc: 'Chuck, brisket, and short rib ground cold every morning—never frozen, zero fillers.',
              },
              {
                num: '02',
                title: '500°F Steel Sear',
                desc: 'Pressed hard onto dry seasoned steel for crackling lacy caramelized crust in 45 seconds.',
              },
              {
                num: '03',
                title: 'House-Made Sauces',
                desc: 'Signature Bros Sauce, hickory BBQ, and herb ranch whisked from scratch before every shift.',
              },
              {
                num: '04',
                title: 'Crisp-Locked Delivery',
                desc: 'Vented heat-trapping boxes keep fries golden and buns pillowy straight to your doorstep.',
              },
            ].map((feat, idx) => (
              <Reveal key={feat.num} delay={idx * 75} direction="up">
                <div className="group pt-5 border-t border-white/20 hover:border-[#FFBD24] transition-colors duration-300 space-y-3">
                  <span className="font-display text-3xl font-bold text-[#FFBD24] tabular-nums block">
                    {feat.num}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">{feat.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SpotlightSection>

      {/* OUR STORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <ClipReveal origin="left" className="rounded-2xl shadow-xl">
              <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#080808]">
                <ParallaxFrame speed={18} className="w-full h-full">
                  <SmartImage
                    src={IMAGES.outletInterior}
                    alt="Burger Bros flagship smash burger kitchen and warm dining room"
                    className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </ParallaxFrame>
              </div>
            </ClipReveal>
            <div className="hidden sm:block absolute -bottom-6 -right-5 z-10">
              <SpinningStampBadge dark={false} />
            </div>
          </div>
          <Reveal direction="right" delay={100} className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55]">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#080808] leading-[1.04] text-balance">
              Born On A Single Flat-Top. Built For The Neighborhood.
            </h2>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Started by brothers Marcus and Leo Brooks in 2019 with one blistering steel grill and thirty-eight tries at the perfect house sauce, Burger Bros grew into four buzzing New York kitchens—still smashing every single patty fresh to order.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-2 border-t border-[#E7E5DF]">
              <div className="flex items-start gap-3">
                <Flame className="w-5 h-5 text-[#080808] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold uppercase text-lg">500°F Sear</p>
                  <p className="text-xs text-[#5C5A55]">Lacy crispy edges on every double patty</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#080808] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold uppercase text-lg">4 Kitchens</p>
                  <p className="text-xs text-[#5C5A55]">Open late across Manhattan, Brooklyn & Queens</p>
                </div>
              </div>
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/our-story')}
                className="btn-sheen inline-flex items-center gap-2 px-7 h-12 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/outlets')}
                className="inline-flex items-center gap-2 px-7 h-12 rounded-lg border-2 border-[#080808] text-[#080808] hover:bg-[#080808] hover:text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Find An Outlet
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-white border-t border-[#E7E5DF] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Guest Love
            </p>
            <SplitHeading
              text="What Burger Lovers Say"
              as="h2"
              className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approvedReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 80} className="h-full">
                <article className="hover-lift h-full bg-[#F8F7F4] rounded-xl p-7 border border-[#E7E5DF] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <StarRating rating={rev.rating} />
                      <span className="text-xs text-[#5C5A55]">{rev.date}</span>
                    </div>
                    <p className="text-sm sm:text-base text-[#080808] leading-relaxed mb-6">
                      “{rev.comment}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E7E5DF]">
                    <p className="font-display font-bold uppercase tracking-wide text-[#080808]">
                      {rev.author}
                    </p>
                    <p className="text-xs text-[#5C5A55]">
                      {rev.role}
                      {rev.productName && ` · ${rev.productName}`}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
