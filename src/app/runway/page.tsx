"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Download,
  Landmark,
  Menu,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";

type Inputs = {
  cash: number;
  mrr: number;
  growth: number;
  burn: number;
};

type InputKey = keyof Inputs;

type Scenario = {
  name: string;
  description: string;
  values: Inputs;
};

type ProjectionMonth = {
  month: number;
  cash: number;
  revenue: number;
  burn: number;
};

const SCENARIOS: Scenario[] = [
  {
    name: "Bootstrap Lean",
    description: "Efficient growth, close to break-even",
    values: { cash: 180_000, mrr: 24_000, growth: 5, burn: 38_000 },
  },
  {
    name: "Seed Growth",
    description: "A balanced, well-funded growth plan",
    values: { cash: 1_100_000, mrr: 62_000, growth: 10, burn: 112_000 },
  },
  {
    name: "Aggressive Hiring",
    description: "Invest ahead of a steep growth curve",
    values: { cash: 1_650_000, mrr: 58_000, growth: 17, burn: 148_000 },
  },
];

const CONTROLS: {
  key: InputKey;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  suffix?: string;
}[] = [
  {
    key: "cash",
    label: "Starting cash balance",
    description: "Cash available today",
    min: 10_000,
    max: 2_000_000,
    step: 10_000,
    format: compactCurrency,
  },
  {
    key: "mrr",
    label: "Monthly recurring revenue",
    description: "Current contracted revenue",
    min: 0,
    max: 100_000,
    step: 1_000,
    format: compactCurrency,
  },
  {
    key: "growth",
    label: "Monthly growth rate",
    description: "Compounding revenue growth",
    min: 0,
    max: 30,
    step: 1,
    format: (value) => `${value}%`,
  },
  {
    key: "burn",
    label: "Monthly operating burn",
    description: "Total monthly operating costs",
    min: 2_000,
    max: 150_000,
    step: 1_000,
    format: compactCurrency,
  },
];

const INITIAL_INPUTS: Inputs = {
  cash: 620_000,
  mrr: 42_000,
  growth: 6,
  burn: 86_000,
};

function compactCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function exactCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit" }).format(date);
}

function addMonths(date: Date, months: number) {
  const result = new Date(date);
  const wholeMonths = Math.floor(months);
  result.setMonth(result.getMonth() + wholeMonths);
  if (months > wholeMonths) {
    result.setDate(result.getDate() + Math.round((months - wholeMonths) * 30));
  }
  return result;
}

function calculateProjection(inputs: Inputs) {
  const monthlyGrowth = inputs.growth / 100;
  const projection: ProjectionMonth[] = [
    { month: 0, cash: inputs.cash, revenue: inputs.mrr, burn: inputs.burn },
  ];

  for (let month = 1; month <= 12; month += 1) {
    const revenue = inputs.mrr * (1 + monthlyGrowth) ** (month - 1);
    const previousCash = projection[month - 1].cash;
    projection.push({
      month,
      cash: previousCash + revenue - inputs.burn,
      revenue,
      burn: inputs.burn,
    });
  }

  const profitableNow = inputs.mrr >= inputs.burn;
  let zeroCashMonth: number | null = null;
  let breakEvenMonth: number | null = profitableNow ? 0 : null;
  let forecastCash = inputs.cash;

  for (let month = 1; month <= 120 && breakEvenMonth === null; month += 1) {
    const revenue = inputs.mrr * (1 + monthlyGrowth) ** (month - 1);
    const netCashFlow = revenue - inputs.burn;

    if (forecastCash + netCashFlow <= 0) {
      zeroCashMonth =
        month - 1 + (netCashFlow < 0 ? forecastCash / Math.abs(netCashFlow) : 0);
      break;
    }

    forecastCash += netCashFlow;
    if (revenue >= inputs.burn) {
      breakEvenMonth = month;
    }
  }

  return {
    projection,
    profitableNow,
    zeroCashMonth,
    zeroCashDate: zeroCashMonth === null ? null : addMonths(new Date(), zeroCashMonth),
    breakEvenMonth,
    twelveMonthCash: projection[12].cash,
  };
}

function CashProjectionChart({ data }: { data: ProjectionMonth[] }) {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const chartWidth = 800;
  const chartHeight = 300;
  const padding = { top: 26, right: 24, bottom: 40, left: 70 };
  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;
  const values = data.map((item) => item.cash);
  const rawMin = Math.min(0, ...values);
  const rawMax = Math.max(0, ...values);
  const spread = Math.max(rawMax - rawMin, 1);
  const minCash = rawMin - spread * 0.08;
  const maxCash = rawMax + spread * 0.1;
  const x = (month: number) => padding.left + (month / 12) * plotWidth;
  const y = (cash: number) => padding.top + ((maxCash - cash) / (maxCash - minCash)) * plotHeight;
  const points = data.map((item) => ({ ...item, x: x(item.month), y: y(item.cash) }));
  const linePath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const zeroY = y(0);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${zeroY} L ${points[0].x} ${zeroY} Z`;
  const active = hoveredMonth === null ? null : points[hoveredMonth];
  const yTicks = Array.from({ length: 5 }, (_, index) => maxCash - ((maxCash - minCash) / 4) * index);

  return (
    <div className="relative mt-5" onMouseLeave={() => setHoveredMonth(null)}>
      {active && (
        <div
          className="pointer-events-none absolute z-10 min-w-[174px] -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl border border-slate-200 bg-white p-3 shadow-[0_12px_30px_rgba(15,23,42,0.12)]"
          style={{
            left: `${(active.x / chartWidth) * 100}%`,
            top: `${(active.y / chartHeight) * 100}%`,
          }}
        >
          <div className="mb-2 flex items-center justify-between gap-5">
            <span className="text-[11px] font-semibold text-slate-800">{active.month === 0 ? "Today" : `Month ${active.month}`}</span>
            <span className="text-[10px] text-slate-400">{monthLabel(addMonths(new Date(), active.month))}</span>
          </div>
          <p className="font-display text-lg font-semibold tracking-tight text-slate-900">{exactCurrency(active.cash)}</p>
          <div className="mt-2 flex justify-between gap-4 border-t border-slate-100 pt-2 text-[10px]">
            <span className="text-emerald-700">Revenue {exactCurrency(active.revenue)}</span>
            <span className="text-slate-500">Burn {exactCurrency(active.burn)}</span>
          </div>
        </div>
      )}
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="img"
        aria-label="Projected cash balance for the next 12 months"
        className="block h-auto max-h-[330px] w-full overflow-visible"
      >
        <defs>
          <linearGradient id="runway-cash-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.17" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
        </defs>
        {yTicks.map((tick, index) => (
          <g key={index}>
            <line
              x1={padding.left}
              x2={chartWidth - padding.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke={index === 4 ? "#cbd5e1" : "#e2e8f0"}
              strokeDasharray={index === 4 ? undefined : "3 5"}
              strokeWidth="1"
            />
            <text x={padding.left - 10} y={y(tick) + 3} textAnchor="end" fill="#94a3b8" fontSize="10">
              {compactCurrency(tick)}
            </text>
          </g>
        ))}
        <path d={areaPath} fill="url(#runway-cash-fill)" />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#2563EB"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ d: linePath }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        />
        {points.map((point) => (
          <g key={point.month}>
            <text x={point.x} y={chartHeight - 12} textAnchor="middle" fill="#94a3b8" fontSize="10">
              {point.month === 0 ? "Now" : `M${point.month}`}
            </text>
            <circle
              cx={point.x}
              cy={point.y}
              r={active?.month === point.month ? 6 : 3.5}
              fill={active?.month === point.month ? "#fff" : "#2563EB"}
              stroke="#2563EB"
              strokeWidth={active?.month === point.month ? 3 : 1}
              className="cursor-crosshair transition-[r] duration-150"
              tabIndex={0}
              role="button"
              aria-label={`Month ${point.month}, cash ${exactCurrency(point.cash)}, revenue ${exactCurrency(point.revenue)}, burn ${exactCurrency(point.burn)}`}
              onMouseEnter={() => setHoveredMonth(point.month)}
              onFocus={() => setHoveredMonth(point.month)}
              onBlur={() => setHoveredMonth(null)}
            />
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-slate-500">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-600" /> Projected cash</span>
        <span className="flex items-center gap-2"><span className="h-px w-3 border-t border-dashed border-slate-400" /> Zero cash</span>
        <span className="ml-auto hidden text-slate-400 sm:inline">Hover a point for the monthly breakdown</span>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  note,
  tone = "blue",
  icon,
}: {
  label: string;
  value: string;
  note: string;
  tone?: "blue" | "green" | "slate";
  icon: React.ReactNode;
}) {
  const color =
    tone === "green"
      ? "bg-emerald-50 text-emerald-700"
      : tone === "slate"
        ? "bg-slate-100 text-slate-600"
        : "bg-blue-50 text-blue-700";

  return (
    <div className="min-w-0 border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">{label}</p>
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${color}`}>{icon}</span>
      </div>
      <p className="mt-4 truncate font-display text-[25px] font-semibold tracking-[-0.05em] text-slate-900 sm:text-[30px]">{value}</p>
      <p className="mt-1.5 min-h-4 text-[10px] leading-4 text-slate-500">{note}</p>
    </div>
  );
}

export default function RunwayPage() {
  const [inputs, setInputs] = useState<Inputs>(INITIAL_INPUTS);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const animations = useRef<{ stop: () => void }[]>([]);
  const projection = useMemo(() => calculateProjection(inputs), [inputs]);

  function setValue(key: InputKey, value: number) {
    const control = CONTROLS.find((item) => item.key === key);
    if (!control) return;
    const normalized = Math.min(control.max, Math.max(control.min, Number.isFinite(value) ? value : control.min));
    setInputs((current) => ({ ...current, [key]: normalized }));
    setActiveScenario(null);
  }

  function applyScenario(scenario: Scenario) {
    animations.current.forEach((animation) => animation.stop());
    animations.current = [];
    setActiveScenario(scenario.name);
    for (const { key } of CONTROLS) {
      const animation = animate(inputs[key], scenario.values[key], {
        duration: 0.65,
        ease: "easeInOut",
        onUpdate: (value) => {
          setInputs((current) => ({ ...current, [key]: Math.round(value) }));
        },
      });
      animations.current.push(animation);
    }
  }

  function reset() {
    const original: Scenario = {
      name: "Current plan",
      description: "Your starting assumptions",
      values: INITIAL_INPUTS,
    };
    applyScenario(original);
  }

  const runwayMonths = projection.zeroCashMonth;
  const runwayValue = projection.profitableNow
    ? "Default alive"
    : runwayMonths !== null
      ? `${runwayMonths.toFixed(1)} mo`
      : projection.breakEvenMonth !== null
        ? "Cash-positive"
        : "> 10 years";
  const runwayNote = projection.profitableNow
    ? "Recurring revenue covers operating burn"
    : runwayMonths !== null
      ? "At the current growth and burn rate"
      : projection.breakEvenMonth !== null
        ? `Break-even projected in ${projection.breakEvenMonth} months`
        : "No cash-out in the 120-month forecast";
  const dateValue = projection.profitableNow
    ? "Not projected"
    : projection.zeroCashDate
      ? monthLabel(projection.zeroCashDate)
      : projection.breakEvenMonth !== null
        ? "Not projected"
        : "Beyond 10 years";

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      style={{ colorScheme: "light" }}
    >
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-[#F8FAFC]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-10">
          <a href="#overview" className="flex items-center gap-2.5" aria-label="Northstar Runway home">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white"><Landmark size={16} strokeWidth={2} /></span>
            <span className="font-display text-[14px] font-semibold tracking-[-0.03em]">northstar<span className="font-normal text-slate-400"> / runway</span></span>
          </a>
          <div className="hidden items-center gap-7 text-[11px] font-medium text-slate-500 md:flex">
            <a href="#assumptions" className="transition hover:text-slate-900">Assumptions</a>
            <a href="#projection" className="transition hover:text-slate-900">Projection</a>
            <a href="#scenarios" className="transition hover:text-slate-900">Scenarios</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 text-[10px] text-slate-400 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Model live</span>
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 border border-slate-200 bg-white px-3 py-2 text-[10px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900">
              <RotateCcw size={12} /> <span className="hidden sm:inline">Reset model</span><span className="sm:hidden">Reset</span>
            </button>
          </div>
        </nav>
      </header>

      <main id="overview" className="mx-auto max-w-[1440px] px-4 sm:px-7 lg:px-10">
        <section className="border-b border-slate-200 py-8 sm:py-10">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.19em] text-blue-700"><span className="h-px w-5 bg-blue-600" /> Finance workspace <span className="text-slate-300">/</span> Planning tool</p>
              <h1 className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.065em] text-slate-900 sm:text-[48px]">Know your runway.<br className="hidden sm:block" /> <span className="text-slate-400">Choose your next move.</span></h1>
              <p className="mt-3 max-w-[550px] text-sm leading-6 text-slate-500">A clear view of your cash position, built around the numbers that actually move your business.</p>
            </div>
            <div className="flex items-center gap-3 border border-slate-200 bg-white px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><TrendingUp size={17} /></span>
              <div><p className="text-[9px] font-medium uppercase tracking-[0.14em] text-slate-400">Planning horizon</p><p className="mt-1 text-xs font-medium text-slate-800">12 months · monthly view</p></div>
              <ChevronDown size={14} className="ml-3 text-slate-400" />
            </div>
          </div>
        </section>

        <section id="scenarios" className="border-b border-slate-200 py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Sparkles size={14} /></span><div><h2 className="text-[11px] font-semibold text-slate-800">Start with a scenario</h2><p className="text-[9px] text-slate-400">A quick baseline. Tune it to your business.</p></div></div>
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((scenario) => {
                const selected = activeScenario === scenario.name;
                return (
                  <button
                    key={scenario.name}
                    type="button"
                    title={scenario.description}
                    onClick={() => applyScenario(scenario)}
                    className={`relative overflow-hidden border px-3 py-2 text-left transition ${selected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"}`}
                  >
                    <span className="block text-[10px] font-medium">{scenario.name}</span>
                    <span className={`mt-0.5 hidden text-[8px] sm:block ${selected ? "text-blue-100" : "text-slate-400"}`}>{scenario.description}</span>
                    {selected && <motion.span layoutId="scenario-check" className="absolute right-2 top-2 text-blue-100"><Check size={11} /></motion.span>}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <div className="grid gap-5 py-5 lg:grid-cols-[350px_minmax(0,1fr)] xl:grid-cols-[375px_minmax(0,1fr)]">
          <section id="assumptions" className="h-fit border border-slate-200 bg-white">
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
              <div><p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">Model inputs</p><h2 className="mt-1 font-display text-base font-semibold tracking-tight text-slate-900">Your assumptions</h2></div>
              <button type="button" title="Reset to original assumptions" onClick={reset} className="flex h-8 w-8 items-center justify-center border border-slate-200 text-slate-400 transition hover:text-slate-700"><RotateCcw size={13} /></button>
            </div>
            <div className="space-y-6 p-5">
              {CONTROLS.map((control) => {
                const value = inputs[control.key];
                const displayValue = control.format(value);
                const inputValue = control.key === "growth" ? `${value}%` : displayValue;
                return (
                  <div key={control.key}>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div><label htmlFor={`range-${control.key}`} className="block text-[11px] font-medium text-slate-800">{control.label}</label><p className="mt-0.5 text-[9px] text-slate-400">{control.description}</p></div>
                      <label className="flex h-8 shrink-0 items-center border border-slate-200 bg-slate-50 px-2.5 focus-within:border-blue-400">
                        <span className="mr-1 text-[10px] text-slate-400">{control.key === "growth" ? "" : "$"}</span>
                        <input
                          aria-label={`${control.label} direct value`}
                          type="number"
                          min={control.min}
                          max={control.max}
                          step={control.step}
                          value={value}
                          onChange={(event) => setValue(control.key, Number(event.target.value))}
                          className="w-[76px] bg-transparent text-right font-mono text-[11px] font-medium text-slate-800 outline-none"
                        />
                        {control.key === "growth" && <span className="ml-1 text-[10px] text-slate-400">%</span>}
                      </label>
                    </div>
                    <input
                      id={`range-${control.key}`}
                      type="range"
                      min={control.min}
                      max={control.max}
                      step={control.step}
                      value={value}
                      onChange={(event) => setValue(control.key, Number(event.target.value))}
                      aria-label={control.label}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600"
                    />
                    <div className="mt-1.5 flex justify-between font-mono text-[8px] text-slate-400">
                      <span>{control.format(control.min)}</span><span>{control.format(control.max)}</span>
                    </div>
                    <span className="sr-only">{inputValue}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-3.5">
              <p className="flex items-start gap-2 text-[9px] leading-4 text-slate-500"><CircleHelp size={13} className="mt-px shrink-0 text-slate-400" />Revenue compounds monthly at your selected growth rate. Burn stays flat in this simplified model.</p>
            </div>
          </section>

          <div className="min-w-0 space-y-5">
            <section aria-label="Runway analytics" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <MetricCard
                label="Cash runway"
                value={runwayValue}
                note={runwayNote}
                tone={projection.profitableNow || projection.breakEvenMonth !== null ? "green" : "blue"}
                icon={projection.profitableNow || projection.breakEvenMonth !== null ? <Check size={15} /> : <ArrowDownRight size={15} />}
              />
              <MetricCard
                label="Zero-cash date"
                value={dateValue}
                note={projection.zeroCashDate ? "Estimated at current assumptions" : "Based on the current revenue path"}
                tone={projection.zeroCashDate ? "slate" : "green"}
                icon={<Landmark size={14} />}
              />
              <MetricCard
                label="Cash in 12 months"
                value={compactCurrency(projection.twelveMonthCash)}
                note={projection.twelveMonthCash >= inputs.cash ? "Balance grows over this period" : "After projected operating costs"}
                tone={projection.twelveMonthCash >= 0 ? "green" : "slate"}
                icon={projection.twelveMonthCash >= inputs.cash ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
              />
            </section>

            <section id="projection" className="border border-slate-200 bg-white">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
                <div><p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">Cash forecast</p><h2 className="mt-1 font-display text-base font-semibold tracking-tight text-slate-900">12-month projection</h2></div>
                <div className="flex items-center gap-2 self-start border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[9px] text-slate-500 sm:self-auto"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Live model <span className="text-slate-300">·</span> USD</div>
              </div>
              <div className="p-3 sm:p-5">
                <CashProjectionChart data={projection.projection} />
              </div>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 border border-slate-200 bg-white px-4 py-3.5">
                <span className="flex h-8 w-8 items-center justify-center bg-emerald-50 text-emerald-700"><TrendingUp size={15} /></span>
                <div className="min-w-0"><p className="text-[9px] text-slate-400">Projected MRR · month 12</p><p className="mt-0.5 truncate font-mono text-sm font-medium text-slate-800">{exactCurrency(inputs.mrr * (1 + inputs.growth / 100) ** 11)}</p></div>
                <span className="ml-auto text-[9px] text-emerald-700">+{inputs.growth}% / mo</span>
              </div>
              <div className="flex items-center gap-3 border border-slate-200 bg-white px-4 py-3.5">
                <span className="flex h-8 w-8 items-center justify-center bg-blue-50 text-blue-700"><ArrowRight size={15} /></span>
                <div className="min-w-0"><p className="text-[9px] text-slate-400">Net burn · today</p><p className="mt-0.5 truncate font-mono text-sm font-medium text-slate-800">{exactCurrency(inputs.burn - inputs.mrr)}<span className="ml-1 font-sans text-[9px] font-normal text-slate-400">/ month</span></p></div>
                <span className={`ml-auto text-[9px] ${inputs.mrr >= inputs.burn ? "text-emerald-700" : "text-slate-400"}`}>{inputs.mrr >= inputs.burn ? "Profitable" : "Current plan"}</span>
              </div>
            </section>
          </div>
        </div>

        <section className="mb-8 flex flex-col justify-between gap-3 border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-center gap-2.5"><span className="flex h-7 w-7 items-center justify-center bg-slate-100 text-slate-500"><Download size={13} /></span><p className="text-[10px] text-slate-500">Your assumptions are for planning purposes and stay in this browser session.</p></div>
          <button type="button" onClick={() => window.print()} className="self-start border border-slate-200 px-3 py-2 text-[10px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900 sm:self-auto">Print this forecast</button>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 text-[9px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
          <a href="#overview" className="flex items-center gap-2 font-display text-[11px] font-semibold text-slate-700"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white"><Landmark size={12} /></span> northstar <span className="font-normal text-slate-400">/ runway</span></a>
          <p>Planning model only. Forecasts are illustrative and are not financial advice.</p>
          <div className="flex items-center gap-4"><a href="#assumptions" className="transition hover:text-slate-700">Assumptions</a><a href="#projection" className="transition hover:text-slate-700">Projection</a><a href="#scenarios" className="transition hover:text-slate-700">Scenarios</a></div>
        </div>
      </footer>
    </div>
  );
}
