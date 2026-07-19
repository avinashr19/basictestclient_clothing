export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  primaryCta: string;
  secondaryCta: string;
  offer?: string;
  textColor?: string;
  textPositionX?: "left" | "center" | "right";
  textPositionY?: "top" | "center" | "bottom";
  titleSize?: number;
  descriptionSize?: number;
}
export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  galleryUrls?: string[];
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
  tag?: string;
  featured?: boolean;
}
export interface Testimonial {
  name: string;
  review: string;
  rating: number;
  photoUrl: string;
}
export interface Location {
  name: string;
  address: string;
  phone: string;
  hours: string;
  imageUrl: string;
  mapUrl?: string;
}
export interface WebsiteData {
  business: {
    name: string;
    logoText: string;
    logoUrl?: string;
    tagline: string;
    announcement: string;
  };
  settings: {
    primaryColor: string;
    accentColor: string;
    surfaceColor: string;
    textColor: string;
    bodyFontSize?: number;
    headingScale?: number;
    headingFont?: string;
    heroImageWidth?: number;
    heroImageHeight?: number;
    aboutImageHeight?: number;
    productImageHeight?: number;
    logoWidth?: number;
    logoHeight?: number;
    faviconUrl?: string;
    buttonStyle?: "rounded" | "square";
    loadingAnimation?: "pulse" | "spinner" | "dots" | "none";
    menuWhatsappMessage?: string;
    smoothScroll?: boolean;
    menuEffect?:
      | "smooth"
      | "fade"
      | "zoom"
      | "slide-left"
      | "slide-right"
      | "blur"
      | "float"
      | "tilt"
      | "pulse"
      | "dramatic";
    effectsLevel?:
      | "off"
      | "fade"
      | "zoom"
      | "slide-left"
      | "slide-right"
      | "blur"
      | "float"
      | "tilt"
      | "pulse"
      | "glow"
      | "dramatic";
    navColor?: string;
    navOpacity?: number;
    announcementColor?: string;
    heroSlideDuration?: number;
    homeTextColor?: string;
    homeTextSize?: number;
    aboutTextColor?: string;
    aboutTextSize?: number;
    shopTextColor?: string;
    shopTextSize?: number;
    storesTextColor?: string;
    storesTextSize?: number;
    contactTextColor?: string;
    contactTextSize?: number;
  };
  hero: HeroSlide[];
  about: {
    eyebrow: string;
    title: string;
    copy: string;
    imageUrl: string;
    statistics: { value: string; label: string }[];
    statisticsTitle?: string;
  };
  categories: { name: string; imageUrl: string }[];
  products: Product[];
  trustPoints: { title: string; copy: string }[];
  lookbook: { imageUrl: string; title: string }[];
  testimonials: Testimonial[];
  locations: Location[];
  contact: {
    email: string;
    whatsapp: string;
    instagram: string;
    facebook: string;
    storeHours?: string;
  };
  footer: { description: string; newsletterTitle: string };
  pages?: {
    shopEyebrow?: string;
    shopTitle?: string;
    shopDescription?: string;
    reviewsEyebrow?: string;
    reviewsTitle?: string;
    reviewsDescription?: string;
    storesEyebrow?: string;
    storesTitle?: string;
    storesDescription?: string;
    contactEyebrow?: string;
    contactTitle?: string;
    contactDescription?: string;
  };
}
