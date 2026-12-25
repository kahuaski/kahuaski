import { useState } from "react";

const rows = [
  { date: "2026-03-06", client: "Financiera Horizonte", amount: 12500, status: "Completed" as const },
  { date: "2026-03-05", client: "BancoSur S.A.", amount: 8750, status: "InProgress" as const },
  { date: "2026-03-04", client: "MiPyme Express", amount: 3200, status: "Completed" as const },
  { date: "2026-03-03", client: "Caja Municipal Norte", amount: 15000, status: "Pending" as const },
  { date: "2026-03-02", client: "Corp. Andina", amount: 6400, status: "Completed" as const },
];

const copy = {
  es: {
    eyebrow: "Fintech · Analítica & Cartera",
    title: "Dashboard Financiero",
    tablistAria: "Vistas del dashboard",
    overview: "Resumen",
    table: "Operaciones",
    metrics: [
      { label: "Operaciones hoy", value: "142", change: "+12%", up: true },
      { label: "Monto procesado", value: "$284K", change: "+8.3%", up: true },
      { label: "Tasa de aprobación", value: "87.2%", change: "-1.4%", up: false },
      { label: "Clientes activos", value: "1,203", change: "+5.1%", up: true },
    ],
    colDate: "Fecha",
    colClient: "Cliente",
    colAmount: "Monto",
    colStatus: "Estado",
    statusLabel: { Completed: "Completado", InProgress: "En proceso", Pending: "Pendiente" },
    footnote: "Demo interactivo — datos ficticios para demostración.",
  },
  en: {
    eyebrow: "Fintech · Portfolio Analytics",
    title: "Financial Dashboard",
    tablistAria: "Dashboard views",
    overview: "Overview",
    table: "Operations",
    metrics: [
      { label: "Ops today", value: "142", change: "+12%", up: true },
      { label: "Volume processed", value: "$284K", change: "+8.3%", up: true },
      { label: "Approval rate", value: "87.2%", change: "-1.4%", up: false },
      { label: "Active accounts", value: "1,203", change: "+5.1%", up: true },
    ],
    colDate: "Date",
    colClient: "Client",
    colAmount: "Amount",
    colStatus: "Status",
    statusLabel: { Completed: "Completed", InProgress: "Processing", Pending: "Pending" },
    footnote: "Interactive demo — sample financial data.",
  },
} as const;

export default function MiniDashboard({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = copy[lang];
  const [tab, setTab] = useState<"overview" | "table">("overview");

  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-onyx p-4 shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
            {t.eyebrow}
          </span>
          <h3 className="text-lg font-bold text-ivory">{t.title}</h3>
        </div>
        <div role="tablist" aria-label={t.tablistAria} className="flex gap-1 rounded-lg border border-charcoal bg-onyx-soft p-1">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "overview"}
            onClick={() => setTab("overview")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${tab === "overview" ? "bg-crimson text-ivory" : "text-ivory/65 hover:text-ivory"}`}
          >
            {t.overview}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "table"}
            onClick={() => setTab("table")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${tab === "table" ? "bg-crimson text-ivory" : "text-ivory/65 hover:text-ivory"}`}
          >
            {t.table}
          </button>
        </div>
      </div>

      {tab === "overview" ? (
        <>
          {/* Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
            {t.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-charcoal bg-onyx-soft p-3 sm:p-4"
              >
                <p className="text-[11px] text-ivory/60 sm:text-xs">{m.label}</p>
                <p className="mt-1 font-mono text-xl font-bold text-ivory sm:text-2xl">{m.value}</p>
                <span
                  className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${m.up ? "text-gold-light" : "text-crimson-light"}`}
                >
                  {m.up ? "↑" : "↓"} {m.change}
                </span>
              </div>
            ))}
          </div>

          {/* Mini chart */}
          <div className="mt-6 flex h-32 items-end gap-1.5 rounded-xl border border-charcoal bg-onyx-soft p-4">
            {[40, 55, 35, 65, 50, 75, 60, 80, 70, 90, 65, 85].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-crimson to-gold transition-all hover:opacity-85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </>
      ) : (
        /* Table */
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-charcoal text-xs uppercase text-ivory/60">
                <th className="pb-3 pr-4">{t.colDate}</th>
                <th className="pb-3 pr-4">{t.colClient}</th>
                <th className="pb-3 pr-4 text-right">{t.colAmount}</th>
                <th className="pb-3">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-charcoal/60 last:border-0">
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs text-ivory/60">{r.date}</td>
                  <td className="py-3 pr-4 font-medium text-ivory">{r.client}</td>
                  <td className="whitespace-nowrap py-3 pr-4 text-right font-mono text-ivory/85">
                    ${r.amount.toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        r.status === "Completed"
                          ? "border border-gold/40 bg-gold/15 text-gold"
                          : r.status === "InProgress"
                            ? "bg-crimson/20 text-crimson-light"
                            : "bg-charcoal text-ivory/70"
                      }`}
                    >
                      {t.statusLabel[r.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-ivory/45">{t.footnote}</p>
    </div>
  );
}
