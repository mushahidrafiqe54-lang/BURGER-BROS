import React, { useEffect, useState } from 'react';
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { OrderStatus } from '../types';
import { PageBanner, ProductCard } from '../components/BrandUI';

type Tab = 'orders' | 'addresses' | 'wishlist' | 'profile';

const TRACK_STEPS: OrderStatus[] = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];

export const AccountPage: React.FC = () => {
  const {
    currentUser,
    logout,
    navigate,
    orders,
    wishlist,
    products,
    settings,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
  } = useApp();

  const [tab, setTab] = useState<Tab>('orders');
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
  });
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    recipient: currentUser?.name || '',
    phone: currentUser?.phone || '',
    street: '',
    city: 'New York',
    postalCode: '',
    instructions: '',
  });
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name,
        phone: currentUser.phone,
        email: currentUser.email,
      });
      setAddrForm((prev) => ({
        ...prev,
        recipient: currentUser.name,
        phone: currentUser.phone,
      }));
    }
    setProfileMsg(null);
  }, [currentUser?.id, currentUser?.name, currentUser?.email, currentUser?.phone]);

  if (!currentUser) {
    return (
      <div className="bg-[#F8F7F4] py-24">
        <div className="max-w-lg mx-auto px-4 bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center">
          <UserIcon className="w-10 h-10 mx-auto mb-4 text-[#080808]" />
          <h1 className="font-display text-3xl font-bold uppercase mb-2">Sign In Required</h1>
          <p className="text-sm text-[#5C5A55] mb-6">
            Sign in to view your order history, track active deliveries, and manage saved addresses.
          </p>
          <button
            type="button"
            onClick={() => navigate('/auth')}
            className="px-8 h-12 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
          >
            Go To Sign In
          </button>
        </div>
      </div>
    );
  }

  const myOrders = orders.filter(
    (o) =>
      o.userId === currentUser.id ||
      o.customerEmail.toLowerCase() === currentUser.email.toLowerCase(),
  );
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSaveAddr = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ ...addrForm, isDefault: currentUser.addresses.length === 0 });
    setAddrForm({
      label: 'Home',
      recipient: currentUser.name,
      phone: currentUser.phone,
      street: '',
      city: 'New York',
      postalCode: '',
      instructions: '',
    });
    setShowAddrForm(false);
  };

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title={`HEY, ${currentUser.name.split(' ')[0].toUpperCase()}`}
        subtitle={`${currentUser.email} · Member since ${currentUser.joinedAt}`}
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'My Account' }]}
        image={IMAGES.outletInterior}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-[#E7E5DF] p-4 space-y-1.5">
            {[
              { id: 'orders' as Tab, label: 'My Orders', icon: Package, count: myOrders.length },
              { id: 'addresses' as Tab, label: 'Saved Addresses', icon: MapPin, count: currentUser.addresses.length },
              { id: 'wishlist' as Tab, label: 'Saved Wishlist', icon: Heart, count: savedProducts.length },
              { id: 'profile' as Tab, label: 'Account Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#080808] text-[#FFBD24]'
                      : 'text-[#080808] hover:bg-[#F8F7F4]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="text-xs opacity-75 tabular-nums">{item.count}</span>
                  )}
                </button>
              );
            })}

            {currentUser.role === 'admin' && (
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="w-full flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-sm font-extrabold cursor-pointer mt-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Dashboard
              </button>
            )}

            <div className="pt-2 border-t border-[#E7E5DF]">
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center gap-2.5 px-4 py-3 rounded-lg text-sm font-bold text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-9">
            {tab === 'orders' && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl font-bold uppercase text-[#080808]">
                  Order History & Tracking
                </h2>
                {myOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center">
                    <p className="text-sm text-[#5C5A55] mb-5">No orders placed yet.</p>
                    <button
                      type="button"
                      onClick={() => navigate('/shop')}
                      className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Place Your First Order
                    </button>
                  </div>
                ) : (
                  myOrders.map((order) => {
                    const currentStepIdx = TRACK_STEPS.indexOf(order.status);
                    return (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl border border-[#E7E5DF] p-6 space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F0EEE9]">
                          <div>
                            <p className="font-display text-2xl font-bold uppercase text-[#080808] tabular-nums">
                              Order #{order.orderNumber}
                            </p>
                            <p className="text-xs text-[#5C5A55]">
                              {new Date(order.createdAt).toLocaleString()} · {order.paymentMethod}
                            </p>
                          </div>
                          <div className="text-right tabular-nums">
                            <p className="font-display text-2xl font-bold text-[#080808]">
                              {settings.currency}
                              {order.total.toFixed(2)}
                            </p>
                            <p className="text-xs font-extrabold uppercase text-[#B37E00]">
                              {order.status}
                            </p>
                          </div>
                        </div>

                        {/* Tracking Progress Bar */}
                        {order.status !== 'Cancelled' && (
                          <div className="grid grid-cols-4 gap-2 pt-1">
                            {TRACK_STEPS.map((step, idx) => {
                              const done = idx <= currentStepIdx;
                              return (
                                <div key={step} className="space-y-1.5">
                                  <div
                                    className={`h-2 rounded-full ${
                                      done ? 'bg-[#FFBD24]' : 'bg-[#E7E5DF]'
                                    }`}
                                  />
                                  <p
                                    className={`text-[11px] font-bold ${
                                      done ? 'text-[#080808]' : 'text-[#5C5A55]'
                                    }`}
                                  >
                                    {step}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="space-y-1.5 text-sm">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between tabular-nums">
                              <span className="text-[#5C5A55]">
                                <strong className="text-[#080808]">{item.quantity}x</strong> {item.name}
                                {item.selectedSize ? ` (${item.selectedSize})` : ''}
                              </span>
                              <span className="font-semibold">
                                {settings.currency}
                                {(item.unitPrice * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {tab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-3xl font-bold uppercase text-[#080808]">
                    Saved Addresses
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Address
                  </button>
                </div>

                {showAddrForm && (
                  <form
                    onSubmit={handleSaveAddr}
                    className="bg-white rounded-2xl border border-[#E7E5DF] p-6 space-y-4"
                  >
                    <div className="grid sm:grid-cols-3 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Label (Home, Office)"
                        value={addrForm.label}
                        onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                        className="h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Recipient Name"
                        value={addrForm.recipient}
                        onChange={(e) => setAddrForm({ ...addrForm, recipient: e.target.value })}
                        className="h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone"
                        value={addrForm.phone}
                        onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                        className="h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Full street address"
                      value={addrForm.street}
                      onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                      className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="City"
                        value={addrForm.city}
                        onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                        className="h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Postal Code"
                        value={addrForm.postalCode}
                        onChange={(e) => setAddrForm({ ...addrForm, postalCode: e.target.value })}
                        className="h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="px-6 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                      >
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddrForm(false)}
                        className="px-6 h-10 rounded-lg border border-[#E7E5DF] text-xs font-bold uppercase cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {currentUser.addresses.length === 0 && !showAddrForm ? (
                  <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center">
                    <p className="text-sm text-[#5C5A55] mb-4">
                      No saved delivery addresses yet. Add one for faster checkout.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAddrForm(true)}
                      className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Add Your First Address
                    </button>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-5">
                  {currentUser.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="bg-white rounded-xl border border-[#E7E5DF] p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-bold uppercase text-[#080808]">
                          {addr.label}
                          {addr.isDefault && (
                            <span className="ml-2 text-xs text-[#B37E00]">· Default</span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteAddress(addr.id)}
                          aria-label="Delete address"
                          className="text-[#5C5A55] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#080808]">{addr.recipient}</p>
                      <p className="text-sm text-[#5C5A55]">{addr.street}</p>
                      <p className="text-xs text-[#5C5A55]">
                        {addr.city}, {addr.postalCode} · {addr.phone}
                      </p>
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="pt-2 text-xs font-bold text-[#080808] hover:text-[#B37E00] cursor-pointer"
                        >
                          Set as default
                        </button>
                      )}
                    </div>
                  ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'wishlist' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-bold uppercase text-[#080808]">
                  Saved Favorites
                </h2>
                {savedProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center">
                    <p className="text-sm text-[#5C5A55] mb-5">
                      Tap the heart on any burger or dessert to save it here.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/shop')}
                      className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Explore Menu
                    </button>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {savedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} compact />
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'profile' && (
              <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 space-y-5 max-w-2xl">
                <h2 className="font-display text-3xl font-bold uppercase text-[#080808]">
                  Account Settings
                </h2>
                {profileMsg && (
                  <div
                    className={`p-3.5 rounded-lg text-xs font-semibold border ${
                      profileMsg.ok
                        ? 'bg-[#FFBD24]/20 border-[#FFBD24] text-[#080808]'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}
                  >
                    {profileMsg.text}
                  </div>
                )}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const res = updateProfile(profileForm);
                    setProfileMsg({ ok: res.ok, text: res.message });
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-7 h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
