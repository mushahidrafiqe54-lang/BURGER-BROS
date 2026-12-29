export type OrderStatus =
  | 'Pending'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'Cash on Delivery' | 'Card on Delivery';

export type FlavourProfile =
  | 'Classic'
  | 'Smoky BBQ'
  | 'Spicy'
  | 'Cheesy'
  | 'Crispy'
  | 'Sweet';

export interface SizeOption {
  label: string;
  priceDelta: number;
}

export interface AddonOption {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  imagePosition?: string;
  gallery?: string[];
  ingredients: string[];
  flavour: FlavourProfile;
  prepTime: string;
  calories: number;
  isBestseller?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  sizes?: SizeOption[];
  addons?: AddonOption[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  itemCount?: number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  imagePosition?: string;
  unitPrice: number;
  quantity: number;
  selectedSize?: string;
  selectedAddons: string[];
  specialNote?: string;
}

export interface Address {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  instructions?: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'customer' | 'admin';
  joinedAt: string;
  addresses: Address[];
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedSize?: string;
  selectedAddons?: string[];
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  postalCode: string;
  instructions?: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Food News' | 'Recipes' | 'Restaurant Updates' | 'Behind the Grill';
  excerpt: string;
  content: string[];
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface Outlet {
  id: string;
  name: string;
  area: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  mapsUrl: string;
  image: string;
  features: string[];
}

export interface CateringPackage {
  id: string;
  name: string;
  eventType: 'Party Package' | 'Corporate Events' | 'Wedding Catering' | 'Custom';
  guestsLabel: string;
  price: number;
  description: string;
  includes: string[];
  featured?: boolean;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  productName?: string;
  approved: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  active: boolean;
  description: string;
}

export type CurrencyCode = 'USD' | 'PKR';

export interface WebsiteSettings {
  brandName: string;
  announcementText: string;
  heroHeading: string;
  heroSubheading: string;
  phone: string;
  email: string;
  address: string;
  currency: string;
  pkrRate?: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
}

export interface CateringInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  packageName: string;
  notes: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Confirmed';
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'Open' | 'Resolved';
}

export interface NewsletterSub {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface RouteMatch {
  path: string;
  param?: string;
}
