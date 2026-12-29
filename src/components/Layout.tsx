import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  ShoppingBag,
  User as UserIcon,
  Heart,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Instagram,
  Facebook,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BurgerBrosLogo, SmartImage } from './BrandUI';
import { CustomCursor, ScrollProgressBar, ScrollToTopButton } from './MotionUI';

const NAV_ITEMS = [
  { label: 'Shop', path: '/shop' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Outlets', path: '/outlets' },
  { label: 'Catering', path: '/catering' },
];

const MOBILE_EXTRA_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    route,
    navigate,
    settings,
    currencyCode,
    setCurrencyCode,
    formatPrice,
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    wishlist,
    currentUser,
    products,
    setGlobalSearchQuery,
    subscribeNewsletter,
    toasts,
    dismissToast,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [cartBump, setCartBump] = useState(false);
  const prevCartCount = useRef(cartCount);

  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      setCartBump(false);
      const t = window.setTimeout(() => setCartBump(true), 10);
      const end = window.setTimeout(() => setCartBump(false), 550);
      prevCartCount.current = cartCount;
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(end);
      };
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [route.path, route.param]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
        setCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCartDrawerOpen]);

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [cartDrawerOpen]);

  const isAdminPage = route.path === '/admin';

  const quickResults = searchInput.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchInput.toLowerCase()) ||
            p.category.toLowerCase().includes(searchInput.toLowerCase()) ||
            p.flavour.toLowerCase().includes(searchInput.toLowerCase()),
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalSearchQuery(searchInput.trim());
    setSearchOpen(false);
    navigate('/shop', { searchCategory: 'All', searchQuery: searchInput.trim() });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(newsletterEmail);
    setNewsletterStatus(res);
    if (res.ok) setNewsletterEmail('');
  };

  const activeNav = (path: string) => {
    if (path === '/') return route.path === '/';
    if (path === '/blog' && route.path === '/blog-detail') return true;
    return route.path === path;
  };

  if (isAdminPage) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] text-[#080808]">
        {children}
        <ToastStack toasts={toasts} dismissToast={dismissToast} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#080808]">
      {/* Slim Dismissible Announcement Marquee Bar */}
      {bannerVisible && (
        <div className="relative marquee-wrapper bg-[#FFBD24] text-[#080808] text-[11px] font-bold tracking-[0.14em] uppercase overflow-hidden pr-9">
          <div className="marquee-track h-8 items-center">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="inline-flex items-center shrink-0 px-8 whitespace-nowrap">
                {settings.announcementText.includes('$25')
                  ? settings.announcementText.replace('$25', formatPrice(settings.freeDeliveryThreshold, { showZeroDecimals: false }))
                  : settings.announcementText}
                <span aria-hidden="true" className="ml-8 text-[#080808]/35">
                  ·
                </span>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-0 top-0 bottom-0 w-9 bg-[#FFBD24] hover:bg-[#E5A617] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5 text-[#080808]" />
          </button>
        </div>
      )}

      {/* Main Sticky Header — Clean 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="logo-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD24] rounded-md"
            aria-label="Burger Bros Home"
          >
            <BurgerBrosLogo inverted />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={`nav-glide text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                  activeNav(item.path)
                    ? 'is-active text-[#FFBD24]'
                    : 'text-white/85 hover:text-[#FFBD24]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Currency Switcher: USD ($) / PKR (Rs.) */}
            <div
              role="group"
              aria-label="Select currency"
              className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-white/10 border border-white/15 shrink-0"
            >
              {(['USD', 'PKR'] as const).map((code) => {
                const active = currencyCode === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrencyCode(code)}
                    aria-pressed={active}
                    className={`px-2.5 h-8 rounded-md text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFBD24] text-[#080808]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {code === 'USD' ? '$ USD' : 'Rs PKR'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search menu"
              className="w-10 h-10 rounded-lg text-white hover:text-[#FFBD24] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigate(currentUser ? '/account' : '/auth')}
              aria-label="Saved items"
              className="hidden sm:flex relative w-10 h-10 rounded-lg text-white hover:text-[#FFBD24] hover:bg-white/10 items-center justify-center transition-colors cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#FFBD24] text-[#080808] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(
                  currentUser?.role === 'admin'
                    ? '/admin'
                    : currentUser
                      ? '/account'
                      : '/auth',
                )
              }
              aria-label={currentUser ? 'My account' : 'Sign in'}
              className="hidden sm:flex items-center gap-1.5 px-3 h-10 rounded-lg text-white hover:text-[#FFBD24] hover:bg-white/10 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <UserIcon className="w-4 h-4" />
              <span>
                {currentUser?.role === 'admin'
                  ? 'Admin'
                  : currentUser
                    ? currentUser.name.split(' ')[0]
                    : 'Account'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open shopping cart"
              className={`btn-sheen inline-flex items-center gap-2 px-3.5 sm:px-4 h-10 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                cartBump ? 'animate-cart-bump' : ''
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span>({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="lg:hidden w-10 h-10 rounded-lg text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="bg-[#141414] border-t border-white/10 animate-drop-in">
            <div className="max-w-3xl mx-auto px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search smash burgers, loaded fries, wraps, shakes..."
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#080808] border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#FFBD24]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 h-11 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-bold uppercase tracking-wider hover:bg-[#E5A617] cursor-pointer whitespace-nowrap"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              {quickResults.length > 0 && (
                <div className="mt-3 divide-y divide-white/10 bg-[#080808] rounded-lg border border-white/10 overflow-hidden">
                  {quickResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchInput('');
                        navigate(`/product/${item.slug}`);
                      }}
                      className="w-full flex items-center gap-3 p-3 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-10 rounded overflow-hidden shrink-0 bg-[#1A1A1A]">
                        <SmartImage src={item.image} alt={item.name} imagePosition={item.imagePosition} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                        <p className="text-xs text-white/60">{item.category}</p>
                      </div>
                      <span className="text-sm font-bold text-[#FFBD24] tabular-nums whitespace-nowrap shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#080808] border-t border-white/10 px-4 py-4 animate-drop-in">
            <nav className="flex flex-col space-y-1">
              {[MOBILE_EXTRA_ITEMS[0], ...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS.slice(1)].map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  className={`text-left px-3 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeNav(item.path)
                      ? 'bg-[#FFBD24] text-[#080808]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10 space-y-2">
                <div
                  role="group"
                  aria-label="Select currency"
                  className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-white/10 border border-white/15"
                >
                  {(['USD', 'PKR'] as const).map((code) => {
                    const active = currencyCode === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrencyCode(code)}
                        aria-pressed={active}
                        className={`py-2 rounded-md text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#FFBD24] text-[#080808]'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {code === 'USD' ? '$ USD' : 'Rs. PKR'}
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigate(currentUser ? '/account' : '/auth');
                      setMobileOpen(false);
                    }}
                    className="px-3 py-3 rounded-lg bg-white/10 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    {currentUser ? 'My Account' : 'Sign In'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/admin');
                      setMobileOpen(false);
                    }}
                    className="px-3 py-3 rounded-lg border border-[#FFBD24]/50 text-[#FFBD24] text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Admin Panel
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
        <ScrollProgressBar />
      </header>

      {/* Main Content with smooth page entrance transition */}
      <main
        key={`${route.path}-${route.param || ''}`}
        className="flex-1 animate-page-enter"
      >
        {children}
      </main>

      {/* Newsletter Section */}
      <section className="bg-[#FFBD24] text-[#080808] border-t border-[#080808]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#080808]/75 mb-2">
                Join the Bros Club
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-tight text-[#080808] text-balance">
                Get 10% off your first smash order and secret menu drops.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 h-13 px-4 rounded-lg bg-white text-[#080808] placeholder:text-[#5C5A55] border border-[#080808]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#080808]"
                />
                <button
                  type="submit"
                  className="h-13 px-7 rounded-lg bg-[#080808] hover:bg-[#1E1E1E] text-white text-xs font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
              {newsletterStatus && (
                <p
                  className={`mt-2.5 text-xs font-semibold ${
                    newsletterStatus.ok ? 'text-[#080808]' : 'text-red-900'
                  }`}
                >
                  {newsletterStatus.message}
                </p>
              )}
              <p className="mt-2.5 text-xs text-[#080808]/70">
                Use code <strong className="font-extrabold">BROS10</strong> at checkout on orders over {formatPrice(20, { showZeroDecimals: false })}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Footer */}
      <footer className="bg-[#080808] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-5">
              <button type="button" onClick={() => navigate('/')} className="cursor-pointer">
                <BurgerBrosLogo inverted size="lg" />
              </button>
              <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                Smashed fresh on blistering steel flat-tops daily. Craft beef burgers, crispy buttermilk chicken, loaded fries, and hand-spun thick shakes made to bring people together.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Burger Bros Instagram"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Burger Bros Facebook"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Burger Bros Social"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#FFBD24] hover:text-[#080808] flex items-center justify-center transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFBD24] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'Our Shop', path: '/shop' },
                  { label: 'Full Menu', path: '/menu' },
                  { label: 'Our Story', path: '/our-story' },
                  { label: 'Outlets', path: '/outlets' },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => navigate(link.path)}
                      className="hover:text-[#FFBD24] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFBD24] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Event Catering', path: '/catering' },
                  { label: 'Bros Journal', path: '/blog' },
                  { label: 'Contact Us', path: '/contact' },
                  { label: 'My Cart', path: '/cart' },
                  { label: 'My Account', path: '/account' },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => navigate(link.path)}
                      className="hover:text-[#FFBD24] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFBD24] mb-4">
                Get In Touch
              </h3>
              <div className="flex items-start gap-3 text-sm text-white/75">
                <MapPin className="w-4 h-4 text-[#FFBD24] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/75">
                <Phone className="w-4 h-4 text-[#FFBD24] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#FFBD24]">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/75">
                <Mail className="w-4 h-4 text-[#FFBD24] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#FFBD24]">
                  {settings.email}
                </a>
              </div>
              <p className="text-xs text-white/50 pt-1">
                Open Daily: 11:00 AM – 12:00 AM (Fri–Sun till 1:00 AM)
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#FFBD24] transition-colors cursor-pointer font-semibold"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Dashboard
              </button>
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="hover:text-[#FFBD24] transition-colors cursor-pointer"
              >
                Login / Register
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-Over Cart Drawer */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setCartDrawerOpen(false)}
            className="absolute inset-0 bg-[#080808]/60 backdrop-blur-[2px] animate-backdrop-in"
            aria-hidden="true"
          />
          <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-drawer-in">
            <div className="px-6 py-5 bg-[#080808] text-white flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold uppercase tracking-wider">
                  Your Order Bag
                </h2>
                <p className="text-xs text-white/65 tabular-nums">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close cart drawer"
                className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F8F7F4] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#080808]" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase mb-2">
                  Your Bag Is Empty
                </h3>
                <p className="text-sm text-[#5C5A55] mb-6 max-w-xs">
                  Time to fix that. Explore our freshly smashed burgers, crispy chicken, and loaded fries.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCartDrawerOpen(false);
                    navigate('/shop');
                  }}
                  className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer hover:bg-[#E5A617]"
                >
                  Browse Shop
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto divide-y divide-[#E7E5DF] px-6">
                  {cart.map((item) => (
                    <div key={item.key} className="py-4 flex gap-3.5">
                      <div className="w-18 h-16 rounded-lg overflow-hidden bg-[#F8F7F4] shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          imagePosition={item.imagePosition}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-[#080808] leading-snug">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#5C5A55] hover:text-red-600 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {(item.selectedSize || item.selectedAddons.length > 0) && (
                          <p className="text-xs text-[#5C5A55] mt-0.5 truncate">
                            {[item.selectedSize, ...item.selectedAddons].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E7E5DF] rounded-lg">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#F8F7F4] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#F8F7F4] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-[#080808] tabular-nums whitespace-nowrap">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E7E5DF] p-6 bg-[#F8F7F4] space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C5A55] font-medium">Subtotal</span>
                    <span className="font-extrabold text-lg text-[#080808] tabular-nums">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className={cartSubtotal >= settings.freeDeliveryThreshold ? 'text-emerald-700 font-semibold' : 'text-[#5C5A55]'}>
                        {cartSubtotal >= settings.freeDeliveryThreshold
                          ? 'Free delivery unlocked on this order'
                          : `Add ${formatPrice(settings.freeDeliveryThreshold - cartSubtotal)} more for free delivery`}
                      </span>
                      <span className="tabular-nums text-[#5C5A55]">
                        {Math.min(100, Math.round((cartSubtotal / Math.max(1, settings.freeDeliveryThreshold)) * 100))}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E7E5DF] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#FFBD24] transition-all duration-500 ease-out"
                        style={{
                          width: `${Math.min(100, (cartSubtotal / Math.max(1, settings.freeDeliveryThreshold)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        navigate('/cart');
                      }}
                      className="h-12 rounded-lg border-2 border-[#080808] text-[#080808] text-xs font-extrabold uppercase tracking-wider hover:bg-[#080808] hover:text-white transition-colors cursor-pointer"
                    >
                      View Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        navigate('/checkout');
                      }}
                      className="h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Checkout
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      <CustomCursor />
      <ScrollToTopButton />
      <ToastStack toasts={toasts} dismissToast={dismissToast} />
    </div>
  );
};

const ToastStack: React.FC<{
  toasts: { id: string; message: string; tone: 'success' | 'info' | 'error' }[];
  dismissToast: (id: string) => void;
}> = ({ toasts, dismissToast }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto animate-toast-in flex items-center justify-between gap-3 px-4 py-3 rounded-lg shadow-xl text-sm font-semibold border ${
            toast.tone === 'error'
              ? 'bg-red-950 text-white border-red-700'
              : toast.tone === 'info'
                ? 'bg-[#141414] text-white border-white/15'
                : 'bg-[#080808] text-white border-[#FFBD24]'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
