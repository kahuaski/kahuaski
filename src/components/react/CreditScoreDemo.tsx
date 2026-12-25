import { useState, useMemo } from "react";

const copy = {
  es: {
    eyebrow: "Fintech · Motor de Riesgo",
    title: "Simulador de Score Crediticio",
    subtitle: "Ajusta los parámetros y observa cómo varía el puntaje en tiempo real.",
    excellent: "Excelente",
    fair: "Regular",
    risk: "Riesgo",
    income: "Ingreso mensual",
    debt: "Deuda actual",
    history: "Historial crediticio",
    months: "meses",
    footnote: "Demo ilustrativo — no representa un modelo de scoring real.",
  },
  en: {
    eyebrow: "Fintech · Risk Engine",
    title: "Credit Score Simulator",
    subtitle: "Adjust the inputs and watch the real-time risk score update.",
    excellent: "Excellent",
    fair: "Fair",
    risk: "High Risk",
    income: "Monthly income",
    debt: "Current debt",
    history: "Credit history",
    months: "months",
    footnote: "Illustrative demo — does not represent a live underwriting model.",
  },
} as const;

export default function CreditScoreDemo({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = copy[lang];
  const [income, setIncome] = useState(3500);
  const [debt, setDebt] = useState(800);
  const [history, setHistory] = useState(36);

  const score = useMemo(() => {
    const debtRatio = debt / (income || 1);
    let base = 450;
    base += Math.min(history, 120) * 1.5;
    base += Math.max(0, 1 - debtRatio) * 200;
    base += income > 5000 ? 30 : income > 2000 ? 15 : 0;
    return Math.round(Math.min(850, Math.max(300, base)));
  }, [income, debt, history]);

  const scoreColor =
    score >= 700
      ? "text-gold-light"
      : score >= 550
        ? "text-ivory"
        : "text-crimson-light";

  const scoreLabel =
    score >= 700
      ? t.excellent
      : score >= 550
        ? t.fair
        : t.risk;

  const ringPercent = ((score - 300) / 550) * 100;

  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-onyx p-4 shadow-2xl sm:p-8">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
        {t.eyebrow}
      </span>
      <h3 className="text-lg font-bold text-ivory">{t.title}</h3>
      <p className="mt-1 text-sm text-ivory/65">{t.subtitle}</p>

      {/* Score display */}
      <div className="my-8 flex flex-col items-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-charcoal" />
            <circle
              cx="60" cy="60" r="52" fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              stroke="url(#scoreGrad)"
              strokeDasharray={`${ringPercent * 3.27} 327`}
              style={{ transition: "stroke-dasharray 0.5s ease" }}
            />
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C82323" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
          </svg>
          <div className="text-center">
            <span className={`text-4xl font-extrabold ${scoreColor}`}>{score}</span>
            <span className="block text-xs text-ivory/65">{scoreLabel}</span>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-5">
        <SliderField
          label={t.income}
          value={income}
          onChange={setIncome}
          min={500}
          max={15000}
          step={100}
          format={(v) => `$${v.toLocaleString()}`}
        />
        <SliderField
          label={t.debt}
          value={debt}
          onChange={setDebt}
          min={0}
          max={10000}
          step={100}
          format={(v) => `$${v.toLocaleString()}`}
        />
        <SliderField
          label={t.history}
          value={history}
          onChange={setHistory}
          min={0}
          max={120}
          step={1}
          format={(v) => `${v} ${t.months}`}
        />
      </div>

      <p className="mt-6 text-center text-xs text-ivory/45">{t.footnote}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}) {
  const sliderId = `credit-slider-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={sliderId} className="text-ivory/80">{label}</label>
        <span className="font-mono font-semibold text-gold">{format(value)}</span>
      </div>
      <input
        id={sliderId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-charcoal accent-crimson [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-crimson [&::-webkit-slider-thumb]:shadow-lg"
      />
    </div>
  );
}
