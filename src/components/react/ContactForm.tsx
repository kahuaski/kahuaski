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

const serviceOptions = [
  { value: "", label: "Selecciona un servicio" },
  { value: "landing", label: "Landing Page de alta conversión" },
  { value: "sistema-web", label: "Sistema Web / Dashboard / ERP" },
  { value: "app-movil", label: "App Móvil (iOS / Android)" },
  { value: "consultoria", label: "Consultoría técnica" },
  { value: "otro", label: "Otro" },
];

const budgetOptions = [
  { value: "", label: "Presupuesto estimado" },
  { value: "< S/ 3,000", label: "< S/ 3,000" },
  { value: "S/ 3,000 – S/ 10,000", label: "S/ 3,000 – S/ 10,000" },
  { value: "S/ 10,000 – S/ 30,000", label: "S/ 10,000 – S/ 30,000" },
  { value: "> S/ 30,000", label: "> S/ 30,000" },
  { value: "Por definir", label: "Por definir" },
];

function computeLeadScore(data: FormData): number {
  let score = 0;
  if (data.company) score += 20;
  if (data.email.includes("@") && !data.email.includes("gmail") && !data.email.includes("hotmail")) score += 15; // corporate email
  if (data.phone) score += 10;
  if (data.service === "sistema-web") score += 25;
  else if (data.service === "app-movil") score += 20;
  else if (data.service === "landing") score += 10;
  else if (data.service === "consultoria") score += 15;
  if (data.budget === "> S/ 30,000") score += 30;
  else if (data.budget === "S/ 10,000 – S/ 30,000") score += 20;
  else if (data.budget === "S/ 3,000 – S/ 10,000") score += 10;
  if (data.message.length > 50) score += 10;
  return Math.min(100, score);
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, send to API / email service
    const score = computeLeadScore(form);
    console.log("Lead Score:", score, "Data:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-bold text-emerald-900">¡Mensaje enviado!</h3>
        <p className="mt-2 text-sm text-emerald-700">
          Revisaremos tu solicitud y te contactaremos en menos de 24 horas hábiles.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-5 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8"
    >
      <h3 className="text-lg font-bold text-white">Solicitar cotización</h3>
      <p className="text-sm text-slate-400">
        Cuéntanos sobre tu proyecto y te responderemos con una propuesta personalizada.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Nombre completo" value={form.name} onChange={(v) => update("name", v)} required />
        <Input label="Empresa" value={form.company} onChange={(v) => update("company", v)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required />
        <Input label="Teléfono" type="tel" value={form.phone} onChange={(v) => update("phone", v)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Servicio" options={serviceOptions} value={form.service} onChange={(v) => update("service", v)} />
        <Select label="Presupuesto" options={budgetOptions} value={form.budget} onChange={(v) => update("budget", v)} />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-300">Cuéntanos tu proyecto</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full resize-none rounded-xl border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-red-500 focus:ring-1 focus:ring-red-500"
          placeholder="Describe brevemente lo que necesitas..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-red-500 to-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40 active:scale-[0.98]"
      >
        Enviar solicitud
      </button>

      <p className="text-center text-xs text-slate-500">
        Respuesta garantizada en menos de 24h hábiles.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-red-500 focus:ring-1 focus:ring-red-500"
      />
    </div>
  );
}

function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 focus:ring-1 focus:ring-red-500"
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
