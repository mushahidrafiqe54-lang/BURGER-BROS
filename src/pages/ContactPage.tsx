import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner } from '../components/BrandUI';
import { Reveal } from '../components/MotionUI';

export const ContactPage: React.FC = () => {
  const { settings, submitContactInquiry } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Question',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContactInquiry(form);
    setSent(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'General Question',
      message: '',
    });
  };

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="CONTACT US"
        subtitle="Questions about an order, catering feast, franchise inquiry, or just want to say hey? Drop us a note anytime."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        image={IMAGES.outletInterior}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            <div className="bg-[#080808] text-white rounded-2xl p-8 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-2">
                  Say Hello
                </p>
                <h2 className="font-display text-3xl font-bold uppercase text-white">
                  SoHo Flagship HQ
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">Phone</p>
                    <a href={`tel:${settings.phone}`} className="font-bold text-white hover:text-[#FFBD24] tabular-nums">
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">Email</p>
                    <a href={`mailto:${settings.email}`} className="font-bold text-white hover:text-[#FFBD24]">
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">Address</p>
                    <p className="font-semibold text-white/90">{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">Hours</p>
                    <p className="text-white/85">Mon–Thu: 11:00 AM – 12:00 AM</p>
                    <p className="text-white/85">Fri–Sun: 11:00 AM – 1:00 AM</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center gap-3">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Social"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal direction="right" delay={100} className="lg:col-span-7 bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-10">
            <h2 className="font-display text-3xl font-bold uppercase text-[#080808] mb-2">
              Send Us A Message
            </h2>
            <p className="text-sm text-[#5C5A55] mb-6">
              Our hospitality team replies to all messages within one business day.
            </p>

            {sent && (
              <div className="mb-6 p-4 rounded-lg bg-[#FFBD24]/20 border border-[#FFBD24] text-sm font-semibold text-[#080808]">
                Message sent! Thanks for reaching out to Burger Bros.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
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
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  >
                    <option>General Question</option>
                    <option>Order Support</option>
                    <option>Catering Inquiry</option>
                    <option>Franchise & Partnerships</option>
                    <option>Press & Media</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full p-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>

              <button
                type="submit"
                className="btn-sheen w-full h-13 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12 bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden">
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7E5DF]">
            <h3 className="font-display text-lg font-bold uppercase text-[#080808]">
              Find Us On The Map
            </h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=SoHo+New+York+NY"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:text-[#B37E00]"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-full h-[360px] bg-[#E7E5DF]">
            <iframe
              title="Burger Bros Flagship Kitchen Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.006%2C40.718%2C-73.992%2C40.728&layer=mapnik&marker=40.7233%2C-73.999"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
