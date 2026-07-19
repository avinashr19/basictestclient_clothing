import type { WebsiteData } from "./types";

export const sampleWebsiteData: WebsiteData = {
  business: {
    name: "Luma Atelier",
    logoText: "LA",
    tagline: "Considered pieces for everyday rituals.",
    announcement: "Complimentary shipping on orders over $150",
  },
  settings: {
    primaryColor: "#5b3fd8",
    accentColor: "#e6e1ff",
    surfaceColor: "#f8f7f4",
    textColor: "#202020",
    announcementColor: "#5b3fd8",
    heroSlideDuration: 5,
  },
  hero: [
    {
      eyebrow: "New season",
      title: "Style that moves with you.",
      description:
        "Modern fits, breathable fabrics, and pieces made for real life.",
      imageUrl:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85",
      primaryCta: "Shop featured",
      secondaryCta: "Explore lookbook",
      offer: "Limited offer · 20% off selected styles",
    },
    {
      eyebrow: "The summer edit",
      title: "Pieces that feel like you.",
      description:
        "Elevated essentials, responsibly made for the way you live now.",
      imageUrl:
        "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1800&q=85",
      primaryCta: "Shop new arrivals",
      secondaryCta: "View collection",
    },
  ],
  about: {
    eyebrow: "OUR STORY",
    title: "Crafted for your everyday.",
    copy: "Luma Atelier began with a simple idea: clothing should feel good, look considered, and live beautifully with you. We pair timeless silhouettes with fabrics chosen to be worn on repeat.",
    imageUrl:
      "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&w=1100&q=85",
    statistics: [
      { value: "4.9★", label: "Customer rating" },
      { value: "100+", label: "Verified reviews" },
      { value: "12k+", label: "Pieces loved" },
    ],
  },
  categories: [
    {
      name: "Denim",
      imageUrl:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Shirts",
      imageUrl:
        "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Footwear",
      imageUrl:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Accessories",
      imageUrl:
        "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=700&q=80",
    },
  ],
  products: [
    {
      id: "1",
      name: "The Straight Jean",
      price: "2499",
      category: "Denim",
      description: "Comfort stretch denim with a relaxed, tailored fit.",
      sizes: ["28", "30", "32", "34"],
      colors: ["Indigo", "Washed black"],
      imageUrl:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
      galleryUrls: [
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85",
      ],
      tag: "Bestseller",
      featured: true,
    },
    {
      id: "2",
      name: "The Linen Shirt",
      price: "1899",
      category: "Shirts",
      description: "Lightweight linen, cut for easy summer days.",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Oat", "White", "Navy"],
      imageUrl:
        "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=700&q=80",
      galleryUrls: [
        "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=85",
      ],
      tag: "New",
      featured: true,
    },
    {
      id: "3",
      name: "Weekend Canvas",
      price: "3299",
      category: "Footwear",
      description: "Premium canvas with a soft, supportive sole.",
      sizes: ["UK 6", "UK 7", "UK 8", "UK 9"],
      colors: ["Natural", "Black"],
      imageUrl:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
      tag: "Popular",
      featured: true,
    },
    {
      id: "4",
      name: "The Utility Tote",
      price: "1599",
      category: "Accessories",
      description: "Everyday carry, made from durable cotton canvas.",
      sizes: ["One size"],
      colors: ["Natural", "Olive"],
      imageUrl:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
      tag: "Limited",
    },
    {
      id: "5", name: "Studio Overshirt", price: "2799", category: "Shirts",
      description: "A structured overshirt with a soft brushed finish.", sizes: ["S", "M", "L", "XL"], colors: ["Olive", "Stone"],
      imageUrl: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&w=1000&q=85"], tag: "New", featured: true,
    },
    {
      id: "6", name: "Relaxed Pleat Trouser", price: "2999", category: "Trousers",
      description: "Lightweight tailored trousers for workdays and weekends.", sizes: ["28", "30", "32", "34", "36"], colors: ["Charcoal", "Sand"],
      imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1506629905607-d405b7a30db1?auto=format&fit=crop&w=1000&q=85"], tag: "Bestseller",
    },
    {
      id: "7", name: "Everyday Crew Tee", price: "999", category: "Tees",
      description: "Heavyweight cotton jersey with an easy, clean neckline.", sizes: ["S", "M", "L", "XL", "XXL"], colors: ["White", "Black", "Clay"],
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1000&q=85"],
    },
    {
      id: "8", name: "Field Jacket", price: "4999", category: "Outerwear",
      description: "Weather-ready cotton twill, designed with practical pocketing.", sizes: ["S", "M", "L", "XL"], colors: ["Navy", "Khaki"],
      imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85"], tag: "New",
    },
    {
      id: "9", name: "Court Leather Sneaker", price: "4499", category: "Footwear",
      description: "Minimal leather sneakers with a cushioned all-day sole.", sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], colors: ["White", "Tan"],
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85"],
    },
    {
      id: "10", name: "Merino Rib Knit", price: "3599", category: "Knitwear",
      description: "Fine merino wool in a close, breathable rib knit.", sizes: ["S", "M", "L", "XL"], colors: ["Oat", "Burgundy"],
      imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=85"],
    },
    {
      id: "11", name: "Canvas Weekender", price: "2199", category: "Accessories",
      description: "A durable, roomy carry-all for two-day escapes.", sizes: ["One size"], colors: ["Natural", "Olive", "Black"],
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85"], tag: "Limited",
    },
    {
      id: "12", name: "Selvedge Denim Jacket", price: "4299", category: "Denim",
      description: "A classic trucker silhouette in substantial indigo selvedge.", sizes: ["S", "M", "L", "XL"], colors: ["Indigo", "Washed black"],
      imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=700&q=80",
      galleryUrls: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=85"], featured: true,
    },
  ],
  pages: {
    shopEyebrow: "PRODUCT WORKBENCH",
    shopTitle: "View products",
    shopDescription: "Explore the latest pieces from our collection.",
    reviewsEyebrow: "WHAT CUSTOMERS SAY",
    reviewsTitle: "Made for real life.",
    reviewsDescription: "Stories from our community.",
    storesEyebrow: "SHOWROOMS",
    storesTitle: "Visit our stores.",
    storesDescription: "Find the showroom closest to you.",
    contactEyebrow: "CONTACT",
    contactTitle: "Digital coordinates.",
    contactDescription:
      "For styling support, store enquiries, and everything in between.",
  },
  trustPoints: [
    {
      title: "Thoughtfully made",
      copy: "Materials selected for comfort and longevity.",
    },
    {
      title: "Easy shopping",
      copy: "Local pickup, simple exchanges, helpful support.",
    },
    { title: "Made to last", copy: "Timeless shapes over passing trends." },
  ],
  lookbook: [
    {
      title: "Soft tailoring",
      imageUrl:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "City weekends",
      imageUrl:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Everyday denim",
      imageUrl:
        "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    },
  ],
  testimonials: [
    {
      name: "Maya Kapoor",
      rating: 5,
      review:
        "The fabric feels beautiful and the fit is exactly what I hoped for. My new everyday favourite.",
      photoUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Naina Rao",
      rating: 5,
      review:
        "Easy to order, thoughtful service, and pieces that work with everything in my wardrobe.",
      photoUrl:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80",
    },
  ],
  locations: [
    {
      name: "Luma Atelier · Indiranagar",
      address: "100 Feet Road, Indiranagar, Bengaluru",
      phone: "+91 98765 43210",
      hours: "Open daily · 10 AM – 8 PM",
      imageUrl:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
      mapUrl:
        "https://www.google.com/maps?q=Indiranagar%20Bengaluru&output=embed",
    },
    {
      name: "Luma Atelier · Jubilee Hills",
      address: "Road No. 36, Jubilee Hills, Hyderabad",
      phone: "+91 98765 43210",
      hours: "Open daily · 10 AM – 8 PM",
      imageUrl:
        "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
      mapUrl:
        "https://www.google.com/maps?q=Jubilee%20Hills%20Hyderabad&output=embed",
    },
  ],
  contact: {
    email: "hello@lumaatelier.com",
    whatsapp: "+91 98765 43210",
    instagram: "@luma.atelier",
    facebook: "Luma Atelier",
  },
  footer: {
    description:
      "Thoughtful clothes for everyday rituals. Visit our studio or shop with us online.",
    newsletterTitle: "New drops, quietly delivered.",
  },
};
