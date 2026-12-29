import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  Address,
  BlogPost,
  CartItem,
  Category,
  CateringInquiry,
  CateringPackage,
  ContactInquiry,
  Coupon,
  CurrencyCode,
  NewsletterSub,
  Order,
  OrderStatus,
  Outlet,
  PaymentMethod,
  Product,
  Review,
  RouteMatch,
  User,
  WebsiteSettings,
} from '../types';
import {
  INITIAL_BLOG_POSTS,
  INITIAL_CATEGORIES,
  INITIAL_CATERING_PACKAGES,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_OUTLETS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS,
  INITIAL_USERS,
} from '../data/seed';

const STORAGE_KEY = 'burger_bros_store_v2';

interface PersistedState {
  products: Product[];
  categories: Category[];
  outlets: Outlet[];
  cateringPackages: CateringPackage[];
  blogPosts: BlogPost[];
  reviews: Review[];
  coupons: Coupon[];
  users: User[];
  orders: Order[];
  settings: WebsiteSettings;
  currencyCode: CurrencyCode;
  cart: CartItem[];
  wishlist: string[];
  currentUserId: string | null;
  appliedCouponCode: string | null;
  cateringInquiries: CateringInquiry[];
  contactInquiries: ContactInquiry[];
  newsletterSubs: NewsletterSub[];
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function asArray<T>(val: unknown, fallback: T[]): T[] {
  return Array.isArray(val) && val.length > 0 ? (val as T[]) : fallback;
}

function loadState(): PersistedState {
  try {
    localStorage.removeItem('burger_bros_store_v1');
    localStorage.removeItem('brew_bros_store_v1');
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const brand = (parsed.settings?.brandName || '').toLowerCase();
      if (brand.includes('brew')) {
        localStorage.removeItem(STORAGE_KEY);
        throw new Error('reset stale cafe state');
      }
      const existingProducts = asArray<Product>(parsed.products, INITIAL_PRODUCTS).filter(
        (p) => p && typeof p.id === 'string' && typeof p.name === 'string' && Number.isFinite(p.price),
      );
      const baseProducts = existingProducts.length ? existingProducts : INITIAL_PRODUCTS;
      const existingIds = new Set(baseProducts.map((p) => p.id));
      const seedProductMap = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
      const syncedProducts = baseProducts.map((p) => {
        const seed = seedProductMap.get(p.id);
        if (!seed || !p.image?.startsWith('/src/assets/images/')) return p;
        return {
          ...p,
          image: seed.image,
          imagePosition: seed.imagePosition,
          gallery: seed.gallery,
        };
      });
      const mergedProducts = [
        ...syncedProducts,
        ...INITIAL_PRODUCTS.filter((p) => !existingIds.has(p.id)),
      ];
      const seedOutletMap = new Map(INITIAL_OUTLETS.map((o) => [o.id, o]));
      const syncedOutlets = asArray(parsed.outlets, INITIAL_OUTLETS).map((o) => {
        const seed = seedOutletMap.get(o.id);
        if (!seed || !o.image?.startsWith('/src/assets/images/')) return o;
        return { ...o, image: seed.image };
      });
      const seedBlogMap = new Map(INITIAL_BLOG_POSTS.map((b) => [b.id, b]));
      const syncedBlogPosts = asArray(parsed.blogPosts, INITIAL_BLOG_POSTS).map((b) => {
        const seed = seedBlogMap.get(b.id);
        if (!seed || !b.image?.startsWith('/src/assets/images/')) return b;
        return { ...b, image: seed.image };
      });
      const rawSettings = parsed.settings || ({} as Partial<WebsiteSettings>);
      const settings: WebsiteSettings = {
        ...INITIAL_SETTINGS,
        ...rawSettings,
        deliveryFee:
          Number.isFinite(rawSettings.deliveryFee) && (rawSettings.deliveryFee as number) >= 0
            ? Number(rawSettings.deliveryFee)
            : INITIAL_SETTINGS.deliveryFee,
        freeDeliveryThreshold:
          Number.isFinite(rawSettings.freeDeliveryThreshold) &&
          (rawSettings.freeDeliveryThreshold as number) >= 0
            ? Number(rawSettings.freeDeliveryThreshold)
            : INITIAL_SETTINGS.freeDeliveryThreshold,
        pkrRate:
          Number.isFinite(rawSettings.pkrRate) && (rawSettings.pkrRate as number) > 0
            ? Number(rawSettings.pkrRate)
            : INITIAL_SETTINGS.pkrRate,
      };
      const currencyCode: CurrencyCode = parsed.currencyCode === 'PKR' ? 'PKR' : 'USD';
      const productImgMap = new Map(mergedProducts.map((p) => [p.id, { image: p.image, imagePosition: p.imagePosition }]));
      const safeCart = Array.isArray(parsed.cart)
        ? parsed.cart
            .filter(
              (item) =>
                item &&
                typeof item.key === 'string' &&
                typeof item.productId === 'string' &&
                Number.isFinite(item.unitPrice) &&
                Number.isFinite(item.quantity) &&
                item.quantity > 0,
            )
            .map((item) => {
              const latest = productImgMap.get(item.productId);
              if (!latest || !item.image?.startsWith('/src/assets/images/')) return item;
              return { ...item, image: latest.image, imagePosition: latest.imagePosition };
            })
        : [];
      const syncedOrders = (Array.isArray(parsed.orders) ? parsed.orders : INITIAL_ORDERS).map((o) => ({
        ...o,
        items: Array.isArray(o.items)
          ? o.items.map((it) => {
              const latest = productImgMap.get(it.productId);
              if (!latest || !it.image?.startsWith('/src/assets/images/')) return it;
              return { ...it, image: latest.image };
            })
          : [],
      }));
      return {
        products: mergedProducts,
        categories: asArray(parsed.categories, INITIAL_CATEGORIES),
        outlets: syncedOutlets,
        cateringPackages: asArray(parsed.cateringPackages, INITIAL_CATERING_PACKAGES),
        blogPosts: syncedBlogPosts,
        reviews: asArray(parsed.reviews, INITIAL_REVIEWS),
        coupons: asArray(parsed.coupons, INITIAL_COUPONS),
        users: asArray(parsed.users, INITIAL_USERS),
        orders: syncedOrders,
        settings,
        currencyCode,
        cart: safeCart,
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        currentUserId: typeof parsed.currentUserId === 'string' ? parsed.currentUserId : null,
        appliedCouponCode:
          typeof parsed.appliedCouponCode === 'string' ? parsed.appliedCouponCode : null,
        cateringInquiries: Array.isArray(parsed.cateringInquiries) ? parsed.cateringInquiries : [],
        contactInquiries: Array.isArray(parsed.contactInquiries) ? parsed.contactInquiries : [],
        newsletterSubs: Array.isArray(parsed.newsletterSubs) ? parsed.newsletterSubs : [],
      };
    }
  } catch {
    // Fallback to initial seed data if localStorage is unavailable or corrupted.
  }
  return {
    products: INITIAL_PRODUCTS,
    categories: INITIAL_CATEGORIES,
    outlets: INITIAL_OUTLETS,
    cateringPackages: INITIAL_CATERING_PACKAGES,
    blogPosts: INITIAL_BLOG_POSTS,
    reviews: INITIAL_REVIEWS,
    coupons: INITIAL_COUPONS,
    users: INITIAL_USERS,
    orders: INITIAL_ORDERS,
    settings: INITIAL_SETTINGS,
    currencyCode: 'USD',
    cart: [],
    wishlist: [],
    currentUserId: null,
    appliedCouponCode: null,
    cateringInquiries: [],
    contactInquiries: [],
    newsletterSubs: [],
  };
}

function parseHash(): RouteMatch {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [cleanPath] = raw.split('?');
  const withSlash = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const normalized = withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : '/';
  if (normalized.startsWith('/product/')) {
    return { path: '/product', param: safeDecode(normalized.slice('/product/'.length)) };
  }
  if (normalized.startsWith('/blog/')) {
    return { path: '/blog-detail', param: safeDecode(normalized.slice('/blog/'.length)) };
  }
  if (normalized.startsWith('/order-confirmed/')) {
    return {
      path: '/order-confirmed',
      param: safeDecode(normalized.slice('/order-confirmed/'.length)),
    };
  }
  return { path: normalized };
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  route: RouteMatch;
  navigate: (to: string, opts?: { searchCategory?: string; searchQuery?: string }) => void;
  shopPresetCategory: string;
  setShopPresetCategory: (cat: string) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Store data
  products: Product[];
  categories: Category[];
  outlets: Outlet[];
  cateringPackages: CateringPackage[];
  blogPosts: BlogPost[];
  reviews: Review[];
  coupons: Coupon[];
  users: User[];
  orders: Order[];
  settings: WebsiteSettings;
  currencyCode: CurrencyCode;
  setCurrencyCode: (code: CurrencyCode) => void;
  pkrRate: number;
  formatPrice: (usdAmount: number, options?: { showZeroDecimals?: boolean }) => string;
  cateringInquiries: CateringInquiry[];
  contactInquiries: ContactInquiry[];
  newsletterSubs: NewsletterSub[];

  // Cart & pricing
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryFee: number;
  cartTotal: number;
  appliedCoupon: Coupon | null;
  addToCart: (
    product: Product,
    options?: {
      quantity?: number;
      selectedSize?: string;
      selectedAddons?: string[];
      unitPrice?: number;
      specialNote?: string;
      openDrawer?: boolean;
    },
  ) => void;
  updateCartQty: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Auth & Profile
  currentUser: User | null;
  login: (email: string, password: string) => { ok: boolean; message: string; user?: User };
  register: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; message: string };
  logout: () => void;
  resetPassword: (email: string, newPassword: string) => { ok: boolean; message: string };
  updateProfile: (
    updates: Partial<Pick<User, 'name' | 'phone' | 'email'>>,
  ) => { ok: boolean; message: string };
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;

  // Checkout / Orders
  placeOrder: (payload: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    city: string;
    postalCode: string;
    instructions?: string;
    paymentMethod: PaymentMethod;
  }) => Order;

  // Public inquiries
  submitCateringInquiry: (payload: Omit<CateringInquiry, 'id' | 'createdAt' | 'status'>) => void;
  submitContactInquiry: (payload: Omit<ContactInquiry, 'id' | 'createdAt' | 'status'>) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };

  // Admin CRUD
  upsertProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  upsertCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  upsertBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  upsertOutlet: (outlet: Outlet) => void;
  deleteOutlet: (id: string) => void;
  upsertCateringPackage: (pkg: CateringPackage) => void;
  deleteCateringPackage: (id: string) => void;
  upsertReview: (review: Review) => void;
  deleteReview: (id: string) => void;
  toggleReviewApproval: (id: string) => void;
  upsertCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  updateSettings: (settings: WebsiteSettings) => void;
  updateInquiryStatus: (
    kind: 'catering' | 'contact',
    id: string,
    status: string,
  ) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<RouteMatch>(() => parseHash());
  const [shopPresetCategory, setShopPresetCategory] = useState<string>('All');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing.
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (message: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigate = (
    to: string,
    opts?: { searchCategory?: string; searchQuery?: string },
  ) => {
    if (opts?.searchCategory !== undefined) {
      setShopPresetCategory(opts.searchCategory);
    }
    if (opts?.searchQuery !== undefined) {
      setGlobalSearchQuery(opts.searchQuery);
    }
    const targetHash = `#${to.startsWith('/') ? to : `/${to}`}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const pkrRate = useMemo(
    () => (Number.isFinite(state.settings.pkrRate) && (state.settings.pkrRate as number) > 0 ? Number(state.settings.pkrRate) : 278),
    [state.settings.pkrRate],
  );

  const formatPrice: AppContextValue['formatPrice'] = (usdAmount, options) => {
    const safe = Number.isFinite(usdAmount) ? usdAmount : 0;
    const abs = Math.abs(safe);
    if (state.currencyCode === 'PKR') {
      const pkr = Math.round(abs * pkrRate);
      return `Rs. ${pkr.toLocaleString('en-US')}`;
    }
    const decimals = options?.showZeroDecimals === false && Number.isInteger(abs) ? 0 : 2;
    return `$${abs.toFixed(decimals)}`;
  };

  const setCurrencyCode = (code: CurrencyCode) => {
    setState((prev) => ({ ...prev, currencyCode: code }));
    showToast(
      code === 'PKR' ? 'Prices switched to Pakistani Rupees (Rs.)' : 'Prices switched to US Dollars ($)',
      'info',
    );
  };

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) || null,
    [state.users, state.currentUserId],
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart],
  );

  const cartSubtotal = useMemo(
    () =>
      Number(
        state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2),
      ),
    [state.cart],
  );

  const appliedCoupon = useMemo(() => {
    if (!state.appliedCouponCode) return null;
    const found = state.coupons.find(
      (c) => c.code.toUpperCase() === state.appliedCouponCode?.toUpperCase() && c.active,
    );
    if (!found || cartSubtotal < found.minOrder) return null;
    return found;
  }, [state.appliedCouponCode, state.coupons, cartSubtotal]);

  const cartDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal <= 0) return 0;
    if (appliedCoupon.discountType === 'percent') {
      return Number(((cartSubtotal * appliedCoupon.value) / 100).toFixed(2));
    }
    return Number(Math.min(cartSubtotal, appliedCoupon.value).toFixed(2));
  }, [appliedCoupon, cartSubtotal]);

  const cartDeliveryFee = useMemo(() => {
    if (state.cart.length === 0) return 0;
    const afterDiscount = cartSubtotal - cartDiscount;
    return afterDiscount >= state.settings.freeDeliveryThreshold ? 0 : state.settings.deliveryFee;
  }, [state.cart.length, cartSubtotal, cartDiscount, state.settings]);

  const cartTotal = useMemo(
    () => Number(Math.max(0, cartSubtotal - cartDiscount + cartDeliveryFee).toFixed(2)),
    [cartSubtotal, cartDiscount, cartDeliveryFee],
  );

  const addToCart: AppContextValue['addToCart'] = (product, options = {}) => {
    if (!product.inStock) {
      showToast(`${product.name} is currently sold out.`, 'error');
      return;
    }
    const qty = Math.max(1, Math.floor(Number(options.quantity) || 1));
    const selectedSize = options.selectedSize || product.sizes?.[0]?.label;
    const selectedAddons = [...(options.selectedAddons || [])].sort();
    const rawPrice = options.unitPrice ?? product.price;
    const unitPrice = Math.max(0, Number.isFinite(rawPrice) ? Number(rawPrice.toFixed(2)) : product.price);
    const cleanNote = options.specialNote?.trim() || '';
    const key = `${product.id}__${selectedSize || 'std'}__${selectedAddons.join(',')}__${cleanNote.toLowerCase()}`;

    setState((prev) => {
      const existing = prev.cart.find((item) => item.key === key);
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.key === key
              ? {
                  ...item,
                  quantity: item.quantity + qty,
                  specialNote: options.specialNote || item.specialNote,
                }
              : item,
          )
        : [
            ...prev.cart,
            {
              key,
              productId: product.id,
              name: product.name,
              image: product.image,
              imagePosition: product.imagePosition,
              unitPrice,
              quantity: qty,
              selectedSize,
              selectedAddons,
              specialNote: options.specialNote,
            },
          ];
      return { ...prev, cart: nextCart };
    });

    showToast(`Added ${product.name} to cart.`);
    if (options.openDrawer) {
      setCartDrawerOpen(true);
    }
  };

  const updateCartQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item) => (item.key === key ? { ...item, quantity } : item)),
    }));
  };

  const removeFromCart = (key: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.key !== key),
    }));
    showToast('Removed item from cart.', 'info');
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [], appliedCouponCode: null }));
  };

  const applyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Enter a promo code first.' };
    const found = state.coupons.find((c) => c.code.toUpperCase() === code && c.active);
    if (!found) return { ok: false, message: 'Code not found or expired.' };
    if (cartSubtotal < found.minOrder) {
      return {
        ok: false,
        message: `Add ${formatPrice(found.minOrder - cartSubtotal)} more to unlock ${found.code}.`,
      };
    }
    setState((prev) => ({ ...prev, appliedCouponCode: found.code }));
    showToast(`Coupon ${found.code} applied!`);
    return { ok: true, message: `${found.code} applied — ${found.description}` };
  };

  const removeCoupon = () => {
    setState((prev) => ({ ...prev, appliedCouponCode: null }));
    showToast('Coupon removed.', 'info');
  };

  const toggleWishlist = (productId: string) => {
    const exists = state.wishlist.includes(productId);
    setState((prev) => ({
      ...prev,
      wishlist: exists
        ? prev.wishlist.filter((id) => id !== productId)
        : prev.wishlist.includes(productId)
          ? prev.wishlist
          : [...prev.wishlist, productId],
    }));
    showToast(exists ? 'Removed from saved items.' : 'Saved to your wishlist.', 'info');
  };

  const login: AppContextValue['login'] = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const user = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user || user.password !== password) {
      return { ok: false, message: 'Incorrect email or password. Try again.' };
    }
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`);
    return { ok: true, message: 'Signed in successfully.', user };
  };

  const register: AppContextValue['register'] = ({ name, email, phone, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      password,
      role: 'customer',
      joinedAt: new Date().toISOString().slice(0, 10),
      addresses: [],
    };
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id,
    }));
    showToast(`Welcome to Burger Bros, ${newUser.name.split(' ')[0]}!`);
    return { ok: true, message: 'Account created.' };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    showToast('Signed out.', 'info');
    navigate('/');
  };

  const resetPassword = (email: string, newPassword: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const exists = state.users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (!exists) {
      return { ok: false, message: 'No account found with that email address.' };
    }
    if (newPassword.length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters.' };
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.email.toLowerCase() === cleanEmail ? { ...u, password: newPassword } : u,
      ),
    }));
    showToast('Password updated. You can now sign in.');
    return { ok: true, message: 'Password reset successfully.' };
  };

  const updateProfile: AppContextValue['updateProfile'] = (updates) => {
    if (!state.currentUserId) return { ok: false, message: 'You must be signed in.' };
    if (updates.email !== undefined) {
      const cleanEmail = updates.email.trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      const conflict = state.users.some(
        (u) => u.id !== state.currentUserId && u.email.toLowerCase() === cleanEmail,
      );
      if (conflict) {
        return { ok: false, message: 'Another account is already using that email.' };
      }
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId
          ? {
              ...u,
              ...updates,
              name: updates.name !== undefined ? updates.name.trim() : u.name,
              email: updates.email !== undefined ? updates.email.trim().toLowerCase() : u.email,
              phone: updates.phone !== undefined ? updates.phone.trim() : u.phone,
            }
          : u,
      ),
    }));
    showToast('Profile updated.');
    return { ok: true, message: 'Profile changes saved.' };
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!state.currentUserId) return;
    const newAddr: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== prev.currentUserId) return u;
        const base = address.isDefault
          ? u.addresses.map((a) => ({ ...a, isDefault: false }))
          : u.addresses;
        return { ...u, addresses: [...base, { ...newAddr, isDefault: base.length === 0 ? true : !!address.isDefault }] };
      }),
    }));
    showToast('Delivery address saved.');
  };

  const deleteAddress = (addressId: string) => {
    if (!state.currentUserId) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId
          ? { ...u, addresses: u.addresses.filter((a) => a.id !== addressId) }
          : u,
      ),
    }));
    showToast('Address removed.', 'info');
  };

  const setDefaultAddress = (addressId: string) => {
    if (!state.currentUserId) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId
          ? {
              ...u,
              addresses: u.addresses.map((a) => ({ ...a, isDefault: a.id === addressId })),
            }
          : u,
      ),
    }));
    showToast('Default delivery address updated.');
  };

  const placeOrder: AppContextValue['placeOrder'] = (payload) => {
    const maxOrderNum = state.orders.reduce((max, o) => {
      const parsed = Number.parseInt(o.orderNumber.replace(/\D/g, ''), 10);
      return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
    }, 1043);
    const orderNumber = `BB-${maxOrderNum + 1}`;
    const now = new Date().toISOString();
    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      userId: currentUser?.id,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      deliveryAddress: payload.deliveryAddress,
      city: payload.city,
      postalCode: payload.postalCode,
      instructions: payload.instructions,
      paymentMethod: payload.paymentMethod,
      items: state.cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        image: item.image,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedAddons: item.selectedAddons,
      })),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      deliveryFee: cartDeliveryFee,
      total: cartTotal,
      couponCode: appliedCoupon?.code,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      cart: [],
      appliedCouponCode: null,
    }));

    showToast(`Order ${order.orderNumber} placed!`);
    return order;
  };

  const submitCateringInquiry: AppContextValue['submitCateringInquiry'] = (payload) => {
    const inquiry: CateringInquiry = {
      ...payload,
      id: `catinq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setState((prev) => ({
      ...prev,
      cateringInquiries: [inquiry, ...prev.cateringInquiries],
    }));
    showToast('Catering inquiry submitted! Our events team will reach out shortly.');
  };

  const submitContactInquiry: AppContextValue['submitContactInquiry'] = (payload) => {
    const inquiry: ContactInquiry = {
      ...payload,
      id: `ctinq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Open',
    };
    setState((prev) => ({
      ...prev,
      contactInquiries: [inquiry, ...prev.contactInquiries],
    }));
    showToast('Message received! We reply within one business day.');
  };

  const subscribeNewsletter = (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    if (state.newsletterSubs.some((s) => s.email === clean)) {
      return { ok: false, message: 'You are already on the Burger Bros insider list!' };
    }
    setState((prev) => ({
      ...prev,
      newsletterSubs: [
        { id: `sub-${Date.now()}`, email: clean, subscribedAt: new Date().toISOString() },
        ...prev.newsletterSubs,
      ],
    }));
    showToast('Subscribed! Welcome to the Bros Club.');
    return { ok: true, message: 'Welcome to the Bros Club! Watch your inbox for deals.' };
  };

  // Admin CRUD handlers
  const upsertProduct = (product: Product) => {
    setState((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products],
      };
    });
    showToast(`Saved product: ${product.name}`);
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      cart: prev.cart.filter((c) => c.productId !== id),
      wishlist: prev.wishlist.filter((w) => w !== id),
    }));
    showToast('Product deleted.', 'info');
  };

  const upsertCategory = (category: Category) => {
    setState((prev) => {
      const exists = prev.categories.some((c) => c.id === category.id);
      return {
        ...prev,
        categories: exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category],
      };
    });
    showToast(`Saved category: ${category.name}`);
  };

  const deleteCategory = (id: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
    }));
    showToast('Category deleted.', 'info');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o,
      ),
    }));
    showToast(`Order marked ${status}.`);
  };

  const deleteOrder = (orderId: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== orderId),
    }));
    showToast('Order removed.', 'info');
  };

  const upsertBlogPost = (post: BlogPost) => {
    setState((prev) => {
      const exists = prev.blogPosts.some((b) => b.id === post.id);
      return {
        ...prev,
        blogPosts: exists
          ? prev.blogPosts.map((b) => (b.id === post.id ? post : b))
          : [post, ...prev.blogPosts],
      };
    });
    showToast(`Saved article: ${post.title}`);
  };

  const deleteBlogPost = (id: string) => {
    setState((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((b) => b.id !== id),
    }));
    showToast('Article deleted.', 'info');
  };

  const upsertOutlet = (outlet: Outlet) => {
    setState((prev) => {
      const exists = prev.outlets.some((o) => o.id === outlet.id);
      return {
        ...prev,
        outlets: exists
          ? prev.outlets.map((o) => (o.id === outlet.id ? outlet : o))
          : [...prev.outlets, outlet],
      };
    });
    showToast(`Saved outlet: ${outlet.name}`);
  };

  const deleteOutlet = (id: string) => {
    setState((prev) => ({
      ...prev,
      outlets: prev.outlets.filter((o) => o.id !== id),
    }));
    showToast('Outlet removed.', 'info');
  };

  const upsertCateringPackage = (pkg: CateringPackage) => {
    setState((prev) => {
      const exists = prev.cateringPackages.some((p) => p.id === pkg.id);
      return {
        ...prev,
        cateringPackages: exists
          ? prev.cateringPackages.map((p) => (p.id === pkg.id ? pkg : p))
          : [...prev.cateringPackages, pkg],
      };
    });
    showToast(`Saved package: ${pkg.name}`);
  };

  const deleteCateringPackage = (id: string) => {
    setState((prev) => ({
      ...prev,
      cateringPackages: prev.cateringPackages.filter((p) => p.id !== id),
    }));
    showToast('Package removed.', 'info');
  };

  const upsertReview = (review: Review) => {
    setState((prev) => {
      const exists = prev.reviews.some((r) => r.id === review.id);
      return {
        ...prev,
        reviews: exists
          ? prev.reviews.map((r) => (r.id === review.id ? review : r))
          : [review, ...prev.reviews],
      };
    });
    showToast('Review saved.');
  };

  const deleteReview = (id: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
    showToast('Review deleted.', 'info');
  };

  const toggleReviewApproval = (id: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, approved: !r.approved } : r)),
    }));
    showToast('Review visibility updated.', 'info');
  };

  const upsertCoupon = (coupon: Coupon) => {
    setState((prev) => {
      const exists = prev.coupons.some((c) => c.id === coupon.id);
      return {
        ...prev,
        coupons: exists
          ? prev.coupons.map((c) => (c.id === coupon.id ? coupon : c))
          : [coupon, ...prev.coupons],
      };
    });
    showToast(`Saved coupon: ${coupon.code}`);
  };

  const deleteCoupon = (id: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.filter((c) => c.id !== id),
    }));
    showToast('Coupon removed.', 'info');
  };

  const updateSettings = (settings: WebsiteSettings) => {
    setState((prev) => ({ ...prev, settings }));
    showToast('Website settings updated!');
  };

  const updateInquiryStatus: AppContextValue['updateInquiryStatus'] = (kind, id, status) => {
    setState((prev) => {
      if (kind === 'catering') {
        return {
          ...prev,
          cateringInquiries: prev.cateringInquiries.map((inq) =>
            inq.id === id ? { ...inq, status: status as CateringInquiry['status'] } : inq,
          ),
        };
      }
      return {
        ...prev,
        contactInquiries: prev.contactInquiries.map((inq) =>
          inq.id === id ? { ...inq, status: status as ContactInquiry['status'] } : inq,
        ),
      };
    });
    showToast('Inquiry status updated.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        shopPresetCategory,
        setShopPresetCategory,
        globalSearchQuery,
        setGlobalSearchQuery,
        cartDrawerOpen,
        setCartDrawerOpen,
        toasts,
        showToast,
        dismissToast,
        products: state.products,
        categories: state.categories,
        outlets: state.outlets,
        cateringPackages: state.cateringPackages,
        blogPosts: state.blogPosts,
        reviews: state.reviews,
        coupons: state.coupons,
        users: state.users,
        orders: state.orders,
        settings: state.settings,
        currencyCode: state.currencyCode,
        setCurrencyCode,
        pkrRate,
        formatPrice,
        cateringInquiries: state.cateringInquiries,
        contactInquiries: state.contactInquiries,
        newsletterSubs: state.newsletterSubs,
        cart: state.cart,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartDeliveryFee,
        cartTotal,
        appliedCoupon,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        wishlist: state.wishlist,
        toggleWishlist,
        currentUser,
        login,
        register,
        logout,
        resetPassword,
        updateProfile,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        placeOrder,
        submitCateringInquiry,
        submitContactInquiry,
        subscribeNewsletter,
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
