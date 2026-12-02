"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Layers3,
  Menu,
  MoveUpRight,
  PenTool,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";

type Category = "All" | "Fintech" | "AI SaaS" | "E-Commerce";

type CaseStudy = {
  name: string;
  category: Exclude<Category, "All">;
  descriptor: string;
  result: string;
  resultLabel: string;
  year: string;
  visual: "ledger" | "orbit" | "form" | "field";
  detail: string;
  services: string[];
};

const categories: Category[] = ["All", "Fintech", "AI SaaS", "E-Commerce"];

const caseStudies: CaseStudy[] = [
  {
    name: "Ledger & Loom",
    category: "Fintech",
    descriptor: "A new standard for small-business money.",
    result: "+38%",
    resultLabel: "qualified applications",
    year: "2025",
    visual: "ledger",
    detail:
      "Ledger & Loom had a product people loved and a story that made them work too hard to understand it. We rebuilt the onboarding journey around the founder's real first question: where is my cash going?",
    services: ["Positioning", "Product strategy", "Conversion design"],
  },
  {
    name: "Orbit Intelligence",
    category: "AI SaaS",
    descriptor: "From powerful engine to indispensable product.",
    result: "2.4×",
    resultLabel: "activation in week one",
    year: "2025",
    visual: "orbit",
    detail:
      "Orbit's AI could do extraordinary work, but new users never got to the moment that proved it. We designed a guided first-run experience that makes the product's value felt before it's explained.",
    services: ["Product narrative", "UX research", "Rapid prototyping"],
  },
  {
    name: "Forma Objects",
    category: "E-Commerce",
    descriptor: "A considered digital home for everyday design.",
    result: "+27%",
    resultLabel: "average order value",
    year: "2024",
    visual: "form",
    detail:
      "A thoughtful collection deserved more than a standard storefront. We brought the tactile quality of Forma's objects into a calmer shopping experience, with product stories that give people a reason to stay.",
    services: ["Commerce strategy", "Art direction", "Shopify experience"],
  },
  {
    name: "Fieldnotes",
    category: "AI SaaS",
    descriptor: "Research that moves at the speed of a thought.",
    result: "61%",
    resultLabel: "less time to first insight",
    year: "2024",
    visual: "field",
    detail:
      "Fieldnotes helps product teams turn scattered customer conversations into shared conviction. We shaped the product around the research rituals teams already had, then made the next step impossible to miss.",
    services: ["Product strategy", "Interface design", "Design system"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Audit & Strategy",
    summary: "Find the signal in what you already know.",
    description:
      "We get close to your customers, product, and numbers. Together, we make the hard choices about what to say, what to build, and where the opportunity really lives.",
    deliverable: "Opportunity map",
    previewTitle: "The opportunity, in focus",
    previewText: "A shared point of view. A smaller, sharper set of bets.",
    icon: Compass,
    bullets: ["Customer & market interviews", "Journey and funnel review", "Positioning & opportunity map"],
  },
  {
    number: "02",
    title: "Rapid Prototype",
    summary: "Make the important thing real, early.",
    description:
      "We turn the strategy into a tangible experience quickly. You see the direction, try it with real people, and learn what to improve before the expensive parts begin.",
    deliverable: "Testable prototype",
    previewTitle: "Proof before polish",
    previewText: "A high-fidelity prototype, ready to put in someone's hands.",
    icon: PenTool,
    bullets: ["Core flows & interaction design", "Clickable high-fidelity prototype", "Usability sessions & iteration"],
  },
  {
    number: "03",
    title: "Launch & Scale",
    summary: "Ship the work. Learn from what happens.",
    description:
      "We help your team bring the work to market with thoughtful details intact, then follow the numbers and the feedback to make the next move count.",
    deliverable: "Launch playbook",
    previewTitle: "Built to keep getting better",
    previewText: "A confident release and a clear view of what comes next.",
    icon: BarChart3,
    bullets: ["Production-ready design system", "Launch support & team handoff", "Measurement plan & growth loops"],
  },
];

const faqs = [
  {
    question: "Who do you work best with?",
    answer:
      "We partner with ambitious product teams at the moment when the next move matters: a new market, a new product, a stalled funnel, or a story that no longer fits. Most of our clients are founder-led or have a small, decisive product team.",
  },
  {
    question: "How long does an engagement take?",
    answer:
      "A focused strategy and prototype engagement usually takes four to six weeks. Larger product or growth programs are shaped around your release calendar. We agree on the outcome and the pace together before we start.",
  },
  {
    question: "Do you work with teams outside the US?",
    answer:
      "Absolutely. Our studio works remotely with teams across North America and Europe. We keep collaboration intentional: a few useful working sessions, clear written decisions, and plenty of uninterrupted making time.",
  },
  {
    question: "What happens on the discovery call?",
    answer:
      "It's a relaxed, 30-minute conversation about where the product is today and what you want to change. We'll ask a few good questions, share an initial point of view, and be honest about whether we're the right studio to help.",
  },
];

function CaseVisual({ kind }: { kind: CaseStudy["visual"] }) {
  if (kind === "ledger") {
    return (
      <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-[#e8ebe4] p-5 sm:min-h-[320px]">
        <div className="absolute -left-12 top-8 h-48 w-48 rounded-full border border-emerald-900/10" />
        <div className="absolute -left-4 top-16 h-36 w-36 rounded-full border border-emerald-900/10" />
        <div className="absolute right-8 top-8 font-serif text-[10px] uppercase tracking-[0.3em] text-emerald-900/50">Money, in perspective</div>
        <motion.div
          initial={{ y: 7, rotate: -2 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true }}
          className="relative z-10 w-full max-w-[330px] rounded-xl border border-stone-300 bg-[#fbfaf6] p-5 shadow-[0_24px_60px_rgba(27,48,38,0.12)]"
        >
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <span className="font-serif text-lg text-[#20372c]">ledger & loom</span>
            <span className="rounded-full bg-emerald-900 px-2.5 py-1 text-[8px] uppercase tracking-wider text-white">Overview</span>
          </div>
          <div className="pt-4">
            <p className="text-[9px] uppercase tracking-[0.16em] text-stone-400">Available balance</p>
            <div className="mt-1 flex items-end justify-between">
              <span className="font-serif text-3xl tracking-tight text-[#20372c]">$48,260<span className="text-lg">.00</span></span>
              <span className="mb-1 flex items-center gap-1 text-[9px] text-emerald-700"><ArrowUpRight size={11} /> 8.2%</span>
            </div>
          </div>
          <div className="mt-5 flex h-[54px] items-end gap-1.5">
            {[22, 32, 27, 44, 37, 56, 49, 66, 54, 80, 68, 96, 73, 84, 100].map((height, index) => (
              <motion.span
                key={index}
                initial={{ height: 0 }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.025 }}
                className={`flex-1 rounded-t-sm ${index === 11 ? "bg-emerald-700" : "bg-emerald-900/15"}`}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[8px] text-stone-400"><span>MON 03</span><span>MON 10</span><span>MON 17</span><span>MON 24</span></div>
        </motion.div>
        <div className="absolute bottom-7 left-7 flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-emerald-950/50">
          <span className="h-px w-5 bg-emerald-900/40" /> Clear by design
        </div>
      </div>
    );
  }

  if (kind === "orbit") {
    return (
      <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-[#dce9e7] p-5 sm:min-h-[320px]">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#46665b 0.6px, transparent 0.6px)", backgroundSize: "16px 16px" }} />
        <div className="absolute left-7 top-7 font-mono text-[9px] uppercase tracking-[0.18em] text-[#45675c]">Orbit / workspace</div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute h-[230px] w-[230px] rounded-full border border-[#54756b]/20 sm:h-[280px] sm:w-[280px]"
        >
          <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 rounded-full bg-[#059669] ring-4 ring-[#059669]/15" />
        </motion.div>
        <div className="absolute h-[170px] w-[170px] rounded-full border border-[#54756b]/25" />
        <div className="absolute h-[110px] w-[110px] rounded-full border border-[#54756b]/25" />
        <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#164e3c] text-[#e2f1e7] shadow-[0_0_50px_rgba(5,150,105,0.25)]">
          <Sparkles size={25} strokeWidth={1.4} />
        </div>
        <div className="absolute bottom-6 left-6 rounded-lg border border-[#c2d5ce] bg-[#edf4f0] px-3 py-2 text-[9px] text-[#37584d]">
          <span className="block font-medium">First insight found</span><span className="mt-0.5 block text-[#688176]">Pattern across 4,218 responses</span>
        </div>
        <div className="absolute right-6 top-1/2 rounded-lg border border-[#c2d5ce] bg-[#edf4f0] px-3 py-2 text-[9px] text-[#37584d]">
          <span className="block font-medium">Audience signal</span><span className="mt-0.5 block text-[#688176]">High confidence · 94%</span>
        </div>
      </div>
    );
  }

  if (kind === "form") {
    return (
      <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-[#eadfd0] p-5 sm:min-h-[320px]">
        <div className="absolute left-8 top-8 font-serif text-[11px] italic text-[#765f4a]">Objects for the everyday.</div>
        <div className="absolute bottom-0 left-[14%] h-[78%] w-[30%] rounded-t-[48%] bg-[#b4774e] shadow-[inset_-18px_0_28px_rgba(71,43,29,0.12)]" />
        <div className="absolute bottom-[10%] left-[18%] h-[66%] w-[22%] rounded-t-[48%] bg-[#d5a77e]" />
        <div className="absolute bottom-[8%] right-[17%] h-[58%] w-[28%] rounded-t-[45%] bg-[#687b60] shadow-[inset_-16px_0_24px_rgba(34,54,30,0.13)]" />
        <div className="absolute bottom-[8%] right-[25%] h-[70%] w-[12%] rounded-t-full bg-[#819174]" />
        <div className="absolute bottom-[7%] left-0 right-0 h-4 bg-[#c4ad93]" />
        <div className="absolute bottom-6 right-6 rounded-full bg-[#f7f2e9]/85 px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-[#665342]">Made to stay</div>
        <span className="absolute right-[35%] top-[23%] h-10 w-10 rounded-full bg-[#f8f2e9]/50 blur-xl" />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-[#e5e8dc] p-5 sm:min-h-[320px]">
      <div className="absolute left-0 top-0 h-44 w-44 rounded-full bg-[#b9c9ad]/60 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#c9d4c3]/80 blur-3xl" />
      <div className="relative z-10 w-full max-w-[365px] rounded-xl border border-[#d6dbd0] bg-[#f5f5ee] p-4 shadow-[0_24px_60px_rgba(39,53,39,0.12)] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#e1e4dc] pb-3">
          <span className="font-serif text-sm text-[#324339]">Fieldnotes / Research digest</span>
          <span className="rounded-full bg-[#e1eadf] px-2 py-1 text-[8px] text-[#4c694e]">April 2025</span>
        </div>
        <p className="mt-4 font-serif text-lg leading-6 text-[#29382e]">People don&apos;t want more dashboards. They want to know what to do next.</p>
        <div className="mt-4 space-y-2.5">
          {[
            ["01", "Decision confidence", 85],
            ["02", "Time to first value", 69],
            ["03", "Shared context", 52],
          ].map(([number, label, width]) => (
            <div key={number as string} className="flex items-center gap-2.5">
              <span className="font-mono text-[8px] text-[#94a094]">{number as string}</span>
              <span className="w-[116px] text-[9px] text-[#5b685d]">{label as string}</span>
              <div className="h-1.5 flex-1 rounded-full bg-[#e1e5de]"><motion.div initial={{ width: 0 }} whileInView={{ width: `${width}%` }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="h-full rounded-full bg-[#65836a]" /></div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-[#e1e4dc] pt-3 text-[8px] text-[#778176]">Synthesis complete · 42 interviews · 6 themes</div>
      </div>
      <div className="absolute bottom-6 left-6 text-[9px] uppercase tracking-[0.18em] text-[#69776a]">Listen closer</div>
    </div>
  );
}

function DiscoveryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState("Product strategy");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  function submitDiscovery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function close() {
    onClose();
    window.setTimeout(() => setSubmitted(false), 250);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111827]/45 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="discovery-title"
            className="relative w-full max-w-[510px] overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 text-[#111827] shadow-[0_30px_90px_rgba(17,24,39,0.2)] sm:p-9"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
          >
            <button type="button" onClick={close} aria-label="Close dialog" className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:bg-white hover:text-[#111827]">
              <X size={16} />
            </button>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="confirmed" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="py-7 text-center">
                  <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={23} /></span>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">A good first step</p>
                  <h2 id="discovery-title" className="font-serif text-3xl tracking-tight">We&apos;ll be in touch.</h2>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-stone-500">Thanks for reaching out about {service.toLowerCase()}. We&apos;ll follow up within one working day to find a time.</p>
                  <button type="button" onClick={close} className="mt-7 rounded-full bg-[#111827] px-6 py-3 text-xs font-medium text-white transition hover:bg-emerald-800">Back to the studio</button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">A conversation, not a pitch</p>
                  <h2 id="discovery-title" className="font-serif pr-9 text-3xl tracking-tight sm:text-[2.1rem]">Let&apos;s find the interesting part.</h2>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-stone-500">Tell us a little about what you&apos;re working through. We&apos;ll take it from there.</p>
                  <form onSubmit={submitDiscovery} className="mt-7 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block text-[11px] font-medium text-stone-600">Your name
                        <input required autoComplete="name" name="name" placeholder="Alex Morgan" className="mt-1.5 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-3 text-sm text-[#111827] outline-none transition placeholder:text-stone-300 focus:border-emerald-700/60" />
                      </label>
                      <label className="block text-[11px] font-medium text-stone-600">Work email
                        <input required type="email" autoComplete="email" name="email" placeholder="alex@company.com" className="mt-1.5 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-3 text-sm text-[#111827] outline-none transition placeholder:text-stone-300 focus:border-emerald-700/60" />
                      </label>
                    </div>
                    <label className="block text-[11px] font-medium text-stone-600">What would you like to explore?
                      <span className="relative mt-1.5 block">
                        <select value={service} onChange={(event) => setService(event.target.value)} className="w-full appearance-none rounded-lg border border-stone-200 bg-white px-3.5 py-3 text-sm text-[#111827] outline-none transition focus:border-emerald-700/60">
                          <option>Product strategy</option>
                          <option>Growth & conversion</option>
                          <option>Product design</option>
                          <option>Something else</option>
                        </select>
                        <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      </span>
                    </label>
                    <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800">
                      Book a discovery call <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                  <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-stone-400"><Clock3 size={11} /> 30 minutes · No prep needed</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function VanguardPage() {
  const [category, setCategory] = useState<Category>("All");
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [impact, setImpact] = useState(32);

  useEffect(() => {
    if (!activeCase) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCase]);

  const visibleCases = category === "All" ? caseStudies : caseStudies.filter((item) => item.category === category);
  const currentStep = processSteps[activeStep];
  const StepIcon = currentStep.icon;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827] antialiased selection:bg-emerald-200 selection:text-emerald-950">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF9F6]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Vanguard Studio home">
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#111827] text-[#FAF9F6]">
              <span className="absolute inset-[5px] rounded-full border border-white/40" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-serif text-[17px] font-medium tracking-[-0.03em]">Vanguard <span className="text-stone-400">Studio</span></span>
          </a>
          <div className="hidden items-center gap-8 text-[12px] text-stone-600 lg:flex">
            <a href="#work" className="transition hover:text-emerald-800">Selected Work</a>
            <a href="#capabilities" className="transition hover:text-emerald-800">Capabilities</a>
            <a href="#process" className="transition hover:text-emerald-800">Process</a>
            <a href="#faq" className="transition hover:text-emerald-800">FAQ</a>
          </div>
          <button type="button" onClick={() => setModalOpen(true)} className="hidden items-center gap-2 rounded-full bg-emerald-700 px-4 py-2.5 text-[11px] font-medium text-white transition hover:bg-emerald-800 sm:flex">
            Book Discovery Call <ArrowUpRight size={13} />
          </button>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)} className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-[#111827] sm:hidden">
            {menuOpen ? <X size={16} /> : <Menu size={17} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-stone-200 bg-[#FAF9F6] sm:hidden">
              <div className="space-y-1 px-5 py-4">
                {[["Selected Work", "#work"], ["Capabilities", "#capabilities"], ["Process", "#process"], ["FAQ", "#faq"]].map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm text-stone-700 hover:bg-stone-100">{label}</a>
                ))}
                <button type="button" onClick={() => { setMenuOpen(false); setModalOpen(true); }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-medium text-white">
                  Book Discovery Call <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-stone-200 bg-white/70 px-3 py-2 text-[10px] font-medium text-stone-600">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" /></span>
              2 Client Slots Open for Q1
            </div>
            <h1 className="max-w-[740px] font-serif text-[clamp(3.2rem,7.3vw,6.65rem)] font-medium leading-[0.96] tracking-[-0.065em] text-[#111827]">
              We Turn Complex Products Into <span className="italic text-emerald-800">Category Leaders.</span>
            </h1>
            <p className="mt-7 max-w-[480px] text-base leading-7 text-stone-600 sm:text-[17px] sm:leading-8">
              An independent growth and product design studio for teams with something important to change.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={() => setModalOpen(true)} className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800">
                Book a discovery call <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-6 py-3.5 text-sm text-[#111827] transition hover:border-stone-400 hover:bg-white">
                Explore selected work <ArrowDownRight size={15} />
              </a>
            </div>
            <div className="mt-9 flex items-center gap-3 text-[11px] text-stone-500">
              <div className="flex -space-x-2">
                {["bg-[#d6b49b]", "bg-[#9fb5a7]", "bg-[#d8c690]"].map((color, index) => (
                  <span key={index} className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FAF9F6] ${color} text-[9px] font-medium text-[#23372b]`}>{["J", "M", "A"][index]}</span>
                ))}
              </div>
              <span>Small senior team. Thoughtful work. Measurable change.</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }} className="relative">
            <div className="absolute -right-3 -top-3 z-10 flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full bg-emerald-800 text-center text-[#eff7ef] shadow-lg sm:-right-5 sm:-top-5">
              <span className="font-serif text-lg leading-none">01</span><span className="mt-1 text-[7px] uppercase tracking-[0.14em]">Studio note</span>
            </div>
            <div className="relative overflow-hidden rounded-[3px] bg-[#d8dfd3]">
              <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(115deg, transparent 22%, rgba(35,65,47,.09) 22.2%, transparent 22.6%), linear-gradient(25deg, transparent 58%, rgba(35,65,47,.08) 58.2%, transparent 58.5%)" }} />
              <div className="relative flex min-h-[350px] items-center justify-center px-6 pb-24 pt-10 sm:min-h-[475px]">
                <div className="absolute left-[13%] top-[14%] h-[230px] w-[230px] rounded-full border border-emerald-950/10 sm:h-[290px] sm:w-[290px]" />
                <div className="absolute left-[22%] top-[23%] h-[165px] w-[165px] rounded-full border border-emerald-950/10 sm:h-[210px] sm:w-[210px]" />
                <div className="relative z-10 max-w-[310px] text-center">
                  <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-900/15 bg-[#f6f5ee]/70 text-emerald-800"><Compass size={21} strokeWidth={1.4} /></span>
                  <p className="font-serif text-3xl leading-tight tracking-[-0.04em] text-[#1d3529] sm:text-[40px]">Clarity is a growth strategy.</p>
                  <p className="mx-auto mt-3 max-w-[230px] text-[10px] leading-5 text-[#526458]">Make the complex feel inevitable. Make the next move matter.</p>
                </div>
                <div className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[0.19em] text-emerald-950/50">Vanguard / Fieldwork 2025</div>
                <div className="absolute bottom-5 right-5 flex items-center gap-1 text-[8px] uppercase tracking-[0.16em] text-emerald-950/50"><span className="h-px w-4 bg-emerald-900/40" /> Vol. 01</div>
              </div>
              <div className="relative border-t border-emerald-950/10 bg-[#f7f6f0] p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-stone-500">ROI & conversion impact</p>
                    <p className="mt-1.5 font-serif text-[19px] tracking-tight text-[#111827]">A sharper journey, by the numbers.</p>
                  </div>
                  <div className="flex items-center gap-2 self-start rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[9px] text-stone-500 sm:self-auto">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> Forecast model
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-[1fr_auto] items-end gap-x-4">
                  <div>
                    <div className="flex items-end gap-2">
                      <motion.span key={impact} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-4xl tracking-[-0.06em] text-emerald-800 sm:text-[46px]">+{Math.round(impact * 1.18)}%</motion.span>
                      <span className="mb-1.5 text-[10px] text-stone-500">conversion lift</span>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="whitespace-nowrap text-[9px] text-stone-400">Journey clarity</span>
                      <input aria-label="Journey clarity forecast" type="range" min="10" max="60" value={impact} onChange={(event) => setImpact(Number(event.target.value))} className="h-1 w-full cursor-pointer accent-emerald-700" />
                      <span className="min-w-[34px] text-right font-mono text-[9px] text-stone-500">{impact}%</span>
                    </div>
                  </div>
                  <div className="border-l border-stone-200 pl-4 text-right">
                    <p className="font-serif text-2xl text-[#111827]">${Math.round((impact * 1380) / 1000)}k</p>
                    <p className="mt-1 text-[8px] uppercase tracking-[0.12em] text-stone-400">Annual value*</p>
                  </div>
                </div>
                <p className="mt-3 text-[8px] text-stone-400">*Illustrative model based on the selected journey clarity score.</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-stone-200 bg-[#f4f2ec]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-7 px-5 py-8 sm:px-8 md:grid-cols-4 md:py-9 lg:px-12">
            {[
              ["12+", "years building digital products"],
              ["34", "teams moved forward"],
              ["3.1×", "average conversion lift"],
              ["Small", "by design, senior by default"],
            ].map(([value, label], index) => (
              <div key={label} className={index > 0 ? "md:border-l md:border-stone-300 md:pl-8" : ""}>
                <p className="font-serif text-2xl tracking-tight text-[#1b2b21] sm:text-[28px]">{value}</p>
                <p className="mt-1.5 max-w-[150px] text-[10px] leading-4 text-stone-500 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800"><span className="h-px w-5 bg-emerald-700" /> Selected work / 2024—25</p>
              <h2 className="max-w-[630px] font-serif text-4xl leading-[1.04] tracking-[-0.055em] sm:text-5xl">Good work makes the next move obvious.</h2>
            </div>
            <p className="max-w-[300px] text-sm leading-6 text-stone-500">A few partnerships where a clearer product changed the shape of the business.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2 border-b border-stone-200 pb-5">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`relative rounded-full px-4 py-2 text-[11px] transition ${category === item ? "text-white" : "border border-stone-300 text-stone-600 hover:border-stone-400 hover:text-[#111827]"}`}>
                {category === item && <motion.span layoutId="vanguard-filter" className="absolute inset-0 rounded-full bg-[#111827]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
            <span className="ml-auto hidden self-center text-[10px] text-stone-400 sm:inline">{visibleCases.length} case studies</span>
          </div>
          <motion.div layout className="mt-7 grid gap-x-5 gap-y-9 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleCases.map((item, index) => (
                <motion.button
                  type="button"
                  key={item.name}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.32, delay: index * 0.04 }}
                  onClick={() => setActiveCase(item)}
                  className="group text-left"
                >
                  <div className="relative overflow-hidden">
                    <CaseVisual kind={item.visual} />
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF9F6]/90 text-[#111827] opacity-0 shadow-sm transition duration-300 group-hover:opacity-100"><MoveUpRight size={15} /></span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4 pt-4">
                    <div>
                      <p className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-stone-400"><span>{item.category}</span><span className="h-0.5 w-0.5 rounded-full bg-stone-400" /><span>{item.year}</span></p>
                      <h3 className="mt-2 font-serif text-[22px] tracking-tight text-[#111827]">{item.name}</h3>
                      <p className="mt-1 text-xs text-stone-500">{item.descriptor}</p>
                    </div>
                    <div className="mt-1 shrink-0 text-right">
                      <p className="font-serif text-2xl tracking-tight text-emerald-800">{item.result}</p>
                      <p className="mt-1 max-w-[100px] text-[8px] leading-3 text-stone-400">{item.resultLabel}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="capabilities" className="border-y border-stone-200 bg-[#f4f2ec] scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
            <div className="grid gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
              <div>
                <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800"><span className="h-px w-5 bg-emerald-700" /> Where we make a difference</p>
                <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.055em]">Strategy with its sleeves rolled up.</h2>
                <p className="mt-5 max-w-[340px] text-sm leading-6 text-stone-500">We move between the big question and the small details. The work needs both.</p>
              </div>
              <div className="divide-y divide-stone-300 border-y border-stone-300">
                {[
                  ["01", "Growth & positioning", "Find the sharpest story, the right audience, and the next lever worth pulling.", ["Market & customer research", "Positioning & messaging", "Conversion strategy"]],
                  ["02", "Product strategy & design", "Make hard product decisions feel clear, then turn them into experiences people love using.", ["Product vision & roadmap", "Experience architecture", "Interface & interaction design"]],
                  ["03", "Launch & learning", "Bring the right thing to market and build a rhythm for getting better from there.", ["Go-to-market planning", "Design systems & handoff", "Experimentation & measurement"]],
                ].map(([number, title, summary, services]) => (
                  <div key={number as string} className="grid gap-3 py-5 sm:grid-cols-[52px_1fr_1fr] sm:items-start sm:gap-5 sm:py-6">
                    <span className="font-mono text-[10px] text-emerald-800">{number as string}</span>
                    <div><h3 className="font-serif text-[19px] text-[#18271e]">{title as string}</h3><p className="mt-1.5 max-w-[280px] text-xs leading-5 text-stone-500 sm:hidden">{summary as string}</p></div>
                    <div><p className="hidden max-w-[260px] text-xs leading-5 text-stone-500 sm:block">{summary as string}</p><div className="mt-3 flex flex-wrap gap-1.5">{(services as string[]).map((service) => <span key={service} className="rounded-full border border-stone-300 px-2.5 py-1 text-[9px] text-stone-500">{service}</span>)}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="max-w-[650px]">
            <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800"><span className="h-px w-5 bg-emerald-700" /> A useful way forward</p>
            <h2 className="font-serif text-4xl leading-[1.04] tracking-[-0.055em] sm:text-5xl">Make the right thing. Make it real.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-stone-500">An intentional process that gets you to clarity quickly, without skipping the important questions.</p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.87fr_1.13fr] lg:gap-14">
            <div className="relative">
              <div className="absolute bottom-8 left-[19px] top-8 w-px bg-stone-200" />
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                const active = activeStep === index;
                return (
                  <button key={step.number} type="button" onClick={() => setActiveStep(index)} className={`relative flex w-full items-start gap-4 rounded-xl p-3 text-left transition ${active ? "bg-white" : "hover:bg-white/60"}`}>
                    <span className={`relative z-10 mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${active ? "border-emerald-700 bg-emerald-700 text-white" : "border-stone-300 bg-[#FAF9F6] text-stone-400"}`}>
                      <Icon size={16} strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1 py-0.5">
                      <span className="flex items-center gap-2"><span className={`font-mono text-[9px] ${active ? "text-emerald-800" : "text-stone-400"}`}>{step.number}</span><span className={`font-serif text-lg ${active ? "text-[#111827]" : "text-stone-500"}`}>{step.title}</span></span>
                      <span className="mt-1 block text-xs text-stone-500">{step.summary}</span>
                    </span>
                    <span className={`mt-2 text-stone-400 transition ${active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`}><ArrowRight size={14} /></span>
                  </button>
                );
              })}
            </div>
            <div className="relative min-h-[335px] overflow-hidden border border-stone-200 bg-[#f2f1eb] p-5 sm:p-7">
              <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-emerald-100/70 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div key={currentStep.number} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <div><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-stone-400">Your working preview</p><p className="mt-2 font-serif text-2xl tracking-tight text-[#1b2b21]">{currentStep.previewTitle}</p></div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white/70 text-emerald-800"><StepIcon size={16} /></span>
                  </div>
                  <p className="mt-2 max-w-[360px] text-xs leading-5 text-stone-500">{currentStep.previewText}</p>
                  <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-[1fr_0.8fr]">
                    <div className="border border-stone-200 bg-[#FAF9F6] p-4">
                      <p className="flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-stone-400"><span>What we&apos;ll work through</span><span>{currentStep.number} / 03</span></p>
                      <div className="mt-4 space-y-3">
                        {currentStep.bullets.map((bullet, index) => (
                          <div key={bullet} className="flex items-start gap-2.5">
                            <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${index === 0 ? "bg-emerald-700 text-white" : "border border-stone-300 text-stone-400"}`}><Check size={9} /></span>
                            <span className="text-[10px] leading-4 text-stone-600">{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col justify-between border border-stone-200 bg-[#e4e9df] p-4">
                      <div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF9F6] text-emerald-800"><Layers3 size={14} /></span>
                        <p className="mt-6 text-[9px] uppercase tracking-[0.14em] text-stone-500">You leave with</p>
                        <p className="mt-1 font-serif text-xl leading-tight text-[#263a2d]">{currentStep.deliverable}</p>
                      </div>
                      <div className="mt-6 flex items-end justify-between text-[8px] uppercase tracking-[0.12em] text-stone-500"><span>Made together</span><span className="h-px w-8 bg-stone-400" /></div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="border-y border-stone-200 bg-[#e8ede6]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-[1fr_auto] md:items-center lg:px-12">
            <div>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-800">A note on how we work</p>
              <p className="max-w-3xl font-serif text-2xl leading-snug tracking-[-0.035em] text-[#24352a] sm:text-3xl">“The most useful outside perspective is the one that leaves your team seeing its own product more clearly.”</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.15em] text-stone-500">Mara Ellison · Founder, Vanguard Studio</p>
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-900/15 text-emerald-800 md:h-24 md:w-24"><span className="font-serif text-3xl italic">V.</span></div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 mx-auto grid max-w-7xl gap-9 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[0.72fr_1.28fr] lg:px-12">
          <div>
            <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800"><span className="h-px w-5 bg-emerald-700" /> Before we begin</p>
            <h2 className="font-serif text-4xl tracking-[-0.055em] sm:text-5xl">Fair questions.</h2>
            <p className="mt-4 max-w-[300px] text-sm leading-6 text-stone-500">Still wondering if this is the right kind of partnership? Start here, or ask us directly.</p>
            <button type="button" onClick={() => setModalOpen(true)} className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-emerald-800 transition hover:text-emerald-950">Let&apos;s talk it through <ArrowRight size={13} /></button>
          </div>
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.question}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left">
                    <span className={`font-serif text-[17px] tracking-tight ${isOpen ? "text-[#111827]" : "text-stone-600"}`}>{item.question}</span>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${isOpen ? "rotate-45 border-emerald-700 bg-emerald-700 text-white" : "border-stone-300 text-stone-500"}`}><Plus size={14} /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <p className="max-w-[620px] pb-5 pr-8 text-xs leading-6 text-stone-500">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
          <div className="relative overflow-hidden bg-[#173b2c] px-6 py-12 text-center text-[#f3f5ec] sm:px-12 sm:py-16">
            <div className="absolute -right-16 -top-20 h-60 w-60 rounded-full border border-white/[0.08]" />
            <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/[0.08]" />
            <div className="relative">
              <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-200">The next move starts here</p>
              <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight tracking-[-0.045em] sm:text-4xl">Your product is ready for its next chapter.</h2>
              <p className="mx-auto mt-3 max-w-md text-xs leading-5 text-emerald-100/70">Let&apos;s get clear on what it could be, and make a plan to get there.</p>
              <button type="button" onClick={() => setModalOpen(true)} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-6 py-3.5 text-xs font-medium text-[#173b2c] transition hover:bg-white">
                Book a discovery call <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-[#f4f2ec]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111827] text-[#FAF9F6]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></span>
            <span className="font-serif text-sm">Vanguard <span className="text-stone-400">Studio</span></span>
          </a>
          <p className="text-[10px] text-stone-500">Independent by nature. Better by design. © 2026 Vanguard Studio.</p>
          <div className="flex items-center gap-5 text-[10px] text-stone-500">
            <a href="#work" className="transition hover:text-emerald-800">Work</a>
            <a href="#process" className="transition hover:text-emerald-800">Process</a>
            <button type="button" onClick={() => setModalOpen(true)} className="transition hover:text-emerald-800">Say hello</button>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeCase && (
          <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-[#111827]/45 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveCase(null); }}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="case-study-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ type: "spring", stiffness: 280, damping: 28 }} className="relative max-h-[92vh] w-full max-w-4xl overflow-auto bg-[#FAF9F6] text-[#111827] shadow-2xl sm:max-h-[88vh]">
              <button type="button" onClick={() => setActiveCase(null)} aria-label="Close case study" className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-[#FAF9F6]/90 text-stone-600"><X size={15} /></button>
              <div className="grid md:grid-cols-[0.92fr_1.08fr]">
                <div className="min-h-[255px] md:min-h-full"><CaseVisual kind={activeCase.visual} /></div>
                <div className="p-6 sm:p-9">
                  <p className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.17em] text-stone-400">{activeCase.category}<span className="h-0.5 w-0.5 rounded-full bg-stone-400" />{activeCase.year}</p>
                  <h2 id="case-study-title" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{activeCase.name}</h2>
                  <p className="mt-2 text-sm text-stone-500">{activeCase.descriptor}</p>
                  <div className="my-6 border-y border-stone-200 py-5">
                    <p className="font-serif text-4xl tracking-tight text-emerald-800">{activeCase.result}</p>
                    <p className="mt-1 text-[10px] text-stone-500">{activeCase.resultLabel}</p>
                  </div>
                  <p className="text-xs leading-6 text-stone-600">{activeCase.detail}</p>
                  <div className="mt-6">
                    <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-stone-400">What we brought</p>
                    <div className="flex flex-wrap gap-2">{activeCase.services.map((service) => <span key={service} className="rounded-full border border-stone-200 px-3 py-1.5 text-[9px] text-stone-600">{service}</span>)}</div>
                  </div>
                  <button type="button" onClick={() => { setActiveCase(null); setModalOpen(true); }} className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-emerald-800">Talk about your next move <ArrowRight size={13} /></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <DiscoveryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
