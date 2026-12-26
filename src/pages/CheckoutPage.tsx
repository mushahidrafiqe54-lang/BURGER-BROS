import React, { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PaymentMethod } from '../types';
import { PageBanner, SmartImage } from '../components/BrandUI';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    appliedCoupon,
    currentUser,
    placeOrder,
    navigate,
    settings,
  } = useApp();

  const defaultAddr =
    currentUser?.addresses.find((a) => a.isDefault) || currentUser?.addresses[0];

  const [form, setForm] = useState({
    customerName: currentUser?.name || '',
    customerEmail: currentUser?.email || '',
    customerPhone: defaultAddr?.phone || currentUser?.phone || '',
    deliveryAddress: defaultAddr?.street || '',
    city: defaultAddr?.city || 'New York',
    postalCode: defaultAddr?.postalCode || '',
    instructions: defaultAddr?.instructions || '',
    paymentMethod: 'Cash on Delivery' as PaymentMethod,
  });
  const [error, setError] = useState('');

  const applySavedAddress = (addrId: string) => {
    const found = currentUser?.addresses.find((a) => a.id === addrId);
    if (!found) return;
    setForm((prev) => ({
      ...prev,
      customerName: found.recipient,
      customerPhone: found.phone,
      deliveryAddress: found.street,
      city: found.city,
      postalCode: found.postalCode,
      instructions: found.instructions || prev.instructions,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = {
      ...form,
      customerName: form.customerName.trim(),
      customerEmail: form.customerEmail.trim(),
      customerPhone: form.customerPhone.trim(),
      deliveryAddress: form.deliveryAddress.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      instructions: form.instructions.trim(),
    };
    if (
      !cleaned.customerName ||
      !cleaned.customerEmail ||
      !cleaned.customerEmail.includes('@') ||
      !cleaned.customerPhone ||
      !cleaned.deliveryAddress ||
      !cleaned.city ||
      !cleaned.postalCode
    ) {
      setError('Please complete all required delivery details with a valid email address.');
      return;
    }
    setError('');
    const order = placeOrder(cleaned);
    navigate(`/order-confirmed/${order.orderNumber}`);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#F8F7F4] py-24">
        <div className="max-w-xl mx-auto px-4 text-center bg-white rounded-2xl border border-[#E7E5DF] p-12">
          <ShoppingBag className="w-10 h-10 text-[#080808] mx-auto mb-4" />
          <h1 className="font-display text-3xl font-bold uppercase mb-2">Nothing To Checkout</h1>
          <p className="text-sm text-[#5C5A55] mb-6">
            Your bag is currently empty. Add your favorites before placing an order.
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-7 h-12 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="CHECKOUT"
        subtitle="Fast, simple ordering with Cash on Delivery or Card on Delivery. Freshly smashed the moment you confirm."
        breadcrumb={[
          { label: 'Home', path: '/' },
          { label: 'Cart', path: '/cart' },
          { label: 'Checkout' },
        ]}
        image={IMAGES.heroBurger}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Customer Details */}
          <div className="lg:col-span-7 space-y-6">
            {currentUser && currentUser.addresses.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6">
                <h2 className="font-display text-lg font-bold uppercase mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#080808]" />
                  Saved Addresses
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentUser.addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => applySavedAddress(addr.id)}
                      className="text-left p-3.5 rounded-lg border border-[#E7E5DF] hover:border-[#080808] bg-[#F8F7F4] transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-extrabold uppercase text-[#080808]">
                        {addr.label} {addr.isDefault ? '· Default' : ''}
                      </p>
                      <p className="text-xs text-[#5C5A55] mt-0.5 truncate">{addr.street}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold uppercase text-[#080808]">
                Delivery Details
              </h2>

              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.customerEmail}
                  onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Full Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  value={form.deliveryAddress}
                  onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                  placeholder="Street address, apartment or floor"
                  className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="10012"
                    className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.instructions}
                  onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                  placeholder="Gate code, ring doorbell twice, extra napkins..."
                  className="w-full p-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold uppercase text-[#080808]">
                Payment Method
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    value: 'Cash on Delivery' as PaymentMethod,
                    icon: Banknote,
                    title: 'Cash on Delivery',
                    desc: 'Pay cash directly when your hot order arrives.',
                  },
                  {
                    value: 'Card on Delivery' as PaymentMethod,
                    icon: CreditCard,
                    title: 'Card on Delivery',
                    desc: 'Tap or swipe debit/credit with our courier.',
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = form.paymentMethod === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm({ ...form, paymentMethod: opt.value })}
                      className={`p-4 rounded-xl border-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-[#F8F7F4] text-[#080808] border-[#E7E5DF] hover:border-[#080808]'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-2 ${active ? 'text-[#FFBD24]' : 'text-[#080808]'}`} />
                      <p className="font-display text-base font-bold uppercase">{opt.title}</p>
                      <p className={`text-xs mt-1 ${active ? 'text-white/70' : 'text-[#5C5A55]'}`}>
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-7 space-y-5 sticky top-28">
            <h2 className="font-display text-2xl font-bold uppercase text-[#080808]">
              Order Summary
            </h2>

            <div className="divide-y divide-[#F0EEE9] max-h-80 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.key} className="py-3 flex items-center gap-3">
                  <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#F8F7F4] shrink-0">
                    <SmartImage src={item.image} alt={item.name} imagePosition={item.imagePosition} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#080808] truncate">
                      {item.quantity}x {item.name}
                    </p>
                    {item.selectedSize && (
                      <p className="text-xs text-[#5C5A55] truncate">{item.selectedSize}</p>
                    )}
                  </div>
                  <span className="text-sm font-extrabold tabular-nums">
                    {settings.currency}
                    {(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#E7E5DF] text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#5C5A55]">Subtotal</span>
                <span className="font-bold">
                  {settings.currency}
                  {cartSubtotal.toFixed(2)}
                </span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo ({appliedCoupon?.code})</span>
                  <span className="font-bold">
                    -{settings.currency}
                    {cartDiscount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#5C5A55]">Delivery Fee</span>
                <span className="font-bold">
                  {cartDeliveryFee === 0
                    ? 'FREE'
                    : `${settings.currency}${cartDeliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-3 border-t border-[#E7E5DF] flex justify-between items-baseline">
                <span className="font-display text-xl font-bold uppercase">Total Payable</span>
                <span className="font-display text-3xl font-bold text-[#080808]">
                  {settings.currency}
                  {cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-14 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Place Order · {settings.currency}
              {cartTotal.toFixed(2)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};

export const OrderConfirmedPage: React.FC = () => {
  const { route, orders, navigate, settings } = useApp();
  const order = route.param
    ? orders.find((o) => o.orderNumber === route.param)
    : orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold uppercase mb-4">Order Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
        >
          Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F7F4] py-16 sm:py-20">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden">
          <div className="bg-[#080808] text-white p-8 sm:p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFBD24] text-[#080808] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFBD24] mb-2">
              Order Confirmed
            </p>
            <h1 className="font-display text-4xl font-bold uppercase">
              Thank You, {order.customerName.trim().split(' ')[0] || 'Friend'}!
            </h1>
            <p className="mt-2 text-sm text-white/75 tabular-nums">
              Order #{order.orderNumber} · Status: {order.status} · Est. Delivery 25–35 min
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-[#F8F7F4]">
                <p className="text-xs font-bold uppercase text-[#5C5A55] mb-1">Delivering To</p>
                <p className="font-semibold text-[#080808]">{order.deliveryAddress}</p>
                <p className="text-[#5C5A55]">
                  {order.city}, {order.postalCode}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F7F4]">
                <p className="text-xs font-bold uppercase text-[#5C5A55] mb-1">Payment Method</p>
                <p className="font-semibold text-[#080808]">{order.paymentMethod}</p>
                <p className="text-[#5C5A55] tabular-nums">{order.customerPhone}</p>
              </div>
            </div>

            <div className="divide-y divide-[#E7E5DF] border-y border-[#E7E5DF]">
              {order.items.map((item, i) => (
                <div key={i} className="py-3 flex justify-between text-sm tabular-nums">
                  <span>
                    <strong className="font-bold">{item.quantity}x</strong> {item.name}
                    {item.selectedSize ? ` (${item.selectedSize})` : ''}
                  </span>
                  <span className="font-bold">
                    {settings.currency}
                    {(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-baseline tabular-nums">
              <span className="font-display text-xl font-bold uppercase">Total Paid/Due</span>
              <span className="font-display text-3xl font-bold text-[#080808]">
                {settings.currency}
                {order.total.toFixed(2)}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/account')}
                className="h-12 rounded-lg bg-[#080808] hover:bg-[#1E1E1E] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Track My Order
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Order Again
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
