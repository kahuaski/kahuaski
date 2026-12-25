export type Locale = "es" | "en";

export const ui = {
  es: {
    seo: {
      title: "Ruray Kahuaski | Ingeniería Full Stack, Cloud, AWS & AI",
      description:
        "Portafolio de ingeniería Full Stack (Latam y EE.UU.): SaaS, E-commerce, Fintech, AWS, Terraform, Kafka, agentes IA, k6, arquitectura hexagonal y SEO.",
      demosTitle: "Demo Lab Interactivo | Ruray Kahuaski",
      demosDescription:
        "Prueba demos interactivos en React de E-commerce, paneles multi-tenant de pedidos/envíos, score crediticio y dashboards Fintech.",
    },
    skipLink: "Saltar al contenido principal",
    navLabel: "Navegación principal",
    nav: {
      home: "Inicio",
      portfolio: "Portafolio",
      demos: "Demo Lab",
      services: "Servicios",
      stack: "Stack",
      contact: "Contacto",
      quote: "Cotizar",
      menuLabel: "Mostrar menú",
    },
    hero: {
      eyebrow: "Ingeniería Full Stack · Cloud/AWS · Agentes IA · Fintech",
      h1Line1: "Software Full Stack",
      h1Highlight: "a medida que escala",
      h1Line3: "tu operación y ventas",
      subtitlePre: "Diseño, programo y despliego",
      subtitleItems: [
        "plataformas SaaS & E-commerce",
        "infraestructura AWS + Terraform",
        "automatizaciones con agentes IA",
        "sistemas financieros de alta disponibilidad",
      ],
      founderNote: "Trato directo con el ingeniero que diseña, prueba y lleva tu producto a producción.",
      ctaPrimary: "Ver proyectos en producción",
      ctaSecondary: "Probar Demo Lab",
      trust1: "Clean Code · Arquitectura Hexagonal",
      trust2: "CI/CD · AWS · Terraform · QA (k6)",
      telemetryTitle: "Producción · Telemetry",
      metrics: [
        { label: "Sistemas en producción", value: "5+", detail: "Latam & EE.UU." },
        { label: "Scoring Fintech", value: "48h → 3m", detail: "Automatización real" },
        { label: "Cloud & CI/CD", value: "AWS + IaC", detail: "Terraform · Kafka · k6" },
        { label: "Rendimiento & SEO", value: "< 1.0s", detail: "Astro · Next.js · Edge" },
      ],
      activeLabel: "Activos",
    },
    portfolio: {
      eyebrow: "Portafolio",
      titleStart: "Proyectos reales",
      titleHighlight: "en producción",
      subtitle:
        "Plataformas e-commerce, paneles SaaS multi-tenant, sitios internacionales y sistemas financieros construidos de principio a fin.",
      problem: "Problema",
      solution: "Solución",
      results: "Resultados & Arquitectura",
    },
    demos: {
      eyebrow: "Demo Lab",
      titleStart: "Toca, prueba,",
      titleHighlight: "convéncete",
      subtitle:
        "Interactúa con módulos reales inspirados en nuestras plataformas de E-commerce (MerkEc), Facturación/Envíos y Fintech.",
      openDedicated: "Abrir vista dedicada de Demo Lab",
      pageTitleStart: "Demos interactivos",
      pageTitleHighlight: "Full Stack",
      pageSubtitle:
        "Explora módulos funcionales inspirados en despliegues reales: MerkEc (E-commerce + Admin Multi-tenant), TranquiEnvíos y sistemas Fintech.",
    },
    services: {
      eyebrow: "Servicios",
      titleStart: "Ingeniería end-to-end para",
      titleHighlight: "escalar sin fricción",
      subtitle:
        "Desde planificación Scrum y arquitectura hexagonal hasta despliegues continuos en AWS, pruebas con k6 e indexación SEO.",
      mostRequested: "Más solicitado",
      cta: "Solicitar cotización",
      items: [
        {
          icon: "code",
          title: "Sistemas Web, SaaS & E-commerce",
          subtitle: "Arquitectura Hexagonal & Clean Code",
          description:
            "Plataformas completas con Diseño Atómico, paneles multi-tenant, facturación/envíos y sistemas Fintech construidos con pruebas unitarias y alto mantenimiento.",
          features: [
            "Next.js / React + Diseño Atómico",
            "Java/Spring, Node.js, Python & Kafka",
            "Arquitectura Hexagonal & Clean Code",
            "Pruebas unitarias y carga con k6",
          ],
          featured: true,
        },
        {
          icon: "cloud",
          title: "Cloud, DevOps, AWS & Agentes IA",
          subtitle: "CI/CD · Terraform · Automatización",
          description:
            "Infraestructura como código en AWS/GCP, pipelines de despliegue continuo, mensajería distribuida con Kafka y flujos automatizados con agentes de IA.",
          features: [
            "AWS, Terraform (IaC) y Docker",
            "Despliegues continuos (CI/CD)",
            "Automatizaciones con agentes IA",
            "Planificación y gestión ágil Scrum",
          ],
          featured: false,
        },
        {
          icon: "rocket",
          title: "Webs de Alto Rendimiento, SEO & Mobile",
          subtitle: "Conversión, Indexación & Apps",
          description:
            "Sitios corporativos y landing pages en Astro/Next.js listos para indexar en Google y motores IA (SEO/GEO), además de apps móviles multiplataforma.",
          features: [
            "SEO técnico, JSON-LD e indexación",
            "Carga < 1s (Core Web Vitals)",
            "React Native / Flutter (iOS & Android)",
            "Integración con APIs, pagos y ERP",
          ],
          featured: false,
        },
      ],
    },
    tech: {
      eyebrow: "Stack & Metodología",
      titleStart: "Ingeniería moderna",
      titleHighlight: "en producción",
      subtitle:
        "Combinamos arquitectura limpia, infraestructura automatizada, pruebas rigurosas y gestión ágil Scrum en cada entrega.",
      groups: [
        {
          label: "Frontend & UI Systems",
          icon: "layout",
          techs: [
            { name: "Next.js / Astro", tag: "SSR · Edge" },
            { name: "React / TypeScript", tag: "Strict" },
            { name: "Tailwind CSS", tag: "Design System" },
            { name: "Diseño Atómico", tag: "UI Scale" },
            { name: "SEO Técnico & GEO", tag: "Indexing" },
          ],
        },
        {
          label: "Backend & Arquitectura",
          icon: "server",
          techs: [
            { name: "Java / Spring Boot", tag: "Enterprise" },
            { name: "Node.js / Python", tag: "APIs" },
            { name: "Arquitectura Hexagonal", tag: "Ports/Adapters" },
            { name: "Apache Kafka", tag: "Event-Driven" },
            { name: "Clean Code", tag: "SOLID" },
          ],
        },
        {
          label: "Cloud, DevOps & QA",
          icon: "cloud",
          techs: [
            { name: "AWS & Cloud Run", tag: "Cloud" },
            { name: "Terraform (IaC)", tag: "Infra" },
            { name: "CI/CD & Docker", tag: "Auto Deploy" },
            { name: "k6 Load Testing", tag: "Performance" },
            { name: "Pruebas Unitarias", tag: "TDD / QA" },
          ],
        },
        {
          label: "AI, Datos & Agilidad",
          icon: "cpu",
          techs: [
            { name: "Agentes IA & Workflows", tag: "Automation" },
            { name: "PostgreSQL / Oracle", tag: "SQL" },
            { name: "MongoDB / JasperReports", tag: "Data / BI" },
            { name: "React Native / Flutter", tag: "Mobile" },
            { name: "Scrum & Planificación", tag: "Agile" },
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      titleStart: "Respuestas claras antes de",
      titleHighlight: "empezar",
      subtitle:
        "Detalles clave sobre alcance, stack tecnológico, trabajo remoto, QA y tiempos de respuesta.",
    },
    contact: {
      eyebrow: "Contacto",
      titleStart: "¿Listo para",
      titleHighlight: "escalar",
      titleEnd: "tu negocio con software a medida?",
      subtitle:
        "Cuéntame tu proyecto y te propongo la arquitectura adecuada con planificación Scrum, tiempos y presupuesto claros.",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp directo",
      responseLabel: "Tiempo de respuesta",
      responseValue: "Menos de 24 horas hábiles",
      locationLabel: "Ubicación",
      locationValue: "Otavalo, Ecuador — Trabajo remoto para Latam y EE.UU.",
    },
    footer: {
      tagline: "Ingeniería de Software Full Stack · Cloud · AI",
      founderNote: "Trato directo con el ingeniero que diseña, programa y despliega tu sistema.",
      servicesHeading: "Servicios",
      portfolioHeading: "Portafolio",
      contactHeading: "Contacto directo",
      rights: "Todos los derechos reservados.",
      serviceLinks: [
        "SaaS & E-commerce Full Stack",
        "Cloud AWS, Terraform & CI/CD",
        "Agentes IA & Automatización",
        "SEO Técnico & Apps Móviles",
      ],
    },
    whatsapp: {
      label: "WhatsApp",
      aria: "Escribir por WhatsApp al +593 96 335 2763",
      url: "https://wa.me/593963352763?text=Hola%20Diego%2C%20vi%20tu%20portafolio%20y%20quiero%20cotizar%20un%20proyecto.",
    },
  },

  en: {
    seo: {
      title: "Ruray Kahuaski | Full-Stack Engineer — Cloud, AWS & AI",
      description:
        "US-ready Full-Stack Software Engineer (Ecuador, remote for US & Latam): SaaS, E-commerce, Fintech, AWS, Terraform, Kafka, AI Agents, k6, Hexagonal Architecture & SEO.",
      demosTitle: "Interactive Demo Lab | Ruray Kahuaski",
      demosDescription:
        "Test live React demos for E-commerce checkout, multi-tenant order/shipping dashboards, credit scoring engines, and Fintech analytics.",
    },
    skipLink: "Skip to main content",
    navLabel: "Main navigation",
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      demos: "Demo Lab",
      services: "Services",
      stack: "Stack",
      contact: "Contact",
      quote: "Get a Quote",
      menuLabel: "Toggle menu",
    },
    hero: {
      eyebrow: "Full-Stack Engineering · Cloud/AWS · AI Agents · Fintech",
      h1Line1: "Custom Full-Stack",
      h1Highlight: "software built to scale",
      h1Line3: "your operations & revenue",
      subtitlePre: "I architect, build, and deploy",
      subtitleItems: [
        "SaaS & E-commerce platforms",
        "AWS + Terraform cloud infrastructure",
        "AI agent workflow automations",
        "high-reliability Fintech systems",
      ],
      founderNote: "Direct collaboration with the senior engineer designing, testing, and shipping your product.",
      ctaPrimary: "View Production Projects",
      ctaSecondary: "Try Demo Lab",
      trust1: "Clean Code · Hexagonal Architecture",
      trust2: "CI/CD · AWS · Terraform · QA (k6)",
      telemetryTitle: "Production · Telemetry",
      metrics: [
        { label: "Live Systems", value: "5+", detail: "US & Latam" },
        { label: "Fintech Scoring", value: "48h → 3m", detail: "Real automation" },
        { label: "Cloud & CI/CD", value: "AWS + IaC", detail: "Terraform · Kafka · k6" },
        { label: "Speed & SEO", value: "< 1.0s", detail: "Astro · Next.js · Edge" },
      ],
      activeLabel: "Live",
    },
    portfolio: {
      eyebrow: "Portfolio",
      titleStart: "Real projects",
      titleHighlight: "in production",
      subtitle:
        "E-commerce platforms, multi-tenant SaaS dashboards, US corporate websites, and enterprise financial systems built end-to-end.",
      problem: "Challenge",
      solution: "Solution",
      results: "Results & Architecture",
    },
    demos: {
      eyebrow: "Demo Lab",
      titleStart: "Click, test,",
      titleHighlight: "see the craft",
      subtitle:
        "Interact with live React modules inspired by production deployments in E-commerce (MerkEc), Logistics/Invoicing, and Fintech.",
      openDedicated: "Open dedicated Demo Lab",
      pageTitleStart: "Interactive",
      pageTitleHighlight: "Full-Stack Demos",
      pageSubtitle:
        "Explore working modules inspired by real production apps: MerkEc (E-commerce + Multi-tenant Admin), TranquiEnvíos, and Fintech.",
    },
    services: {
      eyebrow: "Services",
      titleStart: "End-to-end engineering to",
      titleHighlight: "scale without friction",
      subtitle:
        "From Scrum sprint planning and Hexagonal Architecture to AWS CI/CD pipelines, k6 load testing, and technical SEO indexing.",
      mostRequested: "Most Requested",
      cta: "Request a Quote",
      items: [
        {
          icon: "code",
          title: "Web Apps, SaaS & E-commerce",
          subtitle: "Hexagonal Architecture & Clean Code",
          description:
            "End-to-end platforms using Atomic Design, multi-tenant admin panels, invoicing/logistics, and Fintech engines backed by unit tests.",
          features: [
            "Next.js / React + Atomic Design",
            "Java/Spring, Node.js, Python & Kafka",
            "Hexagonal Architecture & Clean Code",
            "Unit Testing & k6 Load Testing",
          ],
          featured: true,
        },
        {
          icon: "cloud",
          title: "Cloud, DevOps, AWS & AI Agents",
          subtitle: "CI/CD · Terraform · Automation",
          description:
            "Infrastructure as Code on AWS/GCP, zero-downtime CI/CD pipelines, event-driven Kafka messaging, and autonomous AI agent workflows.",
          features: [
            "AWS, Terraform (IaC) & Docker",
            "Continuous Deployment (CI/CD)",
            "AI Agent & Workflow Automation",
            "Scrum Planning & Agile Delivery",
          ],
          featured: false,
        },
        {
          icon: "rocket",
          title: "High-Speed Web, SEO & Mobile",
          subtitle: "Conversion, Indexing & Apps",
          description:
            "Corporate sites and landing pages in Astro/Next.js engineered for Google & AI Search indexing (SEO/GEO), plus cross-platform mobile apps.",
          features: [
            "Technical SEO, JSON-LD & Indexing",
            "< 1s Load Time (Core Web Vitals)",
            "React Native / Flutter (iOS & Android)",
            "Payment, Logistics & ERP Integrations",
          ],
          featured: false,
        },
      ],
    },
    tech: {
      eyebrow: "Stack & Methodology",
      titleStart: "Production-grade",
      titleHighlight: "engineering stack",
      subtitle:
        "Combining clean architecture, automated cloud infrastructure, rigorous QA testing, and Agile Scrum delivery on every project.",
      groups: [
        {
          label: "Frontend & UI Systems",
          icon: "layout",
          techs: [
            { name: "Next.js / Astro", tag: "SSR · Edge" },
            { name: "React / TypeScript", tag: "Strict" },
            { name: "Tailwind CSS", tag: "Design System" },
            { name: "Atomic Design", tag: "UI Scale" },
            { name: "Technical SEO & GEO", tag: "Indexing" },
          ],
        },
        {
          label: "Backend & Architecture",
          icon: "server",
          techs: [
            { name: "Java / Spring Boot", tag: "Enterprise" },
            { name: "Node.js / Python", tag: "APIs" },
            { name: "Hexagonal Architecture", tag: "Ports/Adapters" },
            { name: "Apache Kafka", tag: "Event-Driven" },
            { name: "Clean Code", tag: "SOLID" },
          ],
        },
        {
          label: "Cloud, DevOps & QA",
          icon: "cloud",
          techs: [
            { name: "AWS & Cloud Run", tag: "Cloud" },
            { name: "Terraform (IaC)", tag: "Infra" },
            { name: "CI/CD & Docker", tag: "Auto Deploy" },
            { name: "k6 Load Testing", tag: "Performance" },
            { name: "Unit Testing", tag: "TDD / QA" },
          ],
        },
        {
          label: "AI, Data & Agile",
          icon: "cpu",
          techs: [
            { name: "AI Agents & Workflows", tag: "Automation" },
            { name: "PostgreSQL / Oracle", tag: "SQL" },
            { name: "MongoDB / JasperReports", tag: "Data / BI" },
            { name: "React Native / Flutter", tag: "Mobile" },
            { name: "Scrum & Sprint Planning", tag: "Agile" },
          ],
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      titleStart: "Clear answers before",
      titleHighlight: "we start",
      subtitle:
        "Key details on US remote collaboration, architecture, QA testing, Scrum delivery, and response times.",
    },
    contact: {
      eyebrow: "Contact",
      titleStart: "Ready to",
      titleHighlight: "scale",
      titleEnd: "your business with custom software?",
      subtitle:
        "Tell me about your project and I will propose the right architecture, Scrum roadmap, timeline, and budget.",
      emailLabel: "Email",
      whatsappLabel: "Direct WhatsApp",
      responseLabel: "Response time",
      responseValue: "Under 24 business hours",
      locationLabel: "Location & Timezone",
      locationValue: "Ecuador (EST/UTC-5) — Remote for US & Latam",
    },
    footer: {
      tagline: "Full-Stack Software Engineering · Cloud · AI",
      founderNote: "Direct collaboration with the engineer who designs, builds, and deploys your system.",
      servicesHeading: "Services",
      portfolioHeading: "Portfolio",
      contactHeading: "Direct Contact",
      rights: "All rights reserved.",
      serviceLinks: [
        "Full-Stack SaaS & E-commerce",
        "AWS Cloud, Terraform & CI/CD",
        "AI Agents & Automation",
        "Technical SEO & Mobile Apps",
      ],
    },
    whatsapp: {
      label: "WhatsApp",
      aria: "Message on WhatsApp at +593 96 335 2763",
      url: "https://wa.me/593963352763?text=Hi%20Diego%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
    },
  },
} as const;
