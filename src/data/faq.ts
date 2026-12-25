import type { Locale } from "../i18n/translations";

export interface FaqItem {
  question: string;
  answer: string;
}

export const portfolioFaqs: FaqItem[] = [
  {
    question: "¿Qué tipo de software desarrolla Ruray Kahuaski?",
    answer:
      "Desarrollo plataformas E-commerce con panel administrativo multi-tenant, aplicaciones SaaS a medida, sistemas de facturación y logística, motores de score crediticio Fintech, automatizaciones con agentes IA y sitios web de alto rendimiento.",
  },
  {
    question: "¿Trabajas con clientes en Estados Unidos y fuera de Ecuador?",
    answer:
      "Sí. Trabajo de forma 100% remota en zona horaria EST (UTC-5) con empresas en Estados Unidos (como AOME Electric LLC) y Latinoamérica, con comunicación directa y planificación Scrum por sprints.",
  },
  {
    question: "¿Cómo aseguras la calidad, escalabilidad y despliegues continuos?",
    answer:
      "Aplico Arquitectura Hexagonal, Clean Code, Diseño Atómico, pruebas unitarias y pruebas de carga con k6. La infraestructura se gestiona con Terraform en AWS/GCP, mensajería con Apache Kafka y pipelines CI/CD automatizados.",
  },
  {
    question: "¿También implementas automatizaciones con agentes IA e indexación SEO?",
    answer:
      "Sí. Diseño flujos con agentes de IA para automatizar operaciones internas y aplico SEO técnico completo (JSON-LD, sitemap, Core Web Vitals, llms.txt) para indexar en Google y motores de búsqueda IA.",
  },
  {
    question: "¿En cuánto tiempo respondes una solicitud de cotización?",
    answer:
      "Respondo en menos de 24 horas hábiles por email o WhatsApp con una propuesta de arquitectura, roadmap ágil y rango de inversión adaptado a tu proyecto.",
  },
];

export const portfolioFaqsEn: FaqItem[] = [
  {
    question: "What kind of software does Ruray Kahuaski build?",
    answer:
      "I build multi-tenant SaaS & E-commerce platforms, logistics and invoicing apps, enterprise Fintech credit scoring engines, AI agent workflow automations, and high-speed corporate websites.",
  },
  {
    question: "Do you work remotely with US clients?",
    answer:
      "Yes. Based in Ecuador (UTC-5 / EST overlap), I work 100% remotely with US businesses (such as AOME Electric LLC) and Latam teams using Agile Scrum sprints and direct senior-engineer communication.",
  },
  {
    question: "How do you ensure code quality, scalability, and reliable deployments?",
    answer:
      "I apply Hexagonal Architecture, Clean Code, Atomic Design, unit testing, and k6 load/performance testing. Cloud infrastructure is provisioned with Terraform on AWS/GCP, with Apache Kafka for event-driven workloads and automated CI/CD pipelines.",
  },
  {
    question: "Do you implement AI agent automations and Technical SEO indexing?",
    answer:
      "Yes. I build custom AI agent workflows to automate repetitive operations, and engineer full Technical SEO & GEO (JSON-LD schemas, XML sitemaps, Core Web Vitals, robots.txt, and llms.txt) so your site ranks on Google and AI search engines.",
  },
  {
    question: "How fast do you respond to project inquiries?",
    answer:
      "I respond within 24 business hours via email or WhatsApp with an initial architecture recommendation, Scrum milestone plan, and transparent estimate.",
  },
];

export function getFaqs(lang: Locale): FaqItem[] {
  return lang === "en" ? portfolioFaqsEn : portfolioFaqs;
}
