import { useState, type FormEvent } from "react";

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

const WHATSAPP_NUMBER = "593963352763";
const CONTACT_EMAIL = "contacto@ruraykahuaski.com";

const copy = {
  es: {
    heading: "Solicitar cotización",
    subheading: "4 datos rápidos para entender tu proyecto y responderte en menos de 24h.",
    name: "Nombre completo",
    email: "Email",
    service: "Tipo de proyecto",
    message: "Cuéntame tu proyecto",
    placeholder: "Objetivo, plazos o enlace de referencia...",
    showOptional: "+ Agregar empresa, teléfono o presupuesto (opcional)",
    hideOptional: "− Ocultar detalles opcionales",
    company: "Empresa",
    phone: "Teléfono / WhatsApp",
    budget: "Presupuesto estimado",
    submit: "Enviar solicitud por WhatsApp",
    footer: "Trato directo · Se abrirá WhatsApp con tu resumen listo para enviar.",
    sentTitle: "¡Resumen listo para enviar!",
    sentBody:
      "Si WhatsApp no se abrió automáticamente, usa uno de estos accesos directos para enviarme tu solicitud ahora mismo:",
    openWhatsApp: "Abrir WhatsApp",
    openEmail: "Enviar por Email",
    editAgain: "Editar solicitud",
    services: [
      { value: "", label: "Selecciona un servicio" },
      { value: "Sistema Web / SaaS / E-commerce", label: "Sistema Web / SaaS / E-commerce" },
      { value: "Cloud AWS / Terraform / Agentes IA", label: "Cloud AWS / Terraform / Agentes IA" },
      { value: "Landing Page / SEO & Indexación", label: "Landing Page / SEO & Indexación" },
      { value: "App Móvil (iOS / Android)", label: "App Móvil (iOS / Android)" },
      { value: "Arquitectura / QA (k6) / Scrum", label: "Arquitectura / QA (k6) / Scrum" },
    ],
    budgets: [
      { value: "", label: "Presupuesto estimado" },
      { value: "< $1,000 USD", label: "< $1,000 USD" },
      { value: "$1,000 – $3,000 USD", label: "$1,000 – $3,000 USD" },
      { value: "$3,000 – $10,000 USD", label: "$3,000 – $10,000 USD" },
      { value: "> $10,000 USD", label: "> $10,000 USD" },
      { value: "Por definir", label: "Por definir" },
    ],
  },
  en: {
    heading: "Request a Quote",
    subheading: "4 quick details so I can understand your scope and reply within 24h.",
    name: "Full name",
    email: "Work email",
    service: "Project type",
    message: "Tell me about your project",
    placeholder: "Goals, timeline, or reference link...",
    showOptional: "+ Add company, phone, or budget (optional)",
    hideOptional: "− Hide optional details",
    company: "Company",
    phone: "Phone / WhatsApp",
    budget: "Estimated budget",
    submit: "Send inquiry via WhatsApp",
    footer: "Direct senior-engineer contact · Opens WhatsApp with your summary pre-filled.",
    sentTitle: "Summary ready to send!",
    sentBody:
      "If WhatsApp didn't open automatically, use one of these direct channels to send your request right away:",
    openWhatsApp: "Open WhatsApp",
    openEmail: "Send via Email",
    editAgain: "Edit inquiry",
    services: [
      { value: "", label: "Select a service" },
      { value: "Web App / SaaS / E-commerce", label: "Web App / SaaS / E-commerce" },
      { value: "AWS Cloud / Terraform / AI Agents", label: "AWS Cloud / Terraform / AI Agents" },
      { value: "High-Speed Website / Technical SEO", label: "High-Speed Website / Technical SEO" },
      { value: "Mobile App (iOS / Android)", label: "Mobile App (iOS / Android)" },
      { value: "Architecture / k6 QA / Scrum", label: "Architecture / k6 QA / Scrum" },
    ],
    budgets: [
      { value: "", label: "Estimated budget" },
      { value: "< $1,000 USD", label: "< $1,000 USD" },
      { value: "$1,000 – $3,000 USD", label: "$1,000 – $3,000 USD" },
      { value: "$3,000 – $10,000 USD", label: "$3,000 – $10,000 USD" },
      { value: "> $10,000 USD", label: "> $10,000 USD" },
      { value: "TBD", label: "To be defined" },
    ],
  },
} as const;

function buildSummaryText(form: FormData, lang: "es" | "en"): string {
  const lines =
    lang === "en"
      ? [
          "Hi Diego, I'd like to request a quote from ruraykahuaski.com:",
          `- Name: ${form.name}`,
          `- Email: ${form.email}`,
          form.service ? `- Project: ${form.service}` : "",
          form.company ? `- Company: ${form.company}` : "",
          form.phone ? `- Phone: ${form.phone}` : "",
          form.budget ? `- Budget: ${form.budget}` : "",
          form.message ? `- Details: ${form.message}` : "",
        ]
      : [
          "Hola Diego, solicito una cotización desde ruraykahuaski.com:",
          `- Nombre: ${form.name}`,
          `- Email: ${form.email}`,
          form.service ? `- Proyecto: ${form.service}` : "",
          form.company ? `- Empresa: ${form.company}` : "",
          form.phone ? `- Teléfono: ${form.phone}` : "",
          form.budget ? `- Presupuesto: ${form.budget}` : "",
          form.message ? `- Detalle: ${form.message}` : "",
        ];
  return lines.filter(Boolean).join("\n");
}

export default function ContactForm({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = copy[lang];
  const [form, setForm] = useState<FormData>(initialForm);
  const [showOptional, setShowOptional] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const summary = buildSummaryText(form, lang);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
  const emailSubject =
    lang === "en"
      ? `Project Inquiry — ${form.name || "Portfolio"}`
      : `Cotización de Proyecto — ${form.name || "Portafolio"}`;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(summary)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="mx-auto w-full max-w-lg rounded-2xl border border-gold/40 bg-onyx-soft p-6 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
          <svg className="h-8 w-8 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-bold text-ivory">{t.sentTitle}</h3>
        <p className="mt-2 text-sm text-ivory/75">{t.sentBody}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1EBE5D]"
          >
            {t.openWhatsApp}
          </a>
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center rounded-xl border border-gold/40 bg-onyx px-5 py-3 text-sm font-bold text-ivory transition hover:border-gold hover:text-gold-light"
          >
            {t.openEmail}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 text-xs font-semibold text-ivory/60 underline transition hover:text-gold-light"
        >
          {t.editAgain}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-lg space-y-5 rounded-2xl border border-white/10 bg-onyx-soft p-4 shadow-2xl sm:p-8"
    >
      <div>
        <h3 className="text-lg font-bold text-ivory">{t.heading}</h3>
        <p className="mt-1 text-sm text-ivory/65">{t.subheading}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="contact-name" label={t.name} value={form.name} onChange={(v) => update("name", v)} required />
        <Input id="contact-email" label={t.email} type="email" value={form.email} onChange={(v) => update("email", v)} required />
      </div>

      <Select id="contact-service" label={t.service} options={t.services} value={form.service} onChange={(v) => update("service", v)} />

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ivory/85">{t.message}</label>
        <textarea
          id="contact-message"
          rows={3}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full resize-none rounded-xl border border-white/10 bg-onyx px-4 py-3 text-sm text-ivory placeholder-ivory/40 outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder={t.placeholder}
        />
      </div>

      <div>
        <button
          type="button"
          aria-expanded={showOptional}
          onClick={() => setShowOptional((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light transition hover:text-gold"
        >
          <span>{showOptional ? t.hideOptional : t.showOptional}</span>
        </button>

        {showOptional && (
          <div className="mt-4 space-y-4 rounded-xl border border-white/10 bg-onyx/70 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="contact-company" label={t.company} value={form.company} onChange={(v) => update("company", v)} />
              <Input id="contact-phone" label={t.phone} type="tel" value={form.phone} onChange={(v) => update("phone", v)} />
            </div>
            <Select id="contact-budget" label={t.budget} options={t.budgets} value={form.budget} onChange={(v) => update("budget", v)} />
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-ivory shadow-lg shadow-crimson/25 transition-all hover:bg-crimson-dark active:scale-[0.98]"
      >
        {t.submit}
      </button>

      <p className="text-center text-xs text-ivory/50">{t.footer}</p>
    </form>
  );
}

/* ------------------------------------------------------------------ */

function Input({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ivory/85">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-onyx px-4 py-3 text-sm text-ivory placeholder-ivory/40 outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
      />
    </div>
  );
}

function Select({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ivory/85">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-onyx px-4 py-3 text-sm text-ivory outline-none transition focus:border-gold focus:ring-1 focus:ring-gold"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
