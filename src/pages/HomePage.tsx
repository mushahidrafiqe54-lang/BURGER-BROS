import React from 'react';
import {
  ArrowRight,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  Truck,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import {
  CategoryIcon,
  ProductCard,
  SmartImage,
  StarRating,
} from '../components/BrandUI';
import {
  CountUp,
  KineticMarqueeBand,
  MagneticButton,
  Reveal,
  SpotlightSection,
} from '../components/MotionUI';

export const HomePage: React.FC = () => {
  const { navigate, products, categories, reviews, settings } = useApp();

  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 6);
  const displayProducts = bestsellers.length >= 3 ? bestsellers : products.slice(0, 6);
  const approvedReviews = reviews.filter((r) => r.approved).slice(0, 3);

  return (
    <div className="bg-[#F8F7F4]">
      {/* HERO SECTION */}
      <SpotlightSection className="bg-[#080808]">
        <div className="absolute inset-0 overflow-hidden">
          <SmartImage
            src={IMAGES.heroBurger}
            alt="Signature triple smash cheeseburger on matte black slate"
            eager
            className="w-full h-full object-cover object-right brightness-105 contrast-105 animate-ken-burns"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/50 to-transparent"
          />
          {/* Subtle drifting golden ambient glow orb */}
          <div
            aria-hidden="true"
            className="animate-orb-drift pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#FFBD24]/12 blur-[110px]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FFBD24] mb-4 animate-hero-up"
              style={{ animationDelay: '40ms' }}
            >
              Craft Smash Kitchen · Est. 2019
            </p>
            <div className="overflow-hidden">
              <h1
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white leading-[0.98] text-balance animate-mask-reveal drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
                style={{ animationDelay: '100ms' }}
              >
                {settings.heroHeading}
              </h1>
            </div>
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
        </div>
      </SpotlightSection>

      {/* FOOD CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Browse Cravings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
              Food Categories
            </h2>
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {categories.map((cat, idx) => {
            const count = products.filter((p) => p.category === cat.name).length;
            return (
              <Reveal key={cat.id} delay={idx * 55} direction="up">
                <button
                  type="button"
                  onClick={() => navigate('/shop', { searchCategory: cat.name })}
                  className="group w-full bg-white hover:bg-[#080808] border border-[#E7E5DF] hover:border-[#080808] rounded-xl p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FFBD24] text-[#080808] flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <CategoryIcon name={cat.iconName} className="w-6 h-6" />
                  </div>
                  <span className="font-display text-base font-bold uppercase tracking-wide text-[#080808] group-hover:text-white">
                    {cat.name}
                  </span>
                  <span className="text-xs text-[#5C5A55] group-hover:text-white/65 mt-1 tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* BESTSELLING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Fan Favorites
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
              Bestselling Products
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            View Full Shop
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {displayProducts.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 70} className="h-full">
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
          <Reveal direction="left" className="h-full">
            <div className="group relative rounded-2xl overflow-hidden bg-[#080808] min-h-[380px] h-full flex items-end p-8 sm:p-10">
              <div className="absolute inset-0 overflow-hidden">
                <SmartImage
                  src={IMAGES.loadedFriesCombo}
                  alt="Loaded smash fries combo meal"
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
                  Bundle our double smash burgers with golden loaded beef fries and chilled craft sodas.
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
          </Reveal>

          {/* Desserts Promo Banner */}
          <Reveal direction="right" delay={100} className="h-full">
            <div className="group relative rounded-2xl overflow-hidden bg-[#080808] min-h-[380px] h-full flex items-end p-8 sm:p-10">
              <div className="absolute inset-0 overflow-hidden">
                <SmartImage
                  src={IMAGES.dessertShakeBrownie}
                  alt="Thick chocolate fudge shake and warm skillet brownie"
                  className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent" />
              </div>
              <div className="relative max-w-md">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-2">
                  Late-Night Sweet Spot
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight drop-shadow-sm">
                  Thick Shakes & Warm Skillet Brownies
                </h3>
                <p className="mt-3 text-sm text-white/90 leading-relaxed">
                  Hand-spun Belgian chocolate gelato shakes poured beside gooey warm dark chocolate brownies.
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
          </Reveal>
        </div>
      </section>

      {/* RESTAURANT FEATURES */}
      <SpotlightSection className="bg-[#080808] text-white py-16 sm:py-20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Flame,
                title: 'Never Frozen Beef',
                desc: 'Ground fresh every morning from prime chuck cuts and smashed hot to order.',
              },
              {
                icon: Truck,
                title: 'Fast Hot Delivery',
                desc: 'Thermal vented matte boxes keep your buns toasted and fries crisp to your door.',
              },
              {
                icon: ShieldCheck,
                title: 'Clean Ingredients',
                desc: 'No artificial fillers. Real aged cheddar, local brioche, and house-made sauces.',
              },
              {
                icon: Award,
                title: 'Open Late Daily',
                desc: 'Serving dinner crowds and midnight cravings until 12 AM (1 AM weekends).',
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={idx * 75} direction="up">
                  <div className="group space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[#FFBD24] text-[#080808] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">{feat.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </SpotlightSection>

      {/* OUR STORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#080808] shadow-xl">
              <SmartImage
                src={IMAGES.outletInterior}
                alt="Burger Bros flagship restaurant interior with open kitchen grill"
                className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal direction="right" delay={100} className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55]">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#080808] leading-[1.04] text-balance">
              Born On A Single Flat-Top. Built For The Neighborhood.
            </h2>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Started by two brothers obsessed with crispy seared edges and warm hospitality, Burger Bros opened its first grill counter in 2019 with just four burgers and one golden sauce. Today we run four bustling kitchens—and every single patty is still pressed fresh to order.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-2 border-t border-[#E7E5DF]">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#080808] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold uppercase text-lg">90 Seconds</p>
                  <p className="text-xs text-[#5C5A55]">Optimal sear at 475°F for lacy edges</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#080808] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold uppercase text-lg">4 Branches</p>
                  <p className="text-xs text-[#5C5A55]">Serving New York & Brooklyn daily</p>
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
              What Burger Lovers Say
            </h2>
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
