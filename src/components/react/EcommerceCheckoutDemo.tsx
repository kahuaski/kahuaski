import { useMemo, useState } from "react";

interface Product {
  id: string;
  nameEs: string;
  nameEn: string;
  category: "Tech" | "Office";
  price: number;
  stock: number;
}

const CATALOG: Product[] = [
  { id: "p1", nameEs: "Teclado Mecánico 75%", nameEn: "75% Mechanical Keyboard", category: "Tech", price: 68, stock: 12 },
  { id: "p2", nameEs: "Hub USB-C 8 en 1", nameEn: "8-in-1 USB-C Hub", category: "Tech", price: 34, stock: 18 },
  { id: "p3", nameEs: "Soporte Ergonómico Laptop", nameEn: "Ergonomic Laptop Stand", category: "Office", price: 29, stock: 9 },
  { id: "p4", nameEs: "Lámpara LED de Monitor", nameEn: "LED Monitor Light Bar", category: "Office", price: 42, stock: 7 },
];

const copy = {
  es: {
    eyebrow: "Inspirado en MerkEc Cliente",
    title: "Mini E-commerce & Checkout",
    all: "Todos",
    office: "Oficina",
    add: "+ Agregar",
    cartItems: "Artículos en carrito",
    couponOn: "✓ Cupón MERKEC10 (-10%)",
    couponOff: "Aplicar cupón MERKEC10",
    subtotal: "Subtotal",
    discount: "Descuento (10%)",
    shipping: "Envío",
    freeOver: "(Gratis > $90)",
    tax: "IVA (15%)",
    total: "Total",
    checkout: "Simular confirmación de pedido",
    orderPrefix: "Pedido",
    orderSuffix: "creado y listo para despacho en el Panel Admin.",
    footnote: "Demo interactivo — catálogo y checkout simulados en tiempo real.",
  },
  en: {
    eyebrow: "Inspired by MerkEc Storefront",
    title: "Mini E-commerce & Checkout",
    all: "All",
    office: "Office",
    add: "+ Add",
    cartItems: "Items in cart",
    couponOn: "✓ Coupon MERKEC10 (-10%)",
    couponOff: "Apply coupon MERKEC10",
    subtotal: "Subtotal",
    discount: "Discount (10%)",
    shipping: "Shipping",
    freeOver: "(Free > $90)",
    tax: "Tax (15%)",
    total: "Total",
    checkout: "Simulate order confirmation",
    orderPrefix: "Order",
    orderSuffix: "created and queued for dispatch in the Admin Panel.",
    footnote: "Interactive demo — live simulated catalog and checkout.",
  },
} as const;

export default function EcommerceCheckoutDemo({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = copy[lang];
  const [filter, setFilter] = useState<"All" | "Tech" | "Office">("All");
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p3: 1 });
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const visibleProducts = useMemo(
    () => (filter === "All" ? CATALOG : CATALOG.filter((p) => p.category === filter)),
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

  const catLabels: Record<"All" | "Tech" | "Office", string> = {
    All: t.all,
    Tech: "Tech",
    Office: t.office,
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
        <div className="flex gap-1 rounded-lg border border-charcoal bg-onyx-soft p-1">
          {(["All", "Tech", "Office"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                filter === cat ? "bg-crimson text-ivory" : "text-ivory/65 hover:text-ivory"
              }`}
            >
              {catLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {visibleProducts.map((p) => {
          const qty = cart[p.id] ?? 0;
          const name = lang === "en" ? p.nameEn : p.nameEs;
          return (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-xl border border-charcoal bg-onyx-soft p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-gold/25 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold">
                    {p.category === "Office" ? t.office : "Tech"}
                  </span>
                  <span className="text-xs text-ivory/55">Stock: {p.stock}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-ivory">{name}</p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-gold">
                  ${p.price.toFixed(2)}
                </span>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => updateQty(p.id, 1)}
                    className="rounded-lg border border-charcoal bg-onyx px-3 py-1 text-xs font-semibold text-ivory transition hover:border-crimson hover:bg-crimson"
                  >
                    {t.add}
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 rounded-lg border border-charcoal bg-onyx px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() => updateQty(p.id, -1)}
                      className="flex min-h-7 min-w-7 items-center justify-center text-xs font-bold text-ivory/75 hover:text-ivory"
                      aria-label={`- ${name}`}
                    >
                      −
                    </button>
                    <span className="min-w-4 text-center font-mono text-xs font-bold text-ivory">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(p.id, 1)}
                      className="flex min-h-7 min-w-7 items-center justify-center text-xs font-bold text-ivory/75 hover:text-ivory"
                      aria-label={`+ ${name}`}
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
      <div className="mt-5 rounded-xl border border-charcoal bg-onyx-soft p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ivory/65">
          <span>{t.cartItems} ({summary.items})</span>
          <button
            type="button"
            onClick={() => {
              setCouponApplied((v) => !v);
              setOrderCode(null);
            }}
            className={`rounded-md px-2.5 py-1 font-semibold transition ${
              couponApplied
                ? "border border-gold/40 bg-gold/15 text-gold"
                : "border border-charcoal bg-onyx text-gold hover:border-gold/50"
            }`}
          >
            {couponApplied ? t.couponOn : t.couponOff}
          </button>
        </div>

        <div className="mt-3 space-y-1.5 text-xs text-ivory/80">
          <div className="flex justify-between">
            <span>{t.subtotal}</span>
            <span className="font-mono">${summary.subtotal.toFixed(2)}</span>
          </div>
          {couponApplied && (
            <div className="flex justify-between text-gold">
              <span>{t.discount}</span>
              <span className="font-mono">-${summary.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>{t.shipping} {summary.subtotal >= 90 ? t.freeOver : ""}</span>
            <span className="font-mono">${summary.shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>{t.tax}</span>
            <span className="font-mono">${summary.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-charcoal pt-2 text-sm font-bold text-ivory">
            <span>{t.total}</span>
            <span className="font-mono text-gold">${summary.total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCheckout}
          disabled={summary.items === 0}
          className="mt-4 w-full rounded-xl bg-crimson px-4 py-2.5 text-xs font-bold text-ivory shadow-lg shadow-crimson/20 transition hover:bg-crimson-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t.checkout}
        </button>

        {orderCode && (
          <div className="mt-3 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-center text-xs text-gold">
            {t.orderPrefix} <strong className="font-mono">{orderCode}</strong> {t.orderSuffix}
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-ivory/45">{t.footnote}</p>
    </div>
  );
}
