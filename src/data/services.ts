export type Service = {
  slug: string
  name: string
  shortName: string
  title: string
  description: string
  image: string
  alt: string
  features: string[]
}

export const services: Service[] = [
  {
    slug: "website-design-kenya",
    name: "Websites & Platforms",
    shortName: "Websites",
    title: "Websites",
    description:
      "Fast, modern sites for any business: corporate, portfolio, booking, directories. Designed from scratch, delivered with SEO ready from day one.",
    image: "https://kendesigners.com/work/good-morning-babyshop.webp",
    alt: "Good Morning Baby Shop website designed by Ken Designers, with pink and navy branding, shop-by-category circles and featured products priced in KSh",
    features: [
      "Custom UI/UX design, no templates",
      "WordPress or Next.js, chosen per project",
      "Responsive and fast on Kenyan networks",
      "Domain, hosting and email configured",
    ],
  },
  {
    slug: "ecommerce-website-development-kenya",
    name: "Online Stores",
    shortName: "Ecommerce",
    title: "Ecommerce",
    description:
      "Stores built for how Kenyans buy: M-Pesa STK push at checkout, KES pricing, county delivery zones and KRA eTIMS-ready invoicing.",
    image: "https://kendesigners.com/work/jinsoko.webp",
    alt: "Jinsoko wholesale ecommerce platform built by Ken Designers",
    features: [
      "WooCommerce and custom store builds",
      "M-Pesa Daraja integration, tested with real transactions",
      "Wholesale pricing and minimum-order logic",
      "Delivery zones and cash-on-delivery rules",
    ],
  },
  {
    slug: "mobile-app-development-kenya",
    name: "Android & iOS Apps",
    shortName: "Mobile Apps",
    title: "Mobile Apps",
    description:
      "Customer, delivery and field-team apps that share one backend with your website and systems, with M-Pesa payments built in.",
    image: "https://kendesigners.com/services/mobile-apps.webp",
    alt: "Three mobile app screens for an AI meal and calorie tracker: onboarding, camera food scan with nutrition breakdown, and meal discovery",
    features: [
      "Cross-platform apps for Google Play and the App Store",
      "In-app M-Pesa STK push payments",
      "Offline-first for patchy networks",
      "Admin dashboard, push notifications and SMS",
    ],
  },
  {
    slug: "pos-system-kenya",
    name: "Point of Sale",
    shortName: "POS Systems",
    title: "POS Systems",
    description:
      "POS for shops, restaurants and pharmacies that reconciles every M-Pesa payment, controls stock across branches and syncs with your online store.",
    image: "https://kendesigners.com/work/goodmorning-pos-1.webp",
    alt: "Good Morning Baby Shop POS built by Ken Designers: the till with product tiles showing stock levels and a basket totalling KSh 1,850",
    features: [
      "Fast checkout with barcode and receipt printing",
      "Automatic M-Pesa till and paybill reconciliation",
      "Stock control, suppliers and branch transfers",
      "Works offline, eTIMS-ready receipts",
    ],
  },
  {
    slug: "custom-software-development-kenya",
    name: "Custom Software & CMS",
    shortName: "CMS & Software",
    title: "CMS & Software",
    description:
      "When off-the-shelf does not fit: management systems, content management systems, portals, dashboards and integrations built around your business.",
    image: "https://kendesigners.com/services/cms-software.webp",
    alt: "Content management system dashboard with page views, active users, content performance charts and team activity",
    features: [
      "Management systems and client portals",
      "WordPress, headless and custom CMS",
      "M-Pesa, eTIMS, SMS and API integrations",
      "Claude-powered AI features scoped to real problems",
    ],
  },
  {
    slug: "seo-services-kenya",
    name: "Search & Visibility",
    shortName: "SEO",
    title: "SEO & AI",
    description:
      "Content architecture, local SEO and structured data tuned to East African search intent, so customers find you on Google, Maps and AI assistants first.",
    image: "https://kendesigners.com/services/seo.webp",
    alt: "Laptop showing an SEO landing page with a rising growth curve from start to engage, marketing and benefits",
    features: [
      "Technical SEO and Core Web Vitals",
      "Local search and Google Business Profile",
      "Structured data on every page",
      "AI search visibility and authority building",
    ],
  },
]
