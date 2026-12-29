import React from 'react';
import { ArrowRight, Award, Flame, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner, SmartImage } from '../components/BrandUI';
import { ClipReveal, Reveal, SpinningStampBadge, TiltSurface } from '../components/MotionUI';

const TIMELINE = [
  {
    year: '2019',
    title: 'The First Flat-Top Grill',
    desc: 'Brothers Marcus and Leo Brooks opened a tiny 600 sq ft smash counter on Mercer Street with one scorching steel grill and a dream.',
  },
  {
    year: '2021',
    title: 'House Sauces & Loaded Fries',
    desc: 'After thirty-eight sauce trials, Signature Bros Sauce went viral alongside our twice-fried Cheddar Bacon Loaded Fries boxes.',
  },
  {
    year: '2023',
    title: 'Late-Night Shake Bar & Catering',
    desc: 'Launched hand-spun custard milkshakes, warm cast-iron brownie skillets, and our live smash-slider truck for parties and weddings.',
  },
  {
    year: '2026',
    title: 'Four Kitchens Strong',
    desc: 'Now proudly serving Manhattan, Brooklyn, and Queens with four buzzing kitchens, extended weekend hours, and crisp-locked delivery.',
  },
];

const GALLERY = [
  { src: IMAGES.outletInterior, label: 'SoHo Flagship Grill' },
  { src: IMAGES.heroBurger, label: 'The Double Bros Smash' },
  { src: IMAGES.crispyChicken, label: 'Nashville Crispy Chicken' },
  { src: IMAGES.loadedFriesCombo, label: 'Loaded Fries Feast' },
  { src: IMAGES.shakeBrownie, label: 'Fudge Brownie Thick Shake' },
  { src: IMAGES.dessertBrownie, label: 'Warm Skillet Brownie' },
];

export const OurStoryPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="OUR STORY"
        subtitle="Built around a scorching flat-top grill, honest ingredients, and the simple belief that great burgers bring people together."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Our Story' }]}
        image={IMAGES.outletInterior}
      />

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55]">
              How It Started
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#080808] leading-tight">
              Obsessed With Lacy Edges & Honest Flavor.
            </h2>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Before Burger Bros had four kitchens, it was a Friday-night backyard obsession. We grew tired of dry, overgrown burgers stacked with filler. So we stripped everything back: dry-aged chuck and brisket ground cold every morning, smashed hard onto dry 500°F steel, draped in aged cheddar, and tucked into toasted brioche.
            </p>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Today, thousands of smash burgers leave our grills every week—whether it’s a quick SoHo lunch, a late-night shake run with friends, or a live smash slider bar at a Brooklyn wedding.
            </p>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="btn-sheen mt-2 inline-flex items-center gap-2 px-7 h-12 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Explore Full Menu
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
          <div className="lg:col-span-6 relative">
            <ClipReveal origin="right" delay={100} className="rounded-2xl shadow-xl">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#080808]">
                <SmartImage
                  src={IMAGES.heroBurger}
                  alt="Signature Double Bros Smash burger with melted cheddar"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </ClipReveal>
            <div className="hidden sm:block absolute -bottom-6 -left-5 z-10">
              <SpinningStampBadge dark={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#080808] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="bg-[#141414] rounded-2xl p-8 sm:p-10 border border-white/10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-3">
              Our Mission
            </p>
            <h3 className="font-display text-3xl font-bold uppercase text-white mb-4">
              Unbeatable Craft, Served Hot & Fast.
            </h3>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              To serve every guest a sizzling double smash burger, crisp loaded fry box, or thick custard shake made from fresh, traceable ingredients—delivered fast and cooked with real hospitality.
            </p>
          </div>
          <div className="bg-[#FFBD24] text-[#080808] rounded-2xl p-8 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#080808]/75 mb-3">
              Our Vision
            </p>
            <h3 className="font-display text-3xl font-bold uppercase text-[#080808] mb-4">
              The Neighborhood Kitchen Everyone Craves.
            </h3>
            <p className="text-sm sm:text-base text-[#080808]/85 leading-relaxed">
              To become the most loved craft smash kitchen across every neighborhood we join—known for crackling edges, bold house sauces, welcoming energy, and feasts worth sharing.
            </p>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
            Milestones
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
            Our Journey So Far
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TIMELINE.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 70} className="h-full">
              <TiltSurface
                intensity={3}
                className="h-full bg-white rounded-xl border border-[#E7E5DF] p-6 space-y-3 shadow-sm hover:shadow-lg"
              >
                <span className="font-display text-4xl font-bold text-[#FFBD24] tabular-nums block">
                  {item.year}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-[#080808]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5A55] leading-relaxed">{item.desc}</p>
              </TiltSurface>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quality Standards */}
      <section className="bg-white border-y border-[#E7E5DF] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808] mb-10 text-center">
            Our Quality Promise
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              { icon: Flame, title: 'Fresh Daily Grind', desc: 'Dry-aged chuck, brisket, and short rib ground cold every morning.' },
              { icon: ShieldCheck, title: '500°F Steel Sear', desc: 'Dry seasoned flat-top searing locks in juice and crispy lace.' },
              { icon: Award, title: 'Morning Brioche', desc: 'Pillowy sesame brioche baked locally and delivered at dawn.' },
              { icon: HeartHandshake, title: 'Scratch Sauces', desc: 'Bros Sauce, hickory BBQ, and buttermilk ranch whisked fresh daily.' },
            ].map((q) => {
              const Icon = q.icon;
              return (
                <div key={q.title} className="text-center space-y-3 p-4">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#080808] text-[#FFBD24] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase text-[#080808]">{q.title}</h3>
                  <p className="text-sm text-[#5C5A55] leading-relaxed">{q.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kitchen Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Inside The Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
              Burger Bros Gallery
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY.map((item, idx) => (
            <ClipReveal key={item.label} delay={idx * 65} origin="bottom" className="rounded-xl shadow-md">
              <div className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#080808]">
                <SmartImage
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent flex items-end p-5">
                  <span className="font-display text-lg font-bold uppercase tracking-wide text-white drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                    {item.label}
                  </span>
                </div>
              </div>
            </ClipReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
