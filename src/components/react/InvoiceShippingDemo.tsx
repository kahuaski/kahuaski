import { useMemo, useState } from "react";

type OrderStatus = "Pending" | "Billed" | "InTransit" | "Delivered";

interface OrderItem {
  id: string;
  tenant: "MerkEc Quito" | "MerkEc Guayaquil" | "TranquiEnvíos";
  customer: string;
  destination: string;
  total: number;
  status: OrderStatus;
}

const INITIAL_ORDERS: OrderItem[] = [
  { id: "ORD-2401", tenant: "MerkEc Quito", customer: "Comercial Andina", destination: "Quito Norte", total: 148.5, status: "Pending" },
  { id: "ORD-2402", tenant: "MerkEc Quito", customer: "Estudio Kora", destination: "Cumbayá", total: 92.0, status: "Billed" },
  { id: "ORD-2403", tenant: "MerkEc Guayaquil", customer: "Importadora Pacífico", destination: "Samborondón", total: 315.4, status: "InTransit" },
  { id: "ORD-2404", tenant: "TranquiEnvíos", customer: "Express Parcel #18", destination: "Otavalo → Quito", total: 46.8, status: "Billed" },
  { id: "ORD-2405", tenant: "TranquiEnvíos", customer: "Corporate Freight #22", destination: "Ibarra → Cuenca", total: 78.2, status: "Pending" },
];

const NEXT_STATUS: Record<OrderStatus, OrderStatus> = {
  Pending: "Billed",
  Billed: "InTransit",
  InTransit: "Delivered",
  Delivered: "Pending",
};

const copy = {
  es: {
    eyebrow: "Inspirado en MerkEc Admin & TranquiEnvíos",
    title: "Panel Multi-tenant: Pedidos y Envíos",
    filterAria: "Filtrar por tenant",
    allTenants: "Todos los tenants",
    billed: "Facturado",
    inTransit: "En ruta",
    delivered: "Entregas",
    statusLabel: { Pending: "Pendiente", Billed: "Facturado", InTransit: "En ruta", Delivered: "Entregado" },
    actionLabel: { Pending: "Facturar", Billed: "Despachar", InTransit: "Entregar", Delivered: "Reiniciar" },
    footnote: "Haz clic en cada acción para simular el flujo operativo: Facturar → Despachar → Entregar.",
  },
  en: {
    eyebrow: "Inspired by MerkEc Admin & TranquiEnvíos",
    title: "Multi-tenant Panel: Orders & Shipping",
    filterAria: "Filter by tenant",
    allTenants: "All tenants",
    billed: "Billed",
    inTransit: "In transit",
    delivered: "Delivered",
    statusLabel: { Pending: "Pending", Billed: "Invoiced", InTransit: "In transit", Delivered: "Delivered" },
    actionLabel: { Pending: "Invoice", Billed: "Dispatch", InTransit: "Deliver", Delivered: "Reset" },
    footnote: "Click any action to simulate the ops flow: Invoice → Dispatch → Deliver.",
  },
} as const;

export default function InvoiceShippingDemo({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = copy[lang];
  const [tenant, setTenant] = useState<"All" | OrderItem["tenant"]>("All");
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);

  const filtered = useMemo(
    () => (tenant === "All" ? orders : orders.filter((o) => o.tenant === tenant)),
    [orders, tenant]
  );

  const kpis = useMemo(() => {
    const billed = filtered
      .filter((o) => o.status !== "Pending")
      .reduce((acc, o) => acc + o.total, 0);
    const inTransit = filtered.filter((o) => o.status === "InTransit").length;
    const delivered = filtered.filter((o) => o.status === "Delivered").length;
    return { count: filtered.length, billed, inTransit, delivered };
  }, [filtered]);

  const advanceOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: NEXT_STATUS[o.status] } : o))
    );
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-onyx p-4 shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
            {t.eyebrow}
          </span>
          <h3 className="text-lg font-bold text-ivory">{t.title}</h3>
        </div>
        <select
          aria-label={t.filterAria}
          value={tenant}
          onChange={(e) => setTenant(e.target.value as "All" | OrderItem["tenant"])}
          className="rounded-lg border border-charcoal bg-onyx-soft px-3 py-1.5 text-xs font-semibold text-ivory outline-none focus:border-gold"
        >
          <option value="All">{t.allTenants}</option>
          <option value="MerkEc Quito">MerkEc Quito</option>
          <option value="MerkEc Guayaquil">MerkEc Guayaquil</option>
          <option value="TranquiEnvíos">TranquiEnvíos</option>
        </select>
      </div>

      {/* KPIs */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-xl border border-charcoal bg-onyx-soft p-2.5 sm:p-3">
          <p className="text-[10px] text-ivory/60 sm:text-[11px]">{t.billed}</p>
          <p className="mt-1 font-mono text-base font-bold text-gold sm:text-lg">
            ${kpis.billed.toFixed(0)}
          </p>
        </div>
        <div className="rounded-xl border border-charcoal bg-onyx-soft p-2.5 sm:p-3">
          <p className="text-[10px] text-ivory/60 sm:text-[11px]">{t.inTransit}</p>
          <p className="mt-1 font-mono text-base font-bold text-crimson-light sm:text-lg">{kpis.inTransit}</p>
        </div>
        <div className="rounded-xl border border-charcoal bg-onyx-soft p-2.5 sm:p-3">
          <p className="text-[10px] text-ivory/60 sm:text-[11px]">{t.delivered}</p>
          <p className="mt-1 font-mono text-base font-bold text-ivory sm:text-lg">
            {kpis.delivered}/{kpis.count}
          </p>
        </div>
      </div>

      {/* Orders list */}
      <div className="mt-5 flex-1 space-y-2.5 overflow-x-auto">
        {filtered.map((o) => (
          <div
            key={o.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-charcoal bg-onyx-soft px-3.5 py-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-gold">{o.id}</span>
                <span className="rounded border border-charcoal bg-onyx px-1.5 py-0.5 text-[10px] text-ivory/75">
                  {o.tenant}
                </span>
              </div>
              <p className="mt-0.5 truncate text-sm font-medium text-ivory">{o.customer}</p>
              <p className="text-xs text-ivory/60">
                {o.destination} · <span className="font-mono text-ivory/90">${o.total.toFixed(2)}</span>
              </p>
            </div>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  o.status === "Delivered"
                    ? "border border-gold/40 bg-gold/15 text-gold"
                    : o.status === "InTransit"
                      ? "bg-crimson/20 text-crimson-light"
                      : o.status === "Billed"
                        ? "border border-ivory/25 bg-ivory/10 text-ivory"
                        : "bg-charcoal/70 text-ivory/70"
                }`}
              >
                {t.statusLabel[o.status]}
              </span>
              <button
                type="button"
                onClick={() => advanceOrder(o.id)}
                className="rounded-lg border border-charcoal bg-onyx px-2.5 py-1.5 text-xs font-semibold text-ivory transition hover:border-crimson hover:bg-crimson"
              >
                {t.actionLabel[o.status]}
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-ivory/45">{t.footnote}</p>
    </div>
  );
}
