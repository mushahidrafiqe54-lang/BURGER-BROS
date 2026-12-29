import React, { useState } from 'react';
import { Check, PartyPopper, Briefcase, Heart, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner } from '../components/BrandUI';
import { Reveal } from '../components/MotionUI';

export const CateringPage: React.FC = () => {
  const { cateringPackages, submitCateringInquiry, formatPrice } = useApp();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Corporate Events',
    guestCount: 40,
    eventDate: '',
    packageName: cateringPackages[1]?.name || 'Custom',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const selectPackage = (pkgName: string, eventType: string) => {
    setForm((prev) => ({ ...prev, packageName: pkgName, eventType }));
    const el = document.getElementById('catering-inquiry-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guestCount = Math.max(10, Math.min(1000, Math.floor(Number(form.guestCount) || 20)));
    submitCateringInquiry({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      guestCount,
    });
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      eventType: 'Corporate Events',
      guestCount: 40,
      eventDate: '',
      packageName: cateringPackages[0]?.name || 'Custom',
      notes: '',
    });
  };

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="EVENT CATERING"
        subtitle="From office lunch drops and house parties to late-night wedding smash sliders—we bring the sizzling grill directly to you."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Catering' }]}
        image={IMAGES.comboMegaFeast}
      />

      {/* Catering Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: PartyPopper,
              title: 'Party Packages',
              desc: 'Birthdays, rooftop hangs, and game nights stacked with double smash boxes, loaded fries trays, wings, and thick shakes.',
            },
            {
              icon: Briefcase,
              title: 'Corporate Events',
              desc: 'Punctual, labeled gourmet burgers, crispy wraps, and dipping platters built for team lunches, pitches, and offsites.',
            },
            {
              icon: Heart,
              title: 'Wedding Catering',
              desc: 'An unforgettable midnight surprise with fresh-off-the-grill smash sliders, garlic fries cones, and mini custard shakes.',
            },
          ].map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <Reveal key={svc.title} delay={idx * 75} className="h-full">
                <div className="group hover-lift h-full bg-white rounded-xl border border-[#E7E5DF] p-7 space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#FFBD24] text-[#080808] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold uppercase text-[#080808]">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-[#5C5A55] leading-relaxed">{svc.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
            Curated Spreads
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
            Catering Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {cateringPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 75} className="h-full">
              <div
                className={`card-glow-border h-full rounded-2xl p-6 flex flex-col border ${
                  pkg.featured
                    ? 'bg-[#080808] text-white border-[#080808]'
                    : 'bg-white text-[#080808] border-[#E7E5DF]'
                }`}
              >
                <p
                  className={`text-xs font-extrabold uppercase tracking-wider mb-1 ${
                    pkg.featured ? 'text-[#FFBD24]' : 'text-[#5C5A55]'
                  }`}
                >
                  {pkg.eventType} · {pkg.guestsLabel}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase mb-2">{pkg.name}</h3>
                <p
                  className={`font-display text-4xl font-bold tabular-nums mb-3 whitespace-nowrap ${
                    pkg.featured ? 'text-[#FFBD24]' : 'text-[#080808]'
                  }`}
                >
                  {formatPrice(pkg.price, { showZeroDecimals: false })}
                </p>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    pkg.featured ? 'text-white/75' : 'text-[#5C5A55]'
                  }`}
                >
                  {pkg.description}
                </p>

                <ul className="space-y-2.5 text-sm mb-6 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-[#FFBD24]' : 'text-[#080808]'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-white/90' : 'text-[#080808]'}>{inc}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => selectPackage(pkg.name, pkg.eventType)}
                  className={`btn-sheen w-full h-11 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                    pkg.featured
                      ? 'bg-[#FFBD24] text-[#080808] hover:bg-[#E5A617]'
                      : 'bg-[#080808] text-white hover:bg-[#FFBD24] hover:text-[#080808]'
                  }`}
                >
                  Book This Package
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section id="catering-inquiry-form" className="bg-white border-t border-[#E7E5DF] py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C5A55] mb-2">
              Let’s Fire Up The Grill
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
              Request A Catering Quote
            </h2>
          </div>

          {submitted && (
            <div className="mb-6 p-5 rounded-xl bg-[#FFBD24]/20 border border-[#FFBD24] text-sm font-semibold text-[#080808]">
              Thank you! Your catering inquiry has been saved and routed to our events team. We’ll confirm availability within 24 hours.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-[#F8F7F4] rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jordan Lee"
                  className="w-full h-11 px-4 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full h-11 px-4 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full h-11 px-4 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Event Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className="w-full h-11 px-4 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Event Type
                </label>
                <select
                  value={form.eventType}
                  onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                  className="w-full h-11 px-3 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                >
                  <option>Party Package</option>
                  <option>Corporate Events</option>
                  <option>Wedding Catering</option>
                  <option>Custom</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Package
                </label>
                <select
                  value={form.packageName}
                  onChange={(e) => setForm({ ...form, packageName: e.target.value })}
                  className="w-full h-11 px-3 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                >
                  {cateringPackages.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="Custom">Custom Quote</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Estimated Guests
                </label>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  value={form.guestCount}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setForm({ ...form, guestCount: Number.isFinite(val) ? val : 0 });
                  }}
                  className="w-full h-11 px-4 rounded-lg bg-white border border-[#E7E5DF] text-sm tabular-nums focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Venue & Menu Preferences
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tell us about dietary preferences, venue access, timing, or custom add-ons..."
                className="w-full p-4 rounded-lg bg-white border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-13 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Submit Catering Inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
