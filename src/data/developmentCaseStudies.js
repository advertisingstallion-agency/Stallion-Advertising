import talkFrenchLogo from "../assets/STALLION ADVERTISING case studies/Talk French Canada/logo.svg";
import sosHouseLogo from "../assets/STALLION ADVERTISING case studies/sos house /WhatsApp Image 2026-08-19 at 10.06.31.jpeg";
import artePiedraLogo from "../assets/STALLION ADVERTISING case studies/arte piedra/logo.png";
import anissaCosmeticsLogo from "../assets/STALLION ADVERTISING case studies/anissa cos/logo.png";
import stallionLogo from "../assets/STALLION ADVERTISING case studies/stallion/logo.png";
import maisonOriaLogo from "../assets/STALLION ADVERTISING case studies/maison oria/logo.png";
import maisonFurnitureLogo from "../assets/STALLION ADVERTISING case studies/maison furniture/logo.png";

const devCaseStudies = [
  {
    logo: maisonOriaLogo,
    fiche: [
      { label: "Type", value: "Online Store" },
      { label: "Sector", value: "Luxury leather goods" },
      { label: "Market", value: "International" },
      { label: "Built", value: "Collections, product discovery, cart & wishlist" },
    ],
    tags: ["Online Store", "E-commerce", "Luxury Brand"],
    title: "Maison Oria",
    dek: "A handcrafted leather-bag storefront shaped like a luxury editorial experience",
    paragraphs: [
      "Maison Oria is a premium leather-bag e-commerce experience built around craftsmanship, intentional design, and a clear seasonal collection story.",
      "The storefront combines collection browsing, product detail pages, wishlist and cart flows, customer reviews, an artisan story, trust signals, and a focused seasonal offer to move visitors from inspiration to purchase.",
    ],
    link: "https://e-com-bags.vercel.app/",
  },
  {
    logo: maisonFurnitureLogo,
    fiche: [
      { label: "Type", value: "Online Store" },
      { label: "Sector", value: "Luxury furniture" },
      { label: "Market", value: "International" },
      { label: "Built", value: "Product catalog, categories, wishlist & cart" },
    ],
    tags: ["Online Store", "E-commerce", "Product Catalog"],
    title: "Maison Furniture",
    dek: "A refined furniture storefront connecting product discovery with editorial storytelling",
    paragraphs: [
      "Maison is a premium furniture commerce experience for curated drops and timeless home pieces, balancing product browsing with a strong visual identity.",
      "The site includes living-room, bedroom, kitchen, and office categories, product stories, curated collections, testimonials, wishlist and cart flows, and a contact section designed to support high-consideration purchases.",
    ],
    link: "https://e-commerce-furniture-gilt.vercel.app/",
  },
  {
    logo: sosHouseLogo,
    fiche: [
      { label: "Type", value: "Static Website" },
      { label: "Sector", value: "Home repair & maintenance" },
      { label: "Market", value: "Luxembourg" },
      {
        label: "Built",
        value: "3-step quote funnel, service pages, blog",
      },
    ],
    tags: ["Static Website", "Lead Generation", "SEO"],
    title: "SOSHouse",
    dek: "A home services platform built to convert visitors into quote requests",
    paragraphs: [
      "SOSHouse is a home repair and maintenance service platform built for the Luxembourg market, covering masonry, locksmithing, carpentry, and heating services.",
      "The site is structured around a lead-generation funnel: a service showcase, a 3-step quote request form (contact info → service selection → project details), a pricing/transparency section highlighting time-based billing with no hidden fees, and a testimonials block to build trust.",
      "It supports 24/7 emergency contact via phone and email, with dedicated pages for each service category and a blog for content and SEO, built with a clean, mobile-responsive layout focused on converting visitors into quote requests.",
    ],
    link: "https://www.sos-house.com/fr",
  },
  {
    logo: artePiedraLogo,
    fiche: [
      { label: "Type", value: "Online Store" },
      { label: "Sector", value: "Marble & zellige craftsmanship" },
      { label: "Market", value: "Spain / Morocco" },
      {
        label: "Built",
        value: "French-localized Next.js editorial storefront",
      },
    ],
    tags: ["Online Store", "Next.js", "Brand Site"],
    title: "Arte Piedra",
    dek: "Heritage over haste: a slow, artisanal brand site for a marble and zellige studio",
    paragraphs: [
      'Arte Piedra is a premium brand site for a marble and hand-crafted Moroccan zellige studio, operating out of Spain since 2014. The design leans into a slow, artisanal positioning ("Heritage over haste") with a philosophy section on craftsmanship, honest materials, and timeless pattern-making.',
      'It features a curated collections showcase (Marble, Large Formats, Zellij, Mosaics, Finishes & Textures), a "Material & Craftsmanship" section walking through the making process with full-bleed imagery, and a newsletter signup for design inspiration content.',
      "Built as a fully French-localized Next.js site with a minimal, editorial layout, large hero imagery, generous whitespace, and refined typography that matches the luxury materials category.",
    ],
    link: "https://arte-piedra.vercel.app/",
  },
  {
    logo: anissaCosmeticsLogo,
    fiche: [
      { label: "Type", value: "Online Store" },
      { label: "Sector", value: "Luxury skincare e-commerce" },
      { label: "Market", value: "Casablanca / Marrakech, Morocco" },
      {
        label: "Built",
        value: "Video hero, cart & wishlist, ISO-certified trust badges",
      },
    ],
    tags: ["Online Store", "E-commerce", "DTC"],
    title: "Anissa Cosmetics",
    dek: "A quiet-luxury skincare storefront built on trust and social proof",
    paragraphs: [
      "Anissa Cosmetics is a quiet-luxury skincare e-commerce brand formulated in Morocco, built by a Moroccan-Belgian founding team around three core routines: anti-aging, brightening, and anti-blemish.",
      "The site is a full storefront with a video hero, scrolling trust badges (clean formulas, natural ingredients, made in Morocco, cruelty-free), category shopping, a gift-with-purchase mechanic on bundle packs, and before/after result sections for each product line.",
      "Trust is heavily built into the layout: ISO 22716 pharmaceutical certification with a downloadable certificate, a 4.8/5 review aggregate across 35K ratings, and 9 embedded video testimonials from verified customers, alongside a full cart/wishlist system and newsletter signup.",
    ],
    link: "https://www.anissacosmetics.com/",
  },
  {
    logo: stallionLogo,
    fiche: [
      { label: "Type", value: "CRM" },
      { label: "Sector", value: "Internal sales & delivery platform" },
      { label: "Stack", value: "Next.js + Laravel" },
      {
        label: "Built",
        value:
          "Ad attribution, pipeline tracking, margin & close-rate dashboards",
      },
    ],
    tags: ["CRM", "Next.js", "Laravel"],
    title: "Stallion CRM",
    dek: "The system running Stallion Advertising's own client acquisition funnel",
    paragraphs: [
      "Stallion CRM is a custom-built sales and delivery platform designed to run Stallion Advertising's full client acquisition funnel, from the moment a lead clicks a paid ad to the day their project is delivered.",
      "Built with Next.js and Laravel, the system replaces scattered spreadsheets and manual tracking with a single pipeline that captures ad attribution automatically, qualifies leads through a progressive multi-step intake form, and tracks every stage of the sales process: consultation booking, MVP scoping, closing calls, and final delivery.",
      "The CRM supports two distinct deal tracks (low-ticket builds and high-ticket engagements) within one unified dashboard, surfacing cost per lead, cost of acquisition, close rates by rep, gross margin per project, and conversion rates segmented by market and community.",
    ],
    link: "https://stallion-crm-swart.vercel.app/login",
  },
  {
    logo: talkFrenchLogo,
    fiche: [
      { label: "Type", value: "Platform" },
      { label: "Sector", value: "Ed-tech / exam preparation" },
      { label: "Market", value: "Canada-bound, bilingual (EN/FR)" },
      {
        label: "Built",
        value: "Mock tests, oral simulations, tiered pricing, PayPal checkout",
      },
    ],
    tags: ["Platform", "SaaS", "Ed-tech"],
    title: "Talk French Canada",
    dek: "A conversion-focused course platform for TEF/TCF Canada exam prep",
    paragraphs: [
      "Talk French Canada is an ed-tech platform helping candidates prepare for the TEF Canada and TCF Canada language exams, required tests for Canadian immigration and CRS score boosts.",
      "The platform is structured around the exam's four core modules: listening/reading comprehension (mock tests), written expression, and oral expression, each with dedicated courses and expert-corrected feedback, backed by a library of 1000+ practice texts and listening exercises, progress tracking, and live oral simulation sessions.",
      'Social proof is built in throughout: 15K+ students trained, a 95% success rate, testimonials, and "trusted by" logos (Alliance Française, DELF DALF). Built as a conversion-focused SaaS/course platform for the Canadian PR-seeker niche.',
    ],
    link: "https://talkfrenchcanada.co/",
  },
  {
    logo: sosHouseLogo,
    fiche: [
      { label: "Type", value: "Mobile App / Platform" },
      { label: "Sector", value: "Home-services marketplace" },
      { label: "Market", value: "Casablanca, Morocco" },
      {
        label: "Built",
        value: "Next.js + Laravel + PostgreSQL/PostGIS, eligibility engine",
      },
    ],
    tags: ["Mobile App", "Marketplace", "Next.js"],
    title: "SOS House: Casablanca Marketplace",
    dek: "An eligibility engine that reconciles an informal artisan economy with formal invoicing",
    paragraphs: [
      "SOS House is a home-services marketplace platform built for the Casablanca market, connecting households and businesses with verified local artisans across plumbing, electrical, locksmith, cleaning, painting, and related trades.",
      "The core technical challenge was designing an eligibility engine that reconciles Morocco's largely informal artisan economy with the invoicing requirements of professional clients: providers are classified into three verification tiers, and the system strictly enforces that a client's invoice requirement determines which providers can even see or respond to their request.",
      "Built on Next.js and Laravel with a PostgreSQL/PostGIS data layer, the platform includes a prepaid credit system for lead access, a WhatsApp-first notification pipeline, an AI-assisted mission-completion detection layer, and a full identity-verification pipeline, designed to scale from a single-city pilot toward a broader national rollout.",
    ],
    link: "https://so-s-house-platform-phi.vercel.app/",
  },
  {
    logo: stallionLogo,
    fiche: [
      { label: "Type", value: "SaaS" },
      { label: "Sector", value: "Internal agency operations" },
      {
        label: "Built",
        value: "Dashboard, Kanban tasks, Finance, context-aware AI Copilot",
      },
      { label: "Access", value: "Role-based: Admin, Sales, Dev, Client" },
    ],
    tags: ["SaaS", "Internal Tool", "AI"],
    title: "Stallion OS",
    dek: "The internal operating system running Stallion Advertising",
    paragraphs: [
      "Stallion OS is a full internal operating system for running Stallion Advertising, built as a dark-themed, dense-data dashboard with a persistent sidebar and a context-aware AI Copilot panel on every screen.",
      "Core modules include Dashboard (revenue, active clients, KPIs), Users (role-based directory), Projects, Tasks (a kanban board), Finance (revenue by financial year, payment recording), Services, Meetings, Departments, and Chat.",
      "The standout feature is the AI Copilot sidebar, which is context-aware per module: it recognizes which section the user is viewing and offers assistance tied to that specific screen, with role-based permissions (Admin/Sales/Dev/Client) baked into the login flow itself.",
    ],
    link: "https://stallion-os-app.vercel.app/signin#chat",
  },
];

export default devCaseStudies;
