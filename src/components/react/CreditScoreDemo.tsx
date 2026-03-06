import { useState, useMemo } from "react";

/** Simple credit-score simulator — interactive demo for prospects. */
export default function CreditScoreDemo() {
  const [income, setIncome] = useState(3500);
  const [debt, setDebt] = useState(800);
  const [history, setHistory] = useState(36); // months

  const score = useMemo(() => {
    const debtRatio = debt / (income || 1);
    let base = 450;
    base += Math.min(history, 120) * 1.5;       // max +180
    base += Math.max(0, 1 - debtRatio) * 200;   // max +200
    base += income > 5000 ? 30 : income > 2000 ? 15 : 0;
    return Math.round(Math.min(850, Math.max(300, base)));
  }, [income, debt, history]);

  const scoreColor =
    score >= 700
      ? "text-emerald-400"
      : score >= 550
        ? "text-amber-400"
        : "text-red-400";

  const scoreLabel =
    score >= 700
      ? "Excelente"
      : score >= 550
        ? "Regular"
        : "Riesgo";

  const ringPercent = ((score - 300) / 550) * 100;

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
      <h3 className="text-lg font-bold text-white">Simulador de Score Crediticio</h3>
      <p className="mt-1 text-sm text-slate-400">
        Ajusta los parámetros y observa cómo varía el puntaje en tiempo real.
      </p>

      {/* Score display */}
      <div className="my-8 flex flex-col items-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* Background ring */}
          <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-800" />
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
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="text-center">
            <span className={`text-4xl font-extrabold ${scoreColor}`}>{score}</span>
            <span className="block text-xs text-slate-400">{scoreLabel}</span>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-5">
        <SliderField
          label="Ingreso mensual"
          value={income}
          onChange={setIncome}
          min={500}
          max={15000}
          step={100}
          format={(v) => `S/ ${v.toLocaleString()}`}
        />
        <SliderField
          label="Deuda actual"
          value={debt}
          onChange={setDebt}
          min={0}
          max={10000}
          step={100}
          format={(v) => `S/ ${v.toLocaleString()}`}
        />
        <SliderField
          label="Historial crediticio"
          value={history}
          onChange={setHistory}
          min={0}
          max={120}
          step={1}
          format={(v) => `${v} meses`}
        />
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        Demo ilustrativo — no representa un modelo de scoring real.
      </p>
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
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono font-semibold text-red-300">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-red-500 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-500 [&::-webkit-slider-thumb]:shadow-lg"
      />
    </div>
  );
}
