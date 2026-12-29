import React from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner, SmartImage } from '../components/BrandUI';
import { Reveal } from '../components/MotionUI';

export const OutletsPage: React.FC = () => {
  const { outlets, navigate } = useApp();

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="OUR OUTLETS"
        subtitle="Visit any Burger Bros kitchen for sizzling flat-top energy, thick custard shakes, crispy loaded fries, and late-night tables."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Outlets' }]}
        image={IMAGES.outletInterior}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {outlets.map((branch, idx) => (
            <Reveal key={branch.id} delay={idx * 80} className="h-full">
              <article
                className="group hover-lift bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-[16/9] bg-[#080808] overflow-hidden">
                  <SmartImage
                    src={branch.image}
                    alt={branch.name}
                    className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-106"
                  />
                </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#5C5A55] mb-1">
                  {branch.area} · {branch.city}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#080808] mb-5">
                  {branch.name}
                </h2>

                <div className="space-y-3 text-sm text-[#080808] mb-6 flex-1">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#080808] shrink-0 mt-1" />
                    <span className="text-[#5C5A55]">{branch.address}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#080808] shrink-0 mt-1" />
                    <span className="text-[#5C5A55]">{branch.hours}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#080808] shrink-0" />
                    <a
                      href={`tel:${branch.phone}`}
                      className="font-semibold text-[#080808] hover:text-[#B37E00] tabular-nums"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>

                {branch.features.length > 0 && (
                  <p className="text-xs font-semibold text-[#5C5A55] pb-5 mb-5 border-b border-[#F0EEE9]">
                    {branch.features.join(' · ')}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="h-11 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get Directions
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/shop')}
                    className="btn-sheen h-11 rounded-lg bg-[#080808] hover:bg-[#1F1F1F] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Order Pickup
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
