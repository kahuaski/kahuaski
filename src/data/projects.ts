import type { Locale } from "../i18n/translations";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectCase {
  id: string;
  category: string;
  title: string;
  client: string;
  image: string;
  badge?: string;
  problem: string;
  solution: string;
  results: { metric: string; value: string }[];
  techs: string[];
  links: ProjectLink[];
}

export const portfolioProjects: ProjectCase[] = [
  {
    id: "markec",
    category: "E-commerce & SaaS Full Stack",
    title: "MerkEc — Plataforma E-commerce + Admin Multi-tenant",
    client: "MerkEc / CIEM",
    image: "/projects/markec.svg",
    badge: "Suite Full Stack",
    problem:
      "Comercios necesitaban vender en línea con catálogo rápido y, al mismo tiempo, controlar inventario, órdenes, pagos, notas de venta y envíos desde un backoffice multi-tenant.",
    solution:
      "Arquitectura completa con 3 capas: Storefront cliente en Next.js (catálogo, carrito, checkout e historial), Panel Admin multi-tenant con dashboard Bento, heatmap e integración logística (Jetby), y Backend dedicado.",
    results: [
      { metric: "Arquitectura", value: "3 módulos" },
      { metric: "Operación", value: "Multi-tenant" },
      { metric: "Logística", value: "API Jetby" },
    ],
    techs: ["Next.js", "React", "TypeScript", "Backend API", "Tailwind CSS", "Vercel"],
    links: [
      { label: "Ver Tienda Cliente", href: "https://e-commerce-ciem.vercel.app", external: true },
      { label: "Ver Panel Admin", href: "https://virtual-front.vercel.app", external: true },
      { label: "Probar Demo", href: "#demos", external: false },
    ],
  },
  {
    id: "tranquienvios",
    category: "Logística & Facturación",
    title: "TranquiEnvíos — Landing Comercial + App de Facturación",
    client: "TranquiEnvíos",
    image: "/projects/tranquienvios.svg",
    badge: "En producción",
    problem:
      "La gestión de envíos y emisión de facturas dependía de procesos manuales lentos y no existía una presencia comercial digital clara para captar nuevos clientes.",
    solution:
      "Suite web en dos frentes: landing comercial ultrarrápida en Astro para captación y aplicación web en Next.js para gestión de facturas, acciones rápidas y operación diaria.",
    results: [
      { metric: "Landing comercial", value: "Astro SSR/Static" },
      { metric: "App operativa", value: "Facturación Web" },
      { metric: "Despliegue", value: "Dominio propio" },
    ],
    techs: ["Next.js", "Astro", "TypeScript", "Tailwind CSS", "Vercel"],
    links: [
      { label: "Ver Landing", href: "https://tranquienvios.com", external: true },
      { label: "Ver App Facturación", href: "https://app.tranquienvios.com", external: true },
      { label: "Probar Demo", href: "#demos", external: false },
    ],
  },
  {
    id: "aome-electric",
    category: "Sitio Corporativo · EE.UU.",
    title: "AOME Electric LLC — Presencia Digital & Captación",
    client: "AOME Electric LLC",
    image: "/projects/aome-electric.svg",
    badge: "Cliente Internacional",
    problem:
      "Empresa de servicios eléctricos en EE.UU. necesitaba una web moderna, rápida y profesional para generar confianza y recibir solicitudes de cotización.",
    solution:
      "Sitio corporativo en Next.js con estructura clara de servicios, optimización SEO local y despliegue continuo en Vercel con dominio propio.",
    results: [
      { metric: "Mercado", value: "EE.UU." },
      { metric: "Stack", value: "Next.js + Vercel" },
      { metric: "Estado", value: "En vivo" },
    ],
    techs: ["Next.js", "React", "Tailwind CSS", "SEO", "Vercel"],
    links: [
      { label: "Visitar sitio en vivo", href: "https://www.aomeelectricllc.com", external: true },
    ],
  },
  {
    id: "radio-mushuk-kawsay",
    category: "Media & Streaming Web",
    title: "Radio Ministerial Mushuk Kawsay — Portal & Audio Online",
    client: "Radio Ministerial Mushuk Kawsay",
    image: "/projects/radio-mushuk-kawsay.svg",
    badge: "En producción",
    problem:
      "La emisora necesitaba un portal web ligero, accesible desde móvil y escritorio para escuchar la señal en vivo y compartir su programación.",
    solution:
      "Sitio estático ultrarrápido construido con Astro y Tailwind CSS, optimizado para carga instantánea y reproducción estable.",
    results: [
      { metric: "Rendimiento", value: "Carga < 1s" },
      { metric: "Acceso", value: "Móvil & Web" },
      { metric: "Estado", value: "En vivo" },
    ],
    techs: ["Astro", "Tailwind CSS", "Audio Streaming", "Vercel"],
    links: [
      { label: "Visitar sitio en vivo", href: "https://radio-ministerial-mushuk-kawsay.com", external: true },
    ],
  },
  {
    id: "fintech-scoring",
    category: "Fintech / Banking",
    title: "Plataforma de Score Crediticio y Cobranzas",
    client: "Sector Financiero",
    image: "/projects/fintech-scoring.svg",
    badge: "Sistema Enterprise",
    problem:
      "Evaluación crediticia manual (48h por solicitud) y gestión de cartera morosa en hojas de cálculo sin priorización ni reportes automáticos.",
    solution:
      "Sistema web enterprise con motor de scoring automatizado, dashboard analítico de cobranzas, reportes en JasperReports y despliegue en Cloud Run.",
    results: [
      { metric: "Tiempo evaluación", value: "48h → 3min" },
      { metric: "Recuperación cartera", value: "+28%" },
      { metric: "Reportes diarios", value: "100% auto" },
    ],
    techs: ["Java / Spring", "React", "PostgreSQL", "Oracle", "JasperReports", "Cloud Run"],
    links: [
      { label: "Probar Demo Fintech", href: "#demos", external: false },
    ],
  },
];

export const portfolioProjectsEn: ProjectCase[] = [
  {
    id: "markec",
    category: "E-commerce & Multi-tenant SaaS",
    title: "MerkEc — E-commerce Platform + Multi-tenant Admin",
    client: "MerkEc / CIEM",
    image: "/projects/markec.svg",
    badge: "Full-Stack Suite",
    problem:
      "Merchants needed a fast online storefront while managing inventory, orders, payments, sales notes, and deliveries from a single multi-tenant backoffice.",
    solution:
      "Three-layer architecture: Next.js customer storefront (catalog, cart, checkout, order history), multi-tenant Admin Panel with Bento dashboard, sales heatmap & Jetby logistics API, plus a dedicated Backend.",
    results: [
      { metric: "Architecture", value: "3 modules" },
      { metric: "Operations", value: "Multi-tenant" },
      { metric: "Logistics", value: "Jetby API" },
    ],
    techs: ["Next.js", "React", "TypeScript", "Backend API", "Tailwind CSS", "Vercel"],
    links: [
      { label: "View Storefront", href: "https://e-commerce-ciem.vercel.app", external: true },
      { label: "View Admin Panel", href: "https://virtual-front.vercel.app", external: true },
      { label: "Try Demo", href: "#demos", external: false },
    ],
  },
  {
    id: "tranquienvios",
    category: "Logistics & Invoicing",
    title: "TranquiEnvíos — Commercial Landing + Invoicing App",
    client: "TranquiEnvíos",
    image: "/projects/tranquienvios.svg",
    badge: "In Production",
    problem:
      "Shipment tracking and electronic invoicing relied on slow manual workflows, with no clear digital presence to capture new B2B/B2C leads.",
    solution:
      "Two-front web suite: an ultra-fast Astro commercial landing page for lead generation and a Next.js web app for daily invoicing, quick actions, and shipment operations.",
    results: [
      { metric: "Commercial Landing", value: "Astro Static" },
      { metric: "Operations App", value: "Web Invoicing" },
      { metric: "Deployment", value: "Custom Domain" },
    ],
    techs: ["Next.js", "Astro", "TypeScript", "Tailwind CSS", "Vercel"],
    links: [
      { label: "View Landing", href: "https://tranquienvios.com", external: true },
      { label: "View Invoicing App", href: "https://app.tranquienvios.com", external: true },
      { label: "Try Demo", href: "#demos", external: false },
    ],
  },
  {
    id: "aome-electric",
    category: "Corporate Website · USA",
    title: "AOME Electric LLC — Digital Presence & Lead Gen",
    client: "AOME Electric LLC",
    image: "/projects/aome-electric.svg",
    badge: "US Client",
    problem:
      "A US electrical services company needed a modern, high-trust, fast corporate site to showcase commercial/residential work and capture quote requests.",
    solution:
      "Corporate Next.js website with clear service architecture, local SEO optimization, and continuous deployment on Vercel with custom domain.",
    results: [
      { metric: "Market", value: "United States" },
      { metric: "Stack", value: "Next.js + Vercel" },
      { metric: "Status", value: "Live" },
    ],
    techs: ["Next.js", "React", "Tailwind CSS", "Local SEO", "Vercel"],
    links: [
      { label: "Visit Live Site", href: "https://www.aomeelectricllc.com", external: true },
    ],
  },
  {
    id: "radio-mushuk-kawsay",
    category: "Media & Web Streaming",
    title: "Radio Ministerial Mushuk Kawsay — Live Audio Portal",
    client: "Radio Ministerial Mushuk Kawsay",
    image: "/projects/radio-mushuk-kawsay.svg",
    badge: "In Production",
    problem:
      "The station needed a lightweight, accessible web portal for mobile and desktop listeners to tune into the live broadcast and view daily programming.",
    solution:
      "Ultra-fast static portal built with Astro and Tailwind CSS, engineered for instant loading and stable audio playback.",
    results: [
      { metric: "Performance", value: "< 1s Load" },
      { metric: "Access", value: "Mobile & Web" },
      { metric: "Status", value: "Live" },
    ],
    techs: ["Astro", "Tailwind CSS", "Audio Streaming", "Vercel"],
    links: [
      { label: "Visit Live Site", href: "https://radio-ministerial-mushuk-kawsay.com", external: true },
    ],
  },
  {
    id: "fintech-scoring",
    category: "Fintech / Banking",
    title: "Credit Scoring & Collections Analytics Platform",
    client: "Financial Sector",
    image: "/projects/fintech-scoring.svg",
    badge: "Enterprise System",
    problem:
      "Manual credit underwriting took 48 hours per application, and overdue portfolio collections were tracked in spreadsheets with no prioritization or automated reporting.",
    solution:
      "Enterprise web platform featuring an automated credit scoring engine, collections analytics dashboard, automated JasperReports, and Google Cloud Run deployment.",
    results: [
      { metric: "Underwriting Time", value: "48h → 3min" },
      { metric: "Portfolio Recovery", value: "+28%" },
      { metric: "Daily Reports", value: "100% Auto" },
    ],
    techs: ["Java / Spring", "React", "PostgreSQL", "Oracle", "JasperReports", "Cloud Run"],
    links: [
      { label: "Try Fintech Demo", href: "#demos", external: false },
    ],
  },
];

export function getProjects(lang: Locale): ProjectCase[] {
  return lang === "en" ? portfolioProjectsEn : portfolioProjects;
}
