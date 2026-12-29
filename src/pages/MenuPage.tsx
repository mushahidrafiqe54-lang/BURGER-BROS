import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { CategoryIcon, PageBanner, ProductCard } from '../components/BrandUI';
import { ExplodedBurgerHero } from '../components/ExplodedBurgerHero';
import { Reveal } from '../components/MotionUI';

export const MenuPage: React.FC = () => {
  const { categories, products } = useApp();
  const [activeTab, setActiveTab] = useState<string>('All');

  const visibleCategories =
    activeTab === 'All'
      ? categories
      : categories.filter((c) => c.name === activeTab);

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="COMPLETE MENU"
        subtitle="Explore every double-smashed burger, loaded fries box, char-grilled wrap, crispy side, thick shake, feast combo, and warm dessert."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Menu' }]}
        image={IMAGES.heroBurger}
        rightElement={<ExplodedBurgerHero compact />}
      />

      {/* Sticky Category Navigation */}
      <div className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <button
              type="button"
              onClick={() => setActiveTab('All')}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'All'
                  ? 'bg-[#080808] text-[#FFBD24]'
                  : 'bg-[#F8F7F4] text-[#080808] hover:bg-[#E7E5DF]'
              }`}
            >
              Full Menu
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.name)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === cat.name
                    ? 'bg-[#FFBD24] text-[#080808]'
                    : 'bg-[#F8F7F4] text-[#080808] hover:bg-[#E7E5DF]'
                }`}
              >
                <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div
        key={activeTab}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16 animate-page-enter"
      >
        {visibleCategories.map((cat) => {
          const items = products.filter((p) => p.category === cat.name);
          if (items.length === 0) return null;

          return (
            <section key={cat.id} id={cat.slug}>
              <Reveal className="flex items-end justify-between gap-4 pb-4 mb-8 border-b-2 border-[#080808]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center shrink-0">
                    <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl font-bold uppercase text-[#080808]">
                      {cat.name}
                    </h2>
                    <p className="text-sm text-[#5C5A55]">{cat.description}</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C5A55] tabular-nums hidden sm:inline">
                  {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                </span>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((product, idx) => (
                  <Reveal key={product.id} delay={(idx % 3) * 65} className="h-full">
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
