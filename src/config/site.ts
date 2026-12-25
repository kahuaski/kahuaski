/**
 * Configuración central de identidad de marca, dominio y contacto.
 * Para cambiar el nombre de la empresa o el dominio en el futuro,
 * edita únicamente este archivo (y conecta el dominio en Vercel).
 */
export const siteConfig = {
  brand: {
    name: "Ruray Kahuaski",
    shortName: "Kahuaski",
    tagline: "Estudio Boutique de Ingeniería Full Stack",
    founderNote: "Trato directo con el ingeniero que diseña, programa y despliega tu sistema.",
    logo: "/kahuaski.ico",
  },
  domain: "ruraykahuaski.com",
  url: "https://ruraykahuaski.com",
  seo: {
    title: "Ruray Kahuaski | Estudio Full Stack — Software a Medida, E-commerce & Fintech",
    description:
      "Desarrollamos sistemas web Full Stack, plataformas e-commerce, paneles multi-tenant, ERPs y landing pages de alta conversión. Next.js, Astro, React, Java/Spring, Node.js y Cloud.",
    ogTitle: "Ruray Kahuaski | Estudio de Ingeniería Full Stack",
    ogDescription:
      "Software a medida, plataformas SaaS, e-commerce y sistemas financieros con trato directo y entregas en semanas.",
  },
  contact: {
    email: "contacto@ruraykahuaski.com",
    responseTime: "Menos de 24 horas hábiles",
    location: "Otavalo, Ecuador — Trabajo remoto para Latam y EE.UU.",
  },
  socials: {
    github: "https://github.com/kahuaski",
    linkedin: "https://linkedin.com",
  },
} as const;
