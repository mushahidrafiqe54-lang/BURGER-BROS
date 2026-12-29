import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner, SmartImage } from '../components/BrandUI';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    updateCartQty,
    removeFromCart,
    clearCart,
    navigate,
    settings,
    coupons,
    formatPrice,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; message: string } | null>(null);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="SHOPPING CART"
        subtitle="Review your burger feast, apply a promo code, and head to checkout when you’re ready."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Cart' }]}
        image={IMAGES.loadedFriesCombo}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E5DF] p-14 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#FFBD24]/25 text-[#080808] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#080808] mb-2">
              Your Cart Is Empty
            </h2>
            <p className="text-sm text-[#5C5A55] mb-7">
              Add freshly smashed burgers, loaded cheddar fries, crispy wraps, or thick shakes to get your feast rolling.
            </p>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="px-8 h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden">
                <div className="px-6 py-4 bg-[#080808] text-white flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold uppercase tracking-wider">
                    Order Items ({cart.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-white/65 hover:text-[#FFBD24] cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>

                <div className="divide-y divide-[#E7E5DF]">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center"
                    >
                      <div className="w-24 h-20 rounded-xl overflow-hidden bg-[#F8F7F4] shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          imagePosition={item.imagePosition}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-xl font-bold uppercase text-[#080808]">
                          {item.name}
                        </h3>
                        {(item.selectedSize || item.selectedAddons.length > 0) && (
                          <p className="text-xs text-[#5C5A55] mt-0.5">
                            {[item.selectedSize, ...item.selectedAddons].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        {item.specialNote && (
                          <p className="text-xs text-[#5C5A55] italic mt-1">
                            Note: {item.specialNote}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-[#5C5A55] mt-1 tabular-nums">
                          {formatPrice(item.unitPrice)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center border border-[#E7E5DF] rounded-lg bg-[#F8F7F4]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#E7E5DF] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#E7E5DF] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-xl font-bold text-[#080808] min-w-[5.5rem] text-right tabular-nums whitespace-nowrap">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-2 text-[#5C5A55] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:text-[#B37E00] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </button>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-7 space-y-6 sticky top-28">
              <h2 className="font-display text-2xl font-bold uppercase text-[#080808]">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div className="space-y-2.5">
                <form onSubmit={handleCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-[#5C5A55] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Promo code (BROS10)"
                      className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-xs font-semibold uppercase focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 h-10 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FFBD24]/20 border border-[#FFBD24] text-xs font-bold text-[#080808]">
                    <span>{appliedCoupon.code} applied</span>
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponMsg(null);
                      }}
                      aria-label="Remove coupon"
                      className="hover:text-red-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {couponMsg && !appliedCoupon && (
                  <p className={`text-xs font-medium ${couponMsg.ok ? 'text-green-700' : 'text-red-600'}`}>
                    {couponMsg.message}
                  </p>
                )}

                <p className="text-[11px] text-[#5C5A55]">
                  Active codes:{' '}
                  {coupons
                    .filter((c) => c.active)
                    .map((c) => c.code)
                    .join(' · ')}
                </p>
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-[#E7E5DF] text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#5C5A55]">Subtotal</span>
                  <span className="font-bold text-[#080808]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span className="font-bold">
                      -{formatPrice(cartDiscount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5C5A55]">Delivery Charge</span>
                  <span className="font-bold text-[#080808]">
                    {cartDeliveryFee === 0
                      ? 'FREE'
                      : formatPrice(cartDeliveryFee)}
                  </span>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className={cartDeliveryFee === 0 ? 'text-emerald-700 font-semibold' : 'text-[#5C5A55]'}>
                      {cartDeliveryFee === 0
                        ? 'Free delivery unlocked'
                        : `Add ${formatPrice(Math.max(0, settings.freeDeliveryThreshold - (cartSubtotal - cartDiscount)))} more for free delivery`}
                    </span>
                    <span className="tabular-nums text-[#5C5A55]">
                      {Math.min(
                        100,
                        Math.round(((cartSubtotal - cartDiscount) / Math.max(1, settings.freeDeliveryThreshold)) * 100),
                      )}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#EAE7E0] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FFBD24] transition-all duration-500 ease-out"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, ((cartSubtotal - cartDiscount) / Math.max(1, settings.freeDeliveryThreshold)) * 100),
                        )}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="pt-3 border-t border-[#E7E5DF] flex justify-between items-baseline">
                  <span className="font-display text-lg font-bold uppercase text-[#080808]">
                    Total Amount
                  </span>
                  <span className="font-display text-3xl font-bold text-[#080808]">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full h-13 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
