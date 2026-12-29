import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard, SmartImage, StarRating } from '../components/BrandUI';

export const ProductDetailsPage: React.FC = () => {
  const {
    route,
    products,
    navigate,
    addToCart,
    wishlist,
    toggleWishlist,
    settings,
    formatPrice,
  } = useApp();

  const product = useMemo(
    () =>
      route.param
        ? products.find((p) => p.slug === route.param || p.id === route.param)
        : products[0],
    [products, route.param],
  );

  const galleryImages = useMemo(() => {
    if (product?.gallery?.length) return product.gallery;
    return product ? [product.image] : [];
  }, [product]);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    setActiveImg(0);
    setSelectedSizeIdx(product?.sizes ? Math.min(0, product.sizes.length - 1) : 0);
    setSelectedAddons([]);
    setQuantity(1);
    setNote('');
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold uppercase mb-3">Product Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const isSaved = wishlist.includes(product.id);
  const sizeObj = product.sizes?.[selectedSizeIdx];
  const addonsCost = (product.addons || [])
    .filter((a) => selectedAddons.includes(a.label))
    .reduce((sum, a) => sum + a.price, 0);
  const unitPrice = Number(
    Math.max(0, product.price + (sizeObj?.priceDelta || 0) + addonsCost).toFixed(2),
  );
  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isBestseller))
    .slice(0, 3);

  const toggleAddon = (label: string) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  return (
    <div className="bg-[#F8F7F4] py-10 sm:py-14 pb-28 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#080808] hover:text-[#B37E00] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </button>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#5C5A55]">
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#080808] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate('/shop', { searchCategory: product.category })}
              className="hover:text-[#080808] cursor-pointer"
            >
              {product.category}
            </button>
            <span>/</span>
            <span className="text-[#080808] font-semibold">{product.name}</span>
          </div>
        </div>

        {/* Main PDP Grid */}
        <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-10 grid lg:grid-cols-12 gap-10 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F8F7F4]">
              <div key={`${activeImg}-${galleryImages[activeImg] || product.image}`} className="w-full h-full animate-soft-swap">
                <SmartImage
                  src={galleryImages[activeImg] || product.image}
                  alt={product.name}
                  eager
                  imagePosition={activeImg === 0 ? product.imagePosition : undefined}
                />
              </div>
            </div>
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      activeImg === i ? 'border-[#FFBD24]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SmartImage src={img} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#5C5A55] mb-2">
                {product.category} · {product.flavour}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808] leading-tight">
                {product.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <StarRating rating={product.rating} count={product.reviewCount} size="md" />
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C5A55]">
                  <Clock className="w-3.5 h-3.5" />
                  {product.prepTime}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C5A55] tabular-nums">
                  <Flame className="w-3.5 h-3.5" />
                  {product.calories} kcal
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="font-display text-4xl font-bold text-[#080808]">
                {formatPrice(unitPrice)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-base text-[#5C5A55] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed">
              {product.description}
            </p>

            {/* Size Options */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="pt-4 border-t border-[#E7E5DF]">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808] mb-3">
                  Choose Size / Style
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {product.sizes.map((size, idx) => {
                    const active = idx === selectedSizeIdx;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSizeIdx(idx)}
                        className={`px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#080808] text-white border-[#080808]'
                            : 'bg-[#F8F7F4] text-[#080808] border-[#E7E5DF] hover:border-[#080808]'
                        }`}
                      >
                        <p className="text-xs font-bold">{size.label}</p>
                        <p
                          className={`text-[11px] tabular-nums mt-0.5 ${
                            active ? 'text-[#FFBD24]' : 'text-[#5C5A55]'
                          }`}
                        >
                          {size.priceDelta === 0
                            ? 'Included'
                            : size.priceDelta > 0
                              ? `+${formatPrice(size.priceDelta)}`
                              : `-${formatPrice(Math.abs(size.priceDelta))}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {product.addons && product.addons.length > 0 && (
              <div className="pt-4 border-t border-[#E7E5DF]">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808] mb-3">
                  Customize Extras
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.addons.map((addon) => {
                    const checked = selectedAddons.includes(addon.label);
                    return (
                      <button
                        key={addon.label}
                        type="button"
                        onClick={() => toggleAddon(addon.label)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#FFBD24]/20 border-[#FFBD24] text-[#080808]'
                            : 'bg-white border-[#E7E5DF] text-[#080808] hover:border-[#080808]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              checked
                                ? 'bg-[#080808] border-[#080808] text-[#FFBD24]'
                                : 'border-[#C9C5BC]'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          {addon.label}
                        </span>
                        <span className="tabular-nums text-[#5C5A55] whitespace-nowrap">
                          +{formatPrice(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Note */}
            <div>
              <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#080808] mb-1.5">
                Kitchen Note (Optional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., No pickles, extra crispy edges, sauce on side..."
                className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
              />
            </div>

            {/* Qty + Add to Cart */}
            <div className="pt-2 flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div className="inline-flex items-center border-2 border-[#080808] rounded-lg h-13">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center hover:bg-[#F8F7F4] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-extrabold text-sm tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center hover:bg-[#F8F7F4] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product, {
                    quantity,
                    selectedSize: sizeObj?.label,
                    selectedAddons,
                    unitPrice,
                    specialNote: note.trim() || undefined,
                    openDrawer: true,
                  })
                }
                className="btn-sheen flex-1 h-13 px-6 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-97 cursor-pointer disabled:opacity-45 tabular-nums whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock
                  ? `Add to Cart · ${formatPrice(totalPrice)}`
                  : 'Currently Sold Out'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-13 h-13 rounded-lg border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#080808] border-[#080808] text-[#FFBD24]'
                    : 'border-[#E7E5DF] hover:border-[#080808] text-[#080808]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#FFBD24]' : ''}`} />
              </button>
            </div>

            {/* Service Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E7E5DF] text-xs text-[#5C5A55]">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#080808] shrink-0" />
                <span>Seared fresh to order</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#080808] shrink-0" />
                <span>Free delivery over {formatPrice(settings.freeDeliveryThreshold, { showZeroDecimals: false })}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#080808] shrink-0" />
                <span>Crisp-locked vented boxes</span>
              </div>
            </div>

            {/* Ingredients */}
            <div className="pt-5 border-t border-[#E7E5DF]">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#080808] mb-3">
                Ingredients
              </h2>
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-[#5C5A55]">
                {product.ingredients.map((ing, i) => (
                  <span key={ing} className="inline-flex items-center gap-2">
                    <span className="font-medium text-[#080808]">{ing}</span>
                    {i < product.ingredients.length - 1 && (
                      <span aria-hidden="true" className="text-[#C9C5BC]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold uppercase text-[#080808] mb-8">
              Pair It With
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Quick-Buy Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5DF] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(8,8,8,0.08)]">
        <div className="tabular-nums leading-tight">
          <p className="text-[11px] font-semibold text-[#5C5A55] uppercase tracking-wider">
            {quantity} × Item
          </p>
          <p className="font-display text-2xl font-bold text-[#080808]">
            {formatPrice(totalPrice)}
          </p>
        </div>
        <button
          type="button"
          disabled={!product.inStock}
          onClick={() =>
            addToCart(product, {
              quantity,
              selectedSize: sizeObj?.label,
              selectedAddons,
              unitPrice,
              specialNote: note.trim() || undefined,
              openDrawer: true,
            })
          }
          className="flex-1 h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45"
        >
          <ShoppingBag className="w-4 h-4" />
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  );
};
