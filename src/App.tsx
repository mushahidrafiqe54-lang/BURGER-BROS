import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { IntroSplash } from './components/IntroSplash';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { MenuPage } from './pages/MenuPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { OutletsPage } from './pages/OutletsPage';
import { CateringPage } from './pages/CateringPage';
import { BlogDetailPage, BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage, OrderConfirmedPage } from './pages/CheckoutPage';
import { AuthPage } from './pages/AuthPage';
import { AccountPage } from './pages/AccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const PageRouter: React.FC<{ introDone: boolean }> = ({ introDone }) => {
  const { route } = useApp();

  switch (route.path) {
    case '/':
      return <HomePage introDone={introDone} />;
    case '/shop':
      return <ShopPage />;
    case '/menu':
      return <MenuPage />;
    case '/product':
      return <ProductDetailsPage />;
    case '/our-story':
      return <OurStoryPage />;
    case '/outlets':
      return <OutletsPage />;
    case '/catering':
      return <CateringPage />;
    case '/blog':
      return <BlogPage />;
    case '/blog-detail':
      return <BlogDetailPage />;
    case '/contact':
      return <ContactPage />;
    case '/cart':
      return <CartPage />;
    case '/checkout':
      return <CheckoutPage />;
    case '/order-confirmed':
      return <OrderConfirmedPage />;
    case '/auth':
      return <AuthPage />;
    case '/account':
      return <AccountPage />;
    case '/admin':
      return <AdminDashboardPage />;
    default:
      return <HomePage introDone={introDone} />;
  }
};

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F7F4] px-4 py-20">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#E7E5DF] p-10 text-center space-y-4">
            <h1 className="font-display text-3xl font-bold uppercase text-[#080808]">
              Something Went Wrong
            </h1>
            <p className="text-sm text-[#5C5A55]">
              Please reload the page or return home to continue ordering.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.hash = '#/';
              }}
              className="px-6 h-11 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Back To Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [introDone, setIntroDone] = React.useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  });

  return (
    <AppProvider>
      <IntroSplash onComplete={() => setIntroDone(true)} />
      <Layout>
        <ErrorBoundary>
          <PageRouter introDone={introDone} />
        </ErrorBoundary>
      </Layout>
    </AppProvider>
  );
}
