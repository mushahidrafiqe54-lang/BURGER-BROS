import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { FlavourProfile } from '../types';
import { CategoryIcon, PageBanner, ProductCard } from '../components/BrandUI';
import { Reveal } from '../components/MotionUI';

const FLAVOURS: FlavourProfile[] = [
  'Classic',
  'Smoky BBQ',
  'Spicy',
  'Cheesy',
  'Crispy',
  'Sweet',
];

const ITEMS_PER_PAGE = 9;

export const ShopPage: React.FC = () => {
  const {
    products,
    categories,
    shopPresetCategory,
    setShopPresetCategory,
    globalSearchQuery,
    setGlobalSearchQuery,
    formatPrice,
  } = useApp();

  const catalogMaxPrice = useMemo(
    () => Math.max(75, Math.ceil(Math.max(0, ...products.map((p) => p.price)) / 5) * 5),
    [products],
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(shopPresetCategory || 'All');
  const [selectedFlavour, setSelectedFlavour] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(catalogMaxPrice);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [localSearch, setLocalSearch] = useState<string>(globalSearchQuery || '');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(shopPresetCategory || 'All');
    setCurrentPage(1);
  }, [shopPresetCategory]);

  useEffect(() => {
    setLocalSearch(globalSearchQuery || '');
    setCurrentPage(1);
  }, [globalSearchQuery]);

  const filtered = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedFlavour !== 'All' && p.flavour !== selectedFlavour) return false;
      if (p.price > maxPrice) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.flavour.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return [...list].sort(
          (a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.rating - a.rating,
        );
    }
  }, [products, selectedCategory, selectedFlavour, maxPrice, localSearch, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const resetFilters = () => {
    setSelectedCategory('All');
    setShopPresetCategory('All');
    setSelectedFlavour('All');
    setMaxPrice(catalogMaxPrice);
    setLocalSearch('');
    setGlobalSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  const SidebarContent = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[#080808]">
          Filters
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C5A55] hover:text-[#080808] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Category Filters */}
      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808] mb-3">
          Categories
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setShopPresetCategory('All');
              setCurrentPage(1);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#080808] text-[#FFBD24] font-bold'
                : 'text-[#080808] hover:bg-[#F0EEE9]'
            }`}
          >
            <span>All Items</span>
            <span className="text-xs opacity-75 tabular-nums">{products.length}</span>
          </button>
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.name).length;
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setShopPresetCategory(cat.name);
                  setCurrentPage(1);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#080808] text-[#FFBD24] font-bold'
                    : 'text-[#080808] hover:bg-[#F0EEE9]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs opacity-75 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div className="pt-5 border-t border-[#E7E5DF]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808]">
            Max Price
          </h3>
          <span className="text-sm font-extrabold text-[#080808] tabular-nums">
            {formatPrice(maxPrice, { showZeroDecimals: false })}
          </span>
        </div>
        <input
          type="range"
          min={5}
          max={catalogMaxPrice}
          step={1}
          value={Math.min(maxPrice, catalogMaxPrice)}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="w-full accent-[#080808] cursor-pointer"
        />
        <div className="flex justify-between text-xs text-[#5C5A55] mt-1 tabular-nums">
          <span>{formatPrice(5, { showZeroDecimals: false })}</span>
          <span>{formatPrice(Math.round(catalogMaxPrice / 2), { showZeroDecimals: false })}</span>
          <span>{formatPrice(catalogMaxPrice, { showZeroDecimals: false })}+</span>
        </div>
      </div>

      {/* Flavour / Style Filters */}
      <div className="pt-5 border-t border-[#E7E5DF]">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808] mb-3">
          Flavour Profile
        </h3>
        <div className="flex flex-wrap gap-2">
          {['All', ...FLAVOURS].map((flv) => (
            <button
              key={flv}
              type="button"
              onClick={() => {
                setSelectedFlavour(flv);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedFlavour === flv
                  ? 'bg-[#FFBD24] text-[#080808]'
                  : 'bg-[#F8F7F4] text-[#080808] hover:bg-[#E7E5DF]'
              }`}
            >
              {flv}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="ORDER ONLINE"
        subtitle="Double-smashed dry-aged beef burgers, loaded fries, crispy wraps, thick shakes, and warm desserts. Filter by craving and build your feast."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Shop' }]}
        image={IMAGES.heroBurger}
      />

      {/* Quick Category Icon Strip */}
      <section className="bg-white border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 overflow-x-auto">
          <div className="flex items-center gap-3 min-w-max">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setShopPresetCategory('All');
                setCurrentPage(1);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#FFBD24] text-[#080808]'
                  : 'bg-[#F8F7F4] text-[#080808] hover:bg-[#E7E5DF]'
              }`}
            >
              All Menu
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setShopPresetCategory(cat.name);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat.name
                    ? 'bg-[#080808] text-[#FFBD24]'
                    : 'bg-[#F8F7F4] text-[#080808] hover:bg-[#E7E5DF]'
                }`}
              >
                <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-xl border border-[#E7E5DF] p-6 sticky top-28">
            {SidebarContent}
          </aside>

          {/* Products Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="bg-white rounded-xl border border-[#E7E5DF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search products..."
                  className="w-full h-10 pl-10 pr-8 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
                {localSearch && (
                  <button
                    type="button"
                    onClick={() => {
                      setLocalSearch('');
                      setGlobalSearchQuery('');
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5A55] hover:text-[#080808] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 h-10 rounded-lg border border-[#E7E5DF] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>
                <span className="text-xs text-[#5C5A55] font-medium tabular-nums hidden sm:inline">
                  {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="h-10 px-3 rounded-lg border border-[#E7E5DF] bg-[#F8F7F4] text-sm font-semibold text-[#080808] focus:outline-none focus:border-[#080808] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Active Filters Summary */}
            {(selectedCategory !== 'All' ||
              selectedFlavour !== 'All' ||
              maxPrice < catalogMaxPrice ||
              localSearch.trim() !== '') && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#5C5A55] mr-1">Active:</span>
                {selectedCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setShopPresetCategory('All');
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080808] text-white font-semibold cursor-pointer hover:bg-[#1F1F1F]"
                  >
                    {selectedCategory}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {selectedFlavour !== 'All' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFlavour('All');
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFBD24] text-[#080808] font-semibold cursor-pointer"
                  >
                    {selectedFlavour}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {maxPrice < catalogMaxPrice && (
                  <button
                    type="button"
                    onClick={() => {
                      setMaxPrice(catalogMaxPrice);
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EAE7E0] text-[#080808] font-semibold tabular-nums cursor-pointer"
                  >
                    Under {formatPrice(maxPrice, { showZeroDecimals: false })}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {localSearch.trim() !== '' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLocalSearch('');
                      setGlobalSearchQuery('');
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EAE7E0] text-[#080808] font-semibold cursor-pointer"
                  >
                    “{localSearch.trim()}”
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 font-bold text-[#5C5A55] hover:text-[#080808] underline underline-offset-2 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            {paginated.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E7E5DF] p-14 text-center">
                <h3 className="font-display text-2xl font-bold uppercase text-[#080808] mb-2">
                  No Matching Menu Items
                </h3>
                <p className="text-sm text-[#5C5A55] mb-6">
                  Try widening your price range or clearing a flavour filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.map((product, idx) => (
                  <Reveal key={product.id} delay={(idx % 3) * 70} className="h-full">
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pt-4 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 260, behavior: 'smooth' });
                  }}
                  aria-label="Previous page"
                  className="w-10 h-10 rounded-lg border border-[#E7E5DF] bg-white flex items-center justify-center disabled:opacity-40 hover:bg-[#080808] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 260, behavior: 'smooth' });
                    }}
                    className={`w-10 h-10 rounded-lg text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                      page === safePage
                        ? 'bg-[#FFBD24] text-[#080808]'
                        : 'bg-white border border-[#E7E5DF] text-[#080808] hover:bg-[#080808] hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 260, behavior: 'smooth' });
                  }}
                  aria-label="Next page"
                  className="w-10 h-10 rounded-lg border border-[#E7E5DF] bg-white flex items-center justify-center disabled:opacity-40 hover:bg-[#080808] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filters Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-[#080808]/60"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 rounded-lg hover:bg-[#F8F7F4]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {SidebarContent}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-8 w-full h-11 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
