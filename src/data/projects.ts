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
    title: "MarkEc — Plataforma E-commerce + Admin Multi-tenant",
    client: "MarkEc / CIEM",
    image: "/banner1.png",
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
    image: "/banner.png",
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
    image: "/banner1.png",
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
    image: "/banner.png",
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
    image: "/banner1.png",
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
