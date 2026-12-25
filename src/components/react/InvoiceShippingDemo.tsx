import { useMemo, useState } from "react";

type OrderStatus = "Pendiente" | "Facturado" | "En ruta" | "Entregado";

interface OrderItem {
  id: string;
  tenant: "MarkEc Quito" | "MarkEc Guayaquil" | "TranquiEnvíos";
  customer: string;
  destination: string;
  total: number;
  status: OrderStatus;
}

const INITIAL_ORDERS: OrderItem[] = [
  { id: "ORD-2401", tenant: "MarkEc Quito", customer: "Comercial Andina", destination: "Quito Norte", total: 148.5, status: "Pendiente" },
  { id: "ORD-2402", tenant: "MarkEc Quito", customer: "Estudio Kora", destination: "Cumbayá", total: 92.0, status: "Facturado" },
  { id: "ORD-2403", tenant: "MarkEc Guayaquil", customer: "Importadora Pacífico", destination: "Samborondón", total: 315.4, status: "En ruta" },
  { id: "ORD-2404", tenant: "TranquiEnvíos", customer: "Paquetería Express #18", destination: "Otavalo → Quito", total: 46.8, status: "Facturado" },
  { id: "ORD-2405", tenant: "TranquiEnvíos", customer: "Envío Corporativo #22", destination: "Ibarra → Cuenca", total: 78.2, status: "Pendiente" },
];

const NEXT_STATUS: Record<OrderStatus, OrderStatus> = {
  Pendiente: "Facturado",
  Facturado: "En ruta",
  "En ruta": "Entregado",
  Entregado: "Pendiente",
};

const ACTION_LABEL: Record<OrderStatus, string> = {
  Pendiente: "Facturar",
  Facturado: "Despachar",
  "En ruta": "Entregar",
  Entregado: "Reiniciar",
};

/** Multi-tenant Orders, Invoicing & Logistics demo inspired by MarkEc Admin & TranquiEnvíos. */
export default function InvoiceShippingDemo() {
  const [tenant, setTenant] = useState<"Todos" | OrderItem["tenant"]>("Todos");
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);

  const filtered = useMemo(
    () => (tenant === "Todos" ? orders : orders.filter((o) => o.tenant === tenant)),
    [orders, tenant]
  );

  const kpis = useMemo(() => {
    const billed = filtered
      .filter((o) => o.status !== "Pendiente")
      .reduce((acc, o) => acc + o.total, 0);
    const inTransit = filtered.filter((o) => o.status === "En ruta").length;
    const delivered = filtered.filter((o) => o.status === "Entregado").length;
    return { count: filtered.length, billed, inTransit, delivered };
  }, [filtered]);

  const advanceOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: NEXT_STATUS[o.status] } : o))
    );
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
            Inspirado en MarkEc Admin & TranquiEnvíos
          </span>
          <h3 className="text-lg font-bold text-white">Panel Multi-tenant: Pedidos y Envíos</h3>
        </div>
        <select
          aria-label="Filtrar por tenant"
          value={tenant}
          onChange={(e) => setTenant(e.target.value as "Todos" | OrderItem["tenant"])}
          className="rounded-lg border border-white/10 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white outline-none focus:border-red-500"
        >
          <option value="Todos">Todos los tenants</option>
          <option value="MarkEc Quito">MarkEc Quito</option>
          <option value="MarkEc Guayaquil">MarkEc Guayaquil</option>
          <option value="TranquiEnvíos">TranquiEnvíos</option>
        </select>
      </div>

      {/* KPIs */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/5 bg-slate-800/60 p-3">
          <p className="text-[11px] text-slate-400">Facturado</p>
          <p className="mt-1 font-mono text-lg font-bold text-emerald-400">
            ${kpis.billed.toFixed(0)}
          </p>
        </div>
        <div className="rounded-xl border border-white/5 bg-slate-800/60 p-3">
          <p className="text-[11px] text-slate-400">En ruta (Jetby)</p>
          <p className="mt-1 font-mono text-lg font-bold text-amber-400">{kpis.inTransit}</p>
        </div>
        <div className="rounded-xl border border-white/5 bg-slate-800/60 p-3">
          <p className="text-[11px] text-slate-400">Entregados</p>
          <p className="mt-1 font-mono text-lg font-bold text-white">
            {kpis.delivered}/{kpis.count}
          </p>
        </div>
      </div>

      {/* Orders list */}
      <div className="mt-5 flex-1 space-y-2.5 overflow-x-auto">
        {filtered.map((o) => (
          <div
            key={o.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-slate-800/50 px-3.5 py-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-red-300">{o.id}</span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-300">
                  {o.tenant}
                </span>
              </div>
              <p className="mt-0.5 truncate text-sm font-medium text-white">{o.customer}</p>
              <p className="text-xs text-slate-400">
                {o.destination} · <span className="font-mono text-slate-200">${o.total.toFixed(2)}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  o.status === "Entregado"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : o.status === "En ruta"
                      ? "bg-amber-500/15 text-amber-300"
                      : o.status === "Facturado"
                        ? "bg-sky-500/15 text-sky-300"
                        : "bg-slate-600/30 text-slate-300"
                }`}
              >
                {o.status}
              </span>
              <button
                type="button"
                onClick={() => advanceOrder(o.id)}
                className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
              >
                {ACTION_LABEL[o.status]}
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Haz clic en cada acción para simular el flujo operativo: Facturar → Despachar → Entregar.
      </p>
    </div>
  );
}
