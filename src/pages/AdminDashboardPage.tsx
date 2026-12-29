import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  DollarSign,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Menu,
  Package,
  PartyPopper,
  Pencil,
  Plus,
  Settings,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import {
  BlogPost,
  Category,
  CateringPackage,
  Coupon,
  FlavourProfile,
  OrderStatus,
  Outlet,
  Product,
  Review,
} from '../types';
import { BurgerBrosLogo, SmartImage } from '../components/BrandUI';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'blog'
  | 'outlets'
  | 'catering'
  | 'reviews'
  | 'coupons'
  | 'inquiries'
  | 'settings';

const NAV_TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'blog', label: 'Blog Posts', icon: BookOpen },
  { id: 'outlets', label: 'Outlets', icon: MapPin },
  { id: 'catering', label: 'Catering', icon: PartyPopper },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'coupons', label: 'Coupons', icon: Tag },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Preparing',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

const IMAGE_PRESETS = [
  { label: 'Double Bros Smash', url: IMAGES.heroBurger },
  { label: 'Nashville Crispy Chicken', url: IMAGES.crispyChicken },
  { label: 'Loaded Fries Combo', url: IMAGES.loadedFriesCombo },
  { label: 'Crispy Chicken Wrap', url: IMAGES.crispyWrap },
  { label: 'Dessert Duo Box', url: IMAGES.dessertShakeBrownie },
  { label: 'Flagship Grill Interior', url: IMAGES.outletInterior },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    currentUser,
    login,
    logout,
    navigate,
    products,
    categories,
    orders,
    users,
    blogPosts,
    outlets,
    cateringPackages,
    reviews,
    coupons,
    settings,
    cateringInquiries,
    contactInquiries,
    newsletterSubs,
    upsertProduct,
    deleteProduct,
    upsertCategory,
    deleteCategory,
    updateOrderStatus,
    deleteOrder,
    upsertBlogPost,
    deleteBlogPost,
    upsertOutlet,
    deleteOutlet,
    upsertCateringPackage,
    deleteCateringPackage,
    upsertReview,
    deleteReview,
    toggleReviewApproval,
    upsertCoupon,
    deleteCoupon,
    updateSettings,
    updateInquiryStatus,
    showToast,
    formatPrice,
    currencyCode,
    setCurrencyCode,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Admin Login Gate
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState('');

  // Inline Editors State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingOutlet, setEditingOutlet] = useState<Outlet | null>(null);
  const [editingPkg, setEditingPkg] = useState<CateringPackage | null>(null);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [blogBodyText, setBlogBodyText] = useState<string>('');
  const [settingsDraft, setSettingsDraft] = useState(settings);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <BurgerBrosLogo inverted={false} />
            <Lock className="w-5 h-5 text-[#5C5A55]" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold uppercase text-[#080808]">
              Admin Sign In
            </h1>
            <p className="text-sm text-[#5C5A55] mt-1">
              Manage products, orders, outlets, blog posts, coupons, and live site settings.
            </p>
          </div>
          {authError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {authError}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const res = login(adminEmail, adminPass);
              if (!res.ok) {
                setAuthError(res.message);
              } else if (res.user?.role !== 'admin') {
                setAuthError('This account does not have admin access.');
              } else {
                setAuthError('');
              }
            }}
            className="space-y-4"
          >
            <input
              type="email"
              required
              placeholder="Admin email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              className="w-full h-11 px-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
            />
            <button
              type="submit"
              className="w-full h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Sign In to Admin
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              const res = login('admin@burgerbros.com', 'admin123');
              if (!res.ok) setAuthError(res.message);
              else setAuthError('');
            }}
            className="w-full h-11 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Quick Demo Sign In (admin@burgerbros.com)
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#5C5A55] hover:text-[#080808] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Storefront
          </button>
        </div>
      </div>
    );
  }

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Preparing' || o.status === 'Out for Delivery',
  ).length;
  const customers = users.filter((u) => u.role === 'customer');

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    cb: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      e.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Image must be under 2MB for browser storage.', 'error');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') cb(reader.result);
    };
    reader.onerror = () => {
      showToast('Could not read that image file.', 'error');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex bg-[#F8F7F4]">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#080808] text-white flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <button type="button" onClick={() => navigate('/')} className="cursor-pointer">
            <BurgerBrosLogo inverted size="sm" />
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFBD24] text-[#080808] font-bold'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            View Live Website
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#080808]/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E7E5DF] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#F8F7F4]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-2xl font-bold uppercase text-[#080808]">
              {NAV_TABS.find((t) => t.id === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg border border-[#E7E5DF] bg-[#F8F7F4] p-0.5 text-[11px] font-extrabold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => setCurrencyCode('USD')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  currencyCode === 'USD'
                    ? 'bg-[#080808] text-[#FFBD24]'
                    : 'text-[#5C5A55] hover:text-[#080808]'
                }`}
              >
                $ USD
              </button>
              <button
                type="button"
                onClick={() => setCurrencyCode('PKR')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  currencyCode === 'PKR'
                    ? 'bg-[#080808] text-[#FFBD24]'
                    : 'text-[#5C5A55] hover:text-[#080808]'
                }`}
              >
                Rs PKR
              </button>
            </div>
            <span className="text-xs font-semibold text-[#5C5A55] hidden sm:inline">
              Signed in as <strong className="text-[#080808]">{currentUser.email}</strong>
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: 'Total Revenue',
                    value: formatPrice(totalRevenue),
                    sub: `${orders.length} total orders`,
                    icon: DollarSign,
                    dark: true,
                  },
                  {
                    label: 'Active Orders',
                    value: String(activeOrdersCount),
                    sub: 'Pending, preparing & out',
                    icon: ShoppingBag,
                  },
                  {
                    label: 'Menu Products',
                    value: String(products.length),
                    sub: `${categories.length} categories live`,
                    icon: Package,
                  },
                  {
                    label: 'Customers',
                    value: String(customers.length),
                    sub: `${newsletterSubs.length} newsletter subs`,
                    icon: Users,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className={`rounded-2xl p-6 border ${
                        stat.dark
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-white text-[#080808] border-[#E7E5DF]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            stat.dark ? 'text-white/65' : 'text-[#5C5A55]'
                          }`}
                        >
                          {stat.label}
                        </span>
                        <div className="w-9 h-9 rounded-lg bg-[#FFBD24] text-[#080808] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="font-display text-3xl font-bold tabular-nums">{stat.value}</p>
                      <p
                        className={`text-xs mt-1 ${
                          stat.dark ? 'text-white/60' : 'text-[#5C5A55]'
                        }`}
                      >
                        {stat.sub}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#E7E5DF] flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold uppercase">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setTab('orders')}
                    className="text-xs font-extrabold uppercase text-[#080808] hover:text-[#B37E00] cursor-pointer"
                  >
                    Manage All
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#F8F7F4] text-xs uppercase text-[#5C5A55]">
                      <tr>
                        <th className="px-6 py-3 font-bold">Order</th>
                        <th className="px-6 py-3 font-bold">Customer</th>
                        <th className="px-6 py-3 font-bold">Items</th>
                        <th className="px-6 py-3 font-bold">Total</th>
                        <th className="px-6 py-3 font-bold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EEE9] tabular-nums">
                      {orders.slice(0, 6).map((o) => (
                        <tr key={o.id}>
                          <td className="px-6 py-3.5 font-bold">#{o.orderNumber}</td>
                          <td className="px-6 py-3.5">{o.customerName}</td>
                          <td className="px-6 py-3.5 text-[#5C5A55]">
                            {o.items.reduce((s, i) => s + i.quantity, 0)} items
                          </td>
                          <td className="px-6 py-3.5 font-bold whitespace-nowrap">
                            {formatPrice(o.total)}
                          </td>
                          <td className="px-6 py-3.5">
                            <span className="text-xs font-extrabold uppercase text-[#080808]">
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {tab === 'products' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#5C5A55]">
                  Changes here immediately update the Home, Shop, Menu, and Product pages.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct({
                      id: `prod-${Date.now()}`,
                      slug: `item-${Date.now()}`,
                      name: '',
                      category: categories[0]?.name || 'Burgers',
                      shortDescription: '',
                      description: '',
                      price: 11.99,
                      rating: 4.9,
                      reviewCount: 1,
                      image: IMAGES.heroBurger,
                      ingredients: ['Dry-Aged Beef', 'Aged Cheddar', 'Brioche Bun'],
                      flavour: 'Classic',
                      prepTime: '8 min',
                      calories: 760,
                      isBestseller: false,
                      inStock: true,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>

              {editingProduct && (
                <div className="bg-white rounded-2xl border-2 border-[#080808] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold uppercase">
                      {products.some((p) => p.id === editingProduct.id) ? 'Edit Product' : 'New Product'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="p-1.5 hover:bg-[#F8F7F4] rounded"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const slug =
                        editingProduct.name
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/^-|-$/g, '') || editingProduct.id;
                      upsertProduct({ ...editingProduct, slug });
                      setEditingProduct(null);
                    }}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Product Name"
                      value={editingProduct.name}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, name: e.target.value })
                      }
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                    <select
                      value={editingProduct.category}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, category: e.target.value })
                      }
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      placeholder="Price (USD $)"
                      value={editingProduct.price}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setEditingProduct({
                          ...editingProduct,
                          price: Number.isFinite(val) ? Math.max(0, val) : 0,
                        });
                      }}
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                    />
                    <select
                      value={editingProduct.flavour}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          flavour: e.target.value as FlavourProfile,
                        })
                      }
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    >
                      {['Classic', 'Smoky BBQ', 'Spicy', 'Cheesy', 'Crispy', 'Sweet'].map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                    <select
                      value={editingProduct.image}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, image: e.target.value })
                      }
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    >
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img.label} value={img.url}>
                          Preset: {img.label}
                        </option>
                      ))}
                    </select>
                    <label className="h-10 px-3 rounded-lg border border-dashed border-[#080808] bg-[#F8F7F4] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e, (url) =>
                            setEditingProduct((prev) => (prev ? { ...prev, image: url } : null)),
                          )
                        }
                      />
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Short description"
                      value={editingProduct.shortDescription}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          shortDescription: e.target.value,
                        })
                      }
                      className="sm:col-span-2 lg:col-span-3 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Full description"
                      value={editingProduct.description}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          description: e.target.value,
                        })
                      }
                      className="sm:col-span-2 lg:col-span-3 p-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                    <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-6">
                      <label className="inline-flex items-center gap-2 text-xs font-bold">
                        <input
                          type="checkbox"
                          checked={editingProduct.inStock}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              inStock: e.target.checked,
                            })
                          }
                        />
                        In Stock
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-bold">
                        <input
                          type="checkbox"
                          checked={!!editingProduct.isBestseller}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              isBestseller: e.target.checked,
                            })
                          }
                        />
                        Featured Bestseller
                      </label>
                      <button
                        type="submit"
                        className="ml-auto px-6 h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer"
                      >
                        Save Product
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8F7F4] text-xs uppercase text-[#5C5A55]">
                    <tr>
                      <th className="px-5 py-3">Item</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Price</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EEE9] tabular-nums">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="px-5 py-3 flex items-center gap-3">
                          <div className="w-12 h-10 rounded overflow-hidden shrink-0 bg-[#F8F7F4]">
                            <SmartImage src={p.image} alt={p.name} imagePosition={p.imagePosition} />
                          </div>
                          <div>
                            <p className="font-bold text-[#080808]">{p.name}</p>
                            <p className="text-xs text-[#5C5A55]">{p.flavour}</p>
                          </div>
                        </td>
                        <td className="px-5 py-3">{p.category}</td>
                        <td className="px-5 py-3 font-bold whitespace-nowrap">
                          {formatPrice(p.price)}
                        </td>
                        <td className="px-5 py-3 text-xs font-bold uppercase">
                          {p.inStock ? 'In Stock' : 'Sold Out'}
                          {p.isBestseller && ' · Bestseller'}
                        </td>
                        <td className="px-5 py-3 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(p)}
                            className="p-2 rounded hover:bg-[#F8F7F4] text-[#080808] cursor-pointer"
                            aria-label="Edit product"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="p-2 rounded hover:bg-red-50 text-red-600 cursor-pointer"
                            aria-label="Delete product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {tab === 'categories' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingCategory({
                      id: `cat-${Date.now()}`,
                      name: '',
                      slug: '',
                      description: '',
                      iconName: 'Flame',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Category
                </button>
              </div>
              {editingCategory && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const slug =
                      editingCategory.name
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '') || editingCategory.id;
                    upsertCategory({ ...editingCategory, slug });
                    setEditingCategory(null);
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 grid sm:grid-cols-4 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Category name"
                    value={editingCategory.name}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, name: e.target.value })
                    }
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Short description"
                    value={editingCategory.description}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, description: e.target.value })
                    }
                    className="sm:col-span-2 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer"
                  >
                    Save
                  </button>
                </form>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase">{c.name}</h3>
                      <p className="text-xs text-[#5C5A55] mt-1">{c.description}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingCategory(c)}
                        className="p-1.5 hover:bg-[#F8F7F4] rounded cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(c.id)}
                        className="p-1.5 hover:bg-red-50 text-red-600 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === 'orders' && (
            <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F8F7F4] text-xs uppercase text-[#5C5A55]">
                  <tr>
                    <th className="px-5 py-3">Order #</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Address</th>
                    <th className="px-5 py-3">Payment</th>
                    <th className="px-5 py-3">Total</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EEE9] tabular-nums">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-5 py-3.5 font-bold">#{o.orderNumber}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold">{o.customerName}</p>
                        <p className="text-xs text-[#5C5A55]">{o.customerPhone}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#5C5A55] max-w-[200px] truncate">
                        {o.deliveryAddress}, {o.city}
                      </td>
                      <td className="px-5 py-3.5 text-xs">{o.paymentMethod}</td>
                      <td className="px-5 py-3.5 font-bold whitespace-nowrap">
                        {formatPrice(o.total)}
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            updateOrderStatus(o.id, e.target.value as OrderStatus)
                          }
                          className="h-9 px-2 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-xs font-bold cursor-pointer"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => deleteOrder(o.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* CUSTOMERS */}
          {tab === 'customers' && (
            <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F8F7F4] text-xs uppercase text-[#5C5A55]">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Phone</th>
                    <th className="px-5 py-3">Joined</th>
                    <th className="px-5 py-3">Orders</th>
                    <th className="px-5 py-3">Total Spent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EEE9] tabular-nums">
                  {customers.map((c) => {
                    const cOrders = orders.filter(
                      (o) =>
                        o.userId === c.id ||
                        o.customerEmail.toLowerCase() === c.email.toLowerCase(),
                    );
                    const spent = cOrders.reduce((s, o) => s + o.total, 0);
                    return (
                      <tr key={c.id}>
                        <td className="px-5 py-3.5 font-bold">{c.name}</td>
                        <td className="px-5 py-3.5 text-[#5C5A55]">{c.email}</td>
                        <td className="px-5 py-3.5 text-[#5C5A55]">{c.phone}</td>
                        <td className="px-5 py-3.5 text-[#5C5A55]">{c.joinedAt}</td>
                        <td className="px-5 py-3.5 font-semibold">{cOrders.length}</td>
                        <td className="px-5 py-3.5 font-bold whitespace-nowrap">
                          {formatPrice(spent)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* BLOG */}
          {tab === 'blog' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditingPost({
                      id: `blog-${Date.now()}`,
                      slug: `post-${Date.now()}`,
                      title: '',
                      category: 'Food News',
                      excerpt: '',
                      content: [''],
                      author: 'Burger Bros Crew',
                      publishedAt: new Date().toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      }),
                      readTime: '3 min read',
                      image: IMAGES.heroBurger,
                    });
                    setBlogBodyText('');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  New Article
                </button>
              </div>
              {editingPost && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const slug =
                      editingPost.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '') || editingPost.id;
                    const paragraphs = blogBodyText
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean);
                    upsertBlogPost({
                      ...editingPost,
                      slug,
                      content: paragraphs.length ? paragraphs : [editingPost.excerpt],
                    });
                    setEditingPost(null);
                    setBlogBodyText('');
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 space-y-3"
                >
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Article title"
                      value={editingPost.title}
                      onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                      className="sm:col-span-2 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    />
                    <select
                      value={editingPost.category}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          category: e.target.value as BlogPost['category'],
                        })
                      }
                      className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                    >
                      <option>Food News</option>
                      <option>Recipes</option>
                      <option>Restaurant Updates</option>
                      <option>Behind the Grill</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Short excerpt"
                    value={editingPost.excerpt}
                    onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Article body (separate paragraphs with a blank line)"
                    value={blogBodyText}
                    onChange={(e) => setBlogBodyText(e.target.value)}
                    className="w-full p-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPost(null);
                        setBlogBodyText('');
                      }}
                      className="px-4 h-9 rounded-lg border border-[#E7E5DF] text-xs font-bold uppercase cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 h-9 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Publish Article
                    </button>
                  </div>
                </form>
              )}
              <div className="grid md:grid-cols-2 gap-4">
                {blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase text-[#5C5A55]">
                        {post.category} · {post.publishedAt}
                      </p>
                      <h3 className="font-display text-xl font-bold uppercase mt-1">{post.title}</h3>
                      <p className="text-xs text-[#5C5A55] mt-1 line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPost(post);
                          setBlogBodyText(post.content.join('\n\n'));
                        }}
                        className="p-2 hover:bg-[#F8F7F4] rounded cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBlogPost(post.id)}
                        className="p-2 hover:bg-red-50 text-red-600 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OUTLETS */}
          {tab === 'outlets' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingOutlet({
                      id: `out-${Date.now()}`,
                      name: '',
                      area: '',
                      address: '',
                      city: 'New York',
                      phone: '',
                      hours: 'Daily: 11:00 AM – 12:00 AM',
                      mapsUrl: 'https://maps.google.com',
                      image: IMAGES.outletInterior,
                      features: ['Open Smash Grill', 'Quick Pickup'],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Outlet
                </button>
              </div>
              {editingOutlet && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    upsertOutlet(editingOutlet);
                    setEditingOutlet(null);
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 grid sm:grid-cols-2 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Branch name"
                    value={editingOutlet.name}
                    onChange={(e) => setEditingOutlet({ ...editingOutlet, name: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Phone"
                    value={editingOutlet.phone}
                    onChange={(e) => setEditingOutlet({ ...editingOutlet, phone: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Full address"
                    value={editingOutlet.address}
                    onChange={(e) => setEditingOutlet({ ...editingOutlet, address: e.target.value })}
                    className="sm:col-span-2 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Hours"
                    value={editingOutlet.hours}
                    onChange={(e) => setEditingOutlet({ ...editingOutlet, hours: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer"
                  >
                    Save Outlet
                  </button>
                </form>
              )}
              <div className="grid md:grid-cols-2 gap-4">
                {outlets.map((o) => (
                  <div key={o.id} className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase">{o.name}</h3>
                      <p className="text-xs text-[#5C5A55] mt-1">{o.address}</p>
                      <p className="text-xs text-[#5C5A55]">{o.phone} · {o.hours}</p>
                    </div>
                    <div className="flex gap-1">
                      <button type="button" onClick={() => setEditingOutlet(o)} className="p-1.5 hover:bg-[#F8F7F4] rounded cursor-pointer">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => deleteOutlet(o.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATERING PACKAGES */}
          {tab === 'catering' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingPkg({
                      id: `catpkg-${Date.now()}`,
                      name: '',
                      eventType: 'Party Package',
                      guestsLabel: '20–30 Guests',
                      price: 399,
                      description: '',
                      includes: ['20 Double Smash Burgers', '4 Loaded Fries Trays'],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Package
                </button>
              </div>
              {editingPkg && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    upsertCateringPackage(editingPkg);
                    setEditingPkg(null);
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 grid sm:grid-cols-3 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Package name"
                    value={editingPkg.name}
                    onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    required
                    placeholder="Price (USD $)"
                    value={editingPkg.price}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingPkg({ ...editingPkg, price: Number.isFinite(val) ? Math.max(0, val) : 0 });
                    }}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                  <select
                    value={editingPkg.eventType}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        eventType: e.target.value as CateringPackage['eventType'],
                      })
                    }
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  >
                    <option value="Party Package">Party Package</option>
                    <option value="Corporate Events">Corporate Events</option>
                    <option value="Wedding Catering">Wedding Catering</option>
                    <option value="Custom">Custom</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Guest count label"
                    value={editingPkg.guestsLabel}
                    onChange={(e) => setEditingPkg({ ...editingPkg, guestsLabel: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={editingPkg.description}
                    onChange={(e) => setEditingPkg({ ...editingPkg, description: e.target.value })}
                    className="sm:col-span-2 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-3 h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer"
                  >
                    Save Package
                  </button>
                </form>
              )}
              <div className="grid md:grid-cols-2 gap-4">
                {cateringPackages.map((p) => (
                  <div key={p.id} className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase text-[#5C5A55]">{p.eventType} · {p.guestsLabel}</p>
                      <h3 className="font-display text-xl font-bold uppercase">{p.name}</h3>
                      <p className="font-display text-2xl font-bold text-[#080808] tabular-nums whitespace-nowrap">
                        {formatPrice(p.price, { showZeroDecimals: false })}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button type="button" onClick={() => setEditingPkg(p)} className="p-1.5 hover:bg-[#F8F7F4] rounded cursor-pointer"><Pencil className="w-4 h-4" /></button>
                      <button type="button" onClick={() => deleteCateringPackage(p.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS */}
          {tab === 'reviews' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingReview({
                      id: `rev-${Date.now()}`,
                      author: '',
                      role: 'Verified Guest',
                      rating: 5,
                      comment: '',
                      date: 'Just now',
                      approved: true,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Review
                </button>
              </div>
              {editingReview && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    upsertReview(editingReview);
                    setEditingReview(null);
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 grid sm:grid-cols-3 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Author name"
                    value={editingReview.author}
                    onChange={(e) => setEditingReview({ ...editingReview, author: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={editingReview.rating}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingReview({
                        ...editingReview,
                        rating: Number.isFinite(val) ? Math.min(5, Math.max(1, val)) : 5,
                      });
                    }}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <button type="submit" className="h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer">
                    Save Review
                  </button>
                  <input
                    type="text"
                    required
                    placeholder="Review comment"
                    value={editingReview.comment}
                    onChange={(e) => setEditingReview({ ...editingReview, comment: e.target.value })}
                    className="sm:col-span-3 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                </form>
              )}
              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="max-w-2xl">
                      <p className="font-bold text-sm">{r.author} · {r.rating}/5 Stars</p>
                      <p className="text-sm text-[#5C5A55] mt-1">{r.comment}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReviewApproval(r.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer ${
                          r.approved ? 'bg-[#FFBD24] text-[#080808]' : 'bg-[#F8F7F4] text-[#5C5A55]'
                        }`}
                      >
                        {r.approved ? 'Published' : 'Hidden'}
                      </button>
                      <button type="button" onClick={() => deleteReview(r.id)} className="p-2 text-red-600 hover:bg-red-50 rounded cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COUPONS */}
          {tab === 'coupons' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingCoupon({
                      id: `cpn-${Date.now()}`,
                      code: '',
                      discountType: 'percent',
                      value: 15,
                      minOrder: 20,
                      active: true,
                      description: '15% off orders over $20',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Coupon
                </button>
              </div>
              {editingCoupon && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const cleanCode = editingCoupon.code.trim().toUpperCase();
                    if (!cleanCode) return;
                    const value =
                      editingCoupon.discountType === 'percent'
                        ? Math.min(100, Math.max(1, editingCoupon.value))
                        : Math.max(0.5, editingCoupon.value);
                    upsertCoupon({
                      ...editingCoupon,
                      code: cleanCode,
                      value,
                      minOrder: Math.max(0, editingCoupon.minOrder),
                      description:
                        editingCoupon.description.trim() ||
                        (editingCoupon.discountType === 'percent'
                          ? `${value}% off orders over $${editingCoupon.minOrder}`
                          : `$${value} off orders over $${editingCoupon.minOrder}`),
                    });
                    setEditingCoupon(null);
                  }}
                  className="bg-white rounded-2xl border-2 border-[#080808] p-5 grid sm:grid-cols-4 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="CODE (e.g. WEEKEND15)"
                    value={editingCoupon.code}
                    onChange={(e) => setEditingCoupon({ ...editingCoupon, code: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm uppercase"
                  />
                  <select
                    value={editingCoupon.discountType}
                    onChange={(e) =>
                      setEditingCoupon({
                        ...editingCoupon,
                        discountType: e.target.value as 'percent' | 'fixed',
                      })
                    }
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  >
                    <option value="percent">Percent (%)</option>
                    <option value="fixed">Fixed ($)</option>
                  </select>
                  <input
                    type="number"
                    min={0.5}
                    max={editingCoupon.discountType === 'percent' ? 100 : undefined}
                    step="0.5"
                    required
                    placeholder="Value"
                    value={editingCoupon.value}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingCoupon({ ...editingCoupon, value: Number.isFinite(val) ? Math.max(0, val) : 0 });
                    }}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                  <input
                    type="number"
                    min={0}
                    step="1"
                    required
                    placeholder="Min order"
                    value={editingCoupon.minOrder}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingCoupon({
                        ...editingCoupon,
                        minOrder: Number.isFinite(val) ? Math.max(0, val) : 0,
                      });
                    }}
                    className="h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                  <input
                    type="text"
                    placeholder="Description (e.g. 15% off orders over $20)"
                    value={editingCoupon.description}
                    onChange={(e) => setEditingCoupon({ ...editingCoupon, description: e.target.value })}
                    className="sm:col-span-3 h-10 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                  <button type="submit" className="h-10 rounded-lg bg-[#080808] text-[#FFBD24] text-xs font-extrabold uppercase cursor-pointer">
                    Save Coupon
                  </button>
                </form>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c.id} className="bg-white rounded-xl border border-[#E7E5DF] p-5 flex justify-between items-start gap-3">
                    <div>
                      <p className="font-display text-2xl font-bold uppercase">{c.code}</p>
                      <p className="text-xs text-[#5C5A55] mt-1">{c.description}</p>
                      <p className="text-xs font-bold mt-2 tabular-nums whitespace-nowrap">
                        Min order: {formatPrice(c.minOrder, { showZeroDecimals: false })}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => upsertCoupon({ ...c, active: !c.active })}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase cursor-pointer ${
                          c.active ? 'bg-[#FFBD24] text-[#080808]' : 'bg-[#F8F7F4] text-[#5C5A55]'
                        }`}
                      >
                        {c.active ? 'Active' : 'Paused'}
                      </button>
                      <button type="button" onClick={() => deleteCoupon(c.id)} className="text-red-600 p-1 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INQUIRIES & NEWSLETTER */}
          {tab === 'inquiries' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6">
                <h2 className="font-display text-xl font-bold uppercase mb-4">
                  Catering Inquiries ({cateringInquiries.length})
                </h2>
                {cateringInquiries.length === 0 ? (
                  <p className="text-sm text-[#5C5A55]">No catering inquiries submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {cateringInquiries.map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl bg-[#F8F7F4] flex flex-wrap justify-between gap-3">
                        <div>
                          <p className="font-bold text-sm">{inq.name} · {inq.eventType} ({inq.guestCount} guests)</p>
                          <p className="text-xs text-[#5C5A55]">{inq.email} · {inq.phone} · Date: {inq.eventDate}</p>
                        </div>
                        <select
                          value={inq.status}
                          onChange={(e) => updateInquiryStatus('catering', inq.id, e.target.value)}
                          className="h-9 px-2 rounded-lg bg-white border border-[#E7E5DF] text-xs font-bold"
                        >
                          <option>New</option>
                          <option>Contacted</option>
                          <option>Confirmed</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6">
                <h2 className="font-display text-xl font-bold uppercase mb-4">
                  Contact Messages ({contactInquiries.length})
                </h2>
                {contactInquiries.length === 0 ? (
                  <p className="text-sm text-[#5C5A55]">No contact messages yet.</p>
                ) : (
                  <div className="space-y-3">
                    {contactInquiries.map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl bg-[#F8F7F4] flex flex-wrap justify-between gap-3">
                        <div>
                          <p className="font-bold text-sm">{inq.name} — {inq.subject}</p>
                          <p className="text-xs text-[#5C5A55]">{inq.email} · {inq.message}</p>
                        </div>
                        <select
                          value={inq.status}
                          onChange={(e) => updateInquiryStatus('contact', inq.id, e.target.value)}
                          className="h-9 px-2 rounded-lg bg-white border border-[#E7E5DF] text-xs font-bold"
                        >
                          <option>Open</option>
                          <option>Resolved</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6">
                <h2 className="font-display text-xl font-bold uppercase mb-3">
                  Newsletter Subscribers ({newsletterSubs.length})
                </h2>
                {newsletterSubs.length === 0 ? (
                  <p className="text-sm text-[#5C5A55]">No subscribers yet.</p>
                ) : (
                  <div className="flex flex-wrap gap-3 text-sm">
                    {newsletterSubs.map((s) => (
                      <span key={s.id} className="px-3 py-1.5 rounded-lg bg-[#F8F7F4] font-medium">
                        {s.email}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* WEBSITE SETTINGS */}
          {tab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSettings(settingsDraft);
              }}
              className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 space-y-5 max-w-3xl"
            >
              <h2 className="font-display text-2xl font-bold uppercase">Live Website Settings</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={settingsDraft.brandName}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, brandName: e.target.value })
                    }
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Phone</label>
                  <input
                    type="text"
                    value={settingsDraft.phone}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, phone: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Announcement Bar Text</label>
                <input
                  type="text"
                  value={settingsDraft.announcementText}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, announcementText: e.target.value })
                  }
                  className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={settingsDraft.heroHeading}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroHeading: e.target.value })
                  }
                  className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Delivery Fee (USD $)</label>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={settingsDraft.deliveryFee}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSettingsDraft({
                        ...settingsDraft,
                        deliveryFee: Number.isFinite(val) ? Math.max(0, val) : 0,
                      });
                    }}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Free Delivery Threshold (USD $)</label>
                  <input
                    type="number"
                    min={0}
                    value={settingsDraft.freeDeliveryThreshold}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSettingsDraft({
                        ...settingsDraft,
                        freeDeliveryThreshold: Number.isFinite(val) ? Math.max(0, val) : 0,
                      });
                    }}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[#E7E5DF]">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Active Display Currency</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCurrencyCode('USD')}
                      className={`h-11 rounded-lg border text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                        currencyCode === 'USD'
                          ? 'bg-[#080808] text-[#FFBD24] border-[#080808]'
                          : 'bg-[#F8F7F4] text-[#080808] border-[#E7E5DF] hover:border-[#080808]'
                      }`}
                    >
                      $ US Dollar (USD)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrencyCode('PKR')}
                      className={`h-11 rounded-lg border text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                        currencyCode === 'PKR'
                          ? 'bg-[#080808] text-[#FFBD24] border-[#080808]'
                          : 'bg-[#F8F7F4] text-[#080808] border-[#E7E5DF] hover:border-[#080808]'
                      }`}
                    >
                      Rs. Rupee (PKR)
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">PKR Exchange Rate (1 USD = Rs.)</label>
                  <input
                    type="number"
                    min={1}
                    step="1"
                    value={settingsDraft.pkrRate ?? 278}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSettingsDraft({
                        ...settingsDraft,
                        pkrRate: Number.isFinite(val) ? Math.max(1, val) : 278,
                      });
                    }}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-7 h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Save Website Settings
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
};
