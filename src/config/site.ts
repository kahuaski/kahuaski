/**
 * Configuración central de identidad de marca, dominio, SEO/GEO y contacto.
 * Para cambiar el nombre de la empresa o el dominio en el futuro,
 * edita únicamente este archivo (y conecta el dominio en Vercel).
 */
export const siteConfig = {
  brand: {
    name: "Ruray Kahuaski",
    shortName: "Kahuaski",
    tagline: "Ingeniería de Software Full Stack",
    founderNote: "Trato directo con el ingeniero que diseña, programa y despliega tu sistema.",
    logo: "/kahuaski.ico",
    favicon: "/favicon.svg",
    legacyFavicon: "/kahuaski.ico",
  },
  domain: "ruraykahuaski.com",
  url: "https://ruraykahuaski.com",
  seo: {
    title: "Ruray Kahuaski | Ingeniería Full Stack, SaaS y E-commerce",
    description:
      "Portafolio de ingeniería Full Stack en Ecuador (Latam y EE.UU.): plataformas E-commerce, SaaS multi-tenant, Fintech y webs rápidas. Trato directo.",
    ogTitle: "Ruray Kahuaski | Ingeniería Full Stack, SaaS y E-commerce",
    ogDescription:
      "Proyectos en producción de software a medida, plataformas SaaS, e-commerce y sistemas financieros con trato directo.",
    ogImage: "/og-image.png",
    locale: "es_EC",
    /** Pega aquí el código de verificación de Google Search Console cuando registres la propiedad */
    googleSiteVerification: "",
    /** Pega aquí el código de verificación de Bing Webmaster Tools (alimenta ChatGPT Search / Copilot) */
    bingSiteVerification: "",
  },
  contact: {
    email: "contacto@ruraykahuaski.com",
    whatsapp: "+593 96 335 2763",
    whatsappUrl:
      "https://wa.me/593963352763?text=Hola%20Diego%2C%20vi%20tu%20portafolio%20y%20quiero%20cotizar%20un%20proyecto.",
    responseTime: "Menos de 24 horas hábiles",
    location: "Otavalo, Ecuador — Trabajo remoto para Latam y EE.UU.",
    city: "Otavalo",
    country: "EC",
  },
  socials: {
    github: "https://github.com/kahuaski",
    linkedin: "https://www.linkedin.com/in/diegokahuaski/",
  },
} as const;
