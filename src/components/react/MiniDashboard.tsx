import { useState } from "react";

const rows = [
  { date: "2026-03-06", client: "Financiera Horizonte", amount: 12500, status: "Completado" },
  { date: "2026-03-05", client: "BancoSur S.A.", amount: 8750, status: "En proceso" },
  { date: "2026-03-04", client: "MiPyme Express", amount: 3200, status: "Completado" },
  { date: "2026-03-03", client: "Caja Municipal Norte", amount: 15000, status: "Pendiente" },
  { date: "2026-03-02", client: "Corp. Andina", amount: 6400, status: "Completado" },
];

const metrics = [
  { label: "Operaciones hoy", value: "142", change: "+12%", up: true },
  { label: "Monto procesado", value: "S/ 284K", change: "+8.3%", up: true },
  { label: "Tasa de aprobación", value: "87.2%", change: "-1.4%", up: false },
  { label: "Clientes activos", value: "1,203", change: "+5.1%", up: true },
];

export default function MiniDashboard() {
  const [tab, setTab] = useState<"overview" | "table">("overview");

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Dashboard Financiero</h3>
        <div className="flex gap-1 rounded-lg bg-slate-800 p-1">
          <button
            onClick={() => setTab("overview")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${tab === "overview" ? "bg-red-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Resumen
          </button>
          <button
            onClick={() => setTab("table")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${tab === "table" ? "bg-red-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Operaciones
          </button>
        </div>
      </div>

      {tab === "overview" ? (
        <>
          {/* Metrics */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/5 bg-slate-800/60 p-4"
              >
                <p className="text-xs text-slate-400">{m.label}</p>
                <p className="mt-1 text-2xl font-bold text-white">{m.value}</p>
                <span
                  className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${m.up ? "text-emerald-400" : "text-red-400"}`}
                >
                  {m.up ? "↑" : "↓"} {m.change}
                </span>
              </div>
            ))}
          </div>

          {/* Mini chart placeholder */}
          <div className="mt-6 flex h-32 items-end gap-1.5 rounded-xl border border-white/5 bg-slate-800/60 p-4">
            {[40, 55, 35, 65, 50, 75, 60, 80, 70, 90, 65, 85].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-red-600 to-orange-500 transition-all hover:opacity-80"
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
              <tr className="border-b border-white/10 text-xs uppercase text-slate-400">
                <th className="pb-3 pr-4">Fecha</th>
                <th className="pb-3 pr-4">Cliente</th>
                <th className="pb-3 pr-4 text-right">Monto</th>
                <th className="pb-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4 text-slate-400">{r.date}</td>
                  <td className="py-3 pr-4 font-medium text-white">{r.client}</td>
                  <td className="py-3 pr-4 text-right font-mono text-slate-300">
                    S/ {r.amount.toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        r.status === "Completado"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : r.status === "En proceso"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-500">
        Demo interactivo — datos ficticios para demostración.
      </p>
    </div>
  );
}
