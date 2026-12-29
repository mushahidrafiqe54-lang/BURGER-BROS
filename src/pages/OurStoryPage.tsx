import React from 'react';
import { Award, Flame, HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner, SmartImage } from '../components/BrandUI';
import { ClipReveal, Reveal, SpinningStampBadge, TiltSurface } from '../components/MotionUI';

const TIMELINE = [
  {
    year: '2019',
    title: 'The First Flat-Top',
    desc: 'Two brothers launched a 600 sq ft neighborhood grill counter in SoHo with four smash burgers, skin-on fries, and one golden sauce.',
  },
  {
    year: '2021',
    title: 'Buttermilk Crunch & Shakes',
    desc: 'After 30 kitchen tests, we debuted our Fiery Buttermilk Chicken sandwich and hand-spun Fudge Brownie Thick Shakes.',
  },
  {
    year: '2023',
    title: 'Westside Yard & Catering Fleet',
    desc: 'Opened our second dining room in Chelsea with an outdoor patio and launched live flat-top catering for offices and weddings.',
  },
  {
    year: '2026',
    title: 'Four Kitchens Strong',
    desc: 'Now proudly serving New York and Brooklyn with four vibrant kitchens, late-night dining, and hot thermal delivery.',
  },
];

const GALLERY = [
  { src: IMAGES.outletInterior, label: 'Flagship Open Kitchen' },
  { src: IMAGES.mushroomSwiss, label: 'Mushroom Swiss Truffle' },
  { src: IMAGES.crispyWrap, label: 'Griddle-Pressed Chicken Wrap' },
  { src: IMAGES.sidesTendersRings, label: 'Tenders & Golden Rings' },
  { src: IMAGES.shakeBrownie, label: 'Fudge Brownie Thick Shake' },
  { src: IMAGES.dessertBrownie, label: 'Warm Skillet Brownie' },
];

export const OurStoryPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="OUR STORY"
        subtitle="Built around a blistering steel flat-top, honest ingredients, and the simple belief that great burgers bring people together."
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
              Obsessed With Crispy Edges & Honest Flavor.
            </h2>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Before Burger Bros had four branches, it was a weekend backyard experiment. We grew tired of overly tall, dry pub burgers that fell apart on the first bite. So we stripped everything back: fresh chuck ground daily, pressed paper-thin on roaring steel until every edge turns caramelized and lacy, then stacked with melted cheddar and toasted brioche.
            </p>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Today, thousands of burgers leave our grills every week—whether it’s a quick solo lunch, a loud Friday night booth with friends, or a live smash station at a Brooklyn wedding.
            </p>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="btn-sheen mt-2 inline-flex items-center gap-2 px-7 h-12 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Explore Our Menu
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
          <div className="lg:col-span-6 relative">
            <ClipReveal origin="right" delay={100} className="rounded-2xl shadow-xl">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#080808]">
                <SmartImage
                  src={IMAGES.heroBurger}
                  alt="Freshly smashed triple burger"
                  imagePosition="70% 50%"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </ClipReveal>
            <div className="hidden sm:block absolute -bottom-6 -left-5 z-10">
              <SpinningStampBadge dark={false} label="100% PRIME CHUCK · SMASHED HOT · " />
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
              Unbeatable Craft, Served Fast & Warm.
            </h3>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              To serve every guest a freshly smashed burger made from real, responsibly sourced ingredients—delivered fast, priced fairly, and wrapped with pride in every single order.
            </p>
          </div>
          <div className="bg-[#FFBD24] text-[#080808] rounded-2xl p-8 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#080808]/75 mb-3">
              Our Vision
            </p>
            <h3 className="font-display text-3xl font-bold uppercase text-[#080808] mb-4">
              The Neighborhood Table Everyone Remembers.
            </h3>
            <p className="text-sm sm:text-base text-[#080808]/85 leading-relaxed">
              To become the most loved craft burger house across every neighborhood we enter—known for electric black-and-yellow spaces, welcoming crews, and food people genuinely crave together.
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

      {/* Food Quality Standards */}
      <section className="bg-white border-y border-[#E7E5DF] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808] mb-10 text-center">
            Our Quality Promise
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              { icon: Flame, title: 'Daily Fresh Grind', desc: 'Prime chuck blended and chilled every morning—zero frozen patties ever.' },
              { icon: ShieldCheck, title: 'Real Aged Cheddar', desc: 'Melts glossy and smooth across blistering beef edges for rich balance.' },
              { icon: Award, title: 'Local Brioche Bakers', desc: 'Soft pillowy buns delivered each dawn and toasted in golden butter.' },
              { icon: HeartHandshake, title: 'House-Crafted Sauces', desc: 'Every golden sauce, chipotle mayo, and slaw dressing is whisked in-house.' },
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

      {/* Restaurant Gallery */}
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
