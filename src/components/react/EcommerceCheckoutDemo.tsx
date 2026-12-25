import { useMemo, useState } from "react";

interface Product {
  id: string;
  name: string;
  category: "Tech" | "Oficina";
  price: number;
  stock: number;
}

const CATALOG: Product[] = [
  { id: "p1", name: "Teclado Mecánico 75%", category: "Tech", price: 68, stock: 12 },
  { id: "p2", name: "Hub USB-C 8 en 1", category: "Tech", price: 34, stock: 18 },
  { id: "p3", name: "Soporte Ergonómico Laptop", category: "Oficina", price: 29, stock: 9 },
  { id: "p4", name: "Lámpara LED de Monitor", category: "Oficina", price: 42, stock: 7 },
];

/** Mini E-commerce Storefront & Checkout demo inspired by MarkEc Client. */
export default function EcommerceCheckoutDemo() {
  const [filter, setFilter] = useState<"Todos" | "Tech" | "Oficina">("Todos");
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p3: 1 });
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const visibleProducts = useMemo(
    () => (filter === "Todos" ? CATALOG : CATALOG.filter((p) => p.category === filter)),
    [filter]
  );

  const summary = useMemo(() => {
    const subtotal = CATALOG.reduce((acc, p) => acc + (cart[p.id] ?? 0) * p.price, 0);
    const discount = couponApplied ? subtotal * 0.1 : 0;
    const shipping = subtotal > 0 ? (subtotal >= 90 ? 0 : 4.5) : 0;
    const tax = (subtotal - discount) * 0.15;
    const total = subtotal - discount + shipping + tax;
    const items = Object.values(cart).reduce((a, b) => a + b, 0);
    return { subtotal, discount, shipping, tax, total, items };
  }, [cart, couponApplied]);

  const updateQty = (id: string, delta: number) => {
    setOrderCode(null);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      if (next === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleCheckout = () => {
    if (summary.items === 0) return;
    const code = `MK-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderCode(code);
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
            Inspirado en MarkEc Cliente
          </span>
          <h3 className="text-lg font-bold text-white">Mini E-commerce & Checkout</h3>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-800 p-1">
          {(["Todos", "Tech", "Oficina"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                filter === cat ? "bg-red-500 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {visibleProducts.map((p) => {
          const qty = cart[p.id] ?? 0;
          return (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-xl border border-white/5 bg-slate-800/60 p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-700/80 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {p.category}
                  </span>
                  <span className="text-xs text-slate-400">Stock: {p.stock}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">{p.name}</p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-emerald-400">
                  ${p.price.toFixed(2)}
                </span>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => updateQty(p.id, 1)}
                    className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-500"
                  >
                    + Agregar
                  </button>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-slate-900 px-2 py-1">
                    <button
                      type="button"
                      onClick={() => updateQty(p.id, -1)}
                      className="text-xs font-bold text-slate-300 hover:text-white"
                      aria-label={`Quitar ${p.name}`}
                    >
                      −
                    </button>
                    <span className="min-w-4 text-center font-mono text-xs font-bold text-white">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(p.id, 1)}
                      className="text-xs font-bold text-slate-300 hover:text-white"
                      aria-label={`Agregar ${p.name}`}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout summary */}
      <div className="mt-5 rounded-xl border border-white/10 bg-slate-950/70 p-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Artículos en carrito ({summary.items})</span>
          <button
            type="button"
            onClick={() => {
              setCouponApplied((v) => !v);
              setOrderCode(null);
            }}
            className={`rounded-md px-2.5 py-1 font-semibold transition ${
              couponApplied
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-white/5 text-orange-300 hover:bg-white/10"
            }`}
          >
            {couponApplied ? "✓ Cupón MARKEC10 (-10%)" : "Aplicar cupón MARKEC10"}
          </button>
        </div>

        <div className="mt-3 space-y-1.5 text-xs text-slate-300">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-mono">${summary.subtotal.toFixed(2)}</span>
          </div>
          {couponApplied && (
            <div className="flex justify-between text-emerald-400">
              <span>Descuento (10%)</span>
              <span className="font-mono">-${summary.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Envío {summary.subtotal >= 90 ? "(Gratis > $90)" : ""}</span>
            <span className="font-mono">${summary.shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>IVA (15%)</span>
            <span className="font-mono">${summary.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-white">
            <span>Total</span>
            <span className="font-mono text-orange-300">${summary.total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCheckout}
          disabled={summary.items === 0}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-red-500 to-orange-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-500/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Simular confirmación de pedido
        </button>

        {orderCode && (
          <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-center text-xs text-emerald-300">
            Pedido <strong className="font-mono">{orderCode}</strong> creado y listo para despacho en el Panel Admin.
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Demo interactivo — catálogo y checkout simulados en tiempo real.
      </p>
    </div>
  );
}
