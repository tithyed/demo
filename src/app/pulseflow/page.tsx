"use client";

import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Command,
  Cpu,
  GitBranch,
  Layers3,
  Menu,
  MessageSquareText,
  MousePointer2,
  Play,
  Radio,
  Sparkles,
  Zap,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";

const workflowSteps = [
  { title: "New request received", detail: "support@northstar.io", icon: MessageSquareText },
  { title: "Intent classified", detail: "Billing · 98.4% confidence", icon: Sparkles },
  { title: "Context gathered", detail: "3 sources connected", icon: Layers3 },
  { title: "Resolution drafted", detail: "Ready for review", icon: CheckCircle2 },
];

const initialLogs = [
  { time: "09:41:08", text: "Webhook received · stripe.invoice.paid", tone: "text-lime-300" },
  { time: "09:41:08", text: "Agent matched · billing-assistant", tone: "text-zinc-300" },
  { time: "09:41:09", text: "Context synced · 3 records", tone: "text-zinc-400" },
];

const rotatingLogs = [
  { time: "09:41:10", text: "Policy checked · refund_window", tone: "text-zinc-300" },
  { time: "09:41:11", text: "Draft generated · 142 tokens", tone: "text-lime-300" },
  { time: "09:41:12", text: "Human review requested · low risk", tone: "text-zinc-400" },
  { time: "09:41:13", text: "Task completed · 1.8s total", tone: "text-lime-300" },
];

type WaitlistModalProps = {
  open: boolean;
  onClose: () => void;
};

function WaitlistModal({ open, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid work email to join the list.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  function closeModal() {
    onClose();
    window.setTimeout(() => {
      setEmail("");
      setError("");
      setSubmitted(false);
    }, 250);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-title"
            className="relative w-full max-w-[460px] overflow-hidden rounded-[28px] border border-zinc-800 bg-zinc-950 p-7 shadow-2xl sm:p-9"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-lime-400/10 blur-3xl" />
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="absolute right-5 top-5 rounded-full border border-zinc-800 p-2 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
            >
              <X size={16} />
            </button>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="relative py-5 text-center"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-300 text-zinc-950">
                    <Check size={25} strokeWidth={2.5} />
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
                    You&apos;re on the list
                  </p>
                  <h2 id="waitlist-title" className="font-display text-3xl font-semibold tracking-tight">
                    Good things move fast.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    We&apos;ll send an invite to <span className="text-white">{email}</span> as soon as your
                    workspace is ready.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-8 w-full rounded-full bg-lime-300 px-5 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
                  >
                    Back to PulseFlow
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  className="relative"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <div className="mb-7 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-lime-300/20 bg-lime-300/10 text-lime-300">
                    <Zap size={19} />
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
                    Early access
                  </p>
                  <h2 id="waitlist-title" className="font-display text-3xl font-semibold tracking-tight">
                    Put your busywork on notice.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    Join the waitlist for a first look at a calmer way to work.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-7 space-y-3">
                    <label className="sr-only" htmlFor="waitlist-email">
                      Work email
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError("");
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "email-error" : undefined}
                      className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-300/60"
                    />
                    {error && (
                      <p id="email-error" role="alert" className="text-left text-xs text-rose-300">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-lime-300 px-5 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
                    >
                      Request your invite
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                  <p className="mt-4 text-center text-[11px] text-zinc-600">
                    No spam. Just a note when your spot is ready.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [workflowProgress, setWorkflowProgress] = useState(-1);
  const [optimized, setOptimized] = useState(true);
  const [logCount, setLogCount] = useState(0);
  const [yearly, setYearly] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setWorkflowProgress((current) => {
        if (current >= workflowSteps.length - 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          return current;
        }
        return current + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    const timer = window.setInterval(() => setLogCount((count) => count + 1), 2300);
    return () => window.clearInterval(timer);
  }, []);

  function runWorkflow() {
    if (isRunning) return;
    setWorkflowProgress(-1);
    setIsRunning(true);
  }

  const visibleLogs = [...initialLogs, ...rotatingLogs.slice(0, logCount % (rotatingLogs.length + 1))].slice(-4);
  const plans = [
    { name: "Starter", description: "For teams finding their flow.", monthly: 0, yearly: 0, unit: "forever", featured: false, cta: "Start for free", features: ["3 active workflows", "1,000 agent runs / mo", "Core integrations", "Community support"] },
    { name: "Growth", description: "For teams ready to move faster.", monthly: 39, yearly: 31, unit: "per seat / month", featured: true, cta: "Get early access", features: ["Unlimited workflows", "25,000 agent runs / mo", "All integrations", "Priority human handoff", "Advanced analytics"] },
    { name: "Scale", description: "For work that never stands still.", monthly: 99, yearly: 79, unit: "per seat / month", featured: false, cta: "Talk to our team", features: ["Everything in Growth", "Unlimited agent runs", "Dedicated workspace", "SSO + audit trails", "A real human, 24/7"] },
  ];

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#09090B]">
      <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-310px] h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-lime-300/[0.055] blur-[120px]" />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/[0.09] bg-zinc-950/75 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-5">
          <a href="#" aria-label="PulseFlow home" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime-300 text-zinc-950">
              <Activity size={17} strokeWidth={2.6} />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">
              pulseflow<span className="text-zinc-500">.ai</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 text-[13px] text-zinc-400 md:flex">
            <a href="#product" className="transition hover:text-white">Product</a>
            <a href="#workflow" className="transition hover:text-white">How it works</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
          </div>
          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group flex items-center gap-2 rounded-full bg-lime-300 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-lime-200"
            >
              Request access <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-6xl rounded-3xl border border-zinc-800 bg-zinc-950/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
            >
              {[
                ["Product", "#product"],
                ["How it works", "#workflow"],
                ["Pricing", "#pricing"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm text-zinc-300 transition hover:bg-zinc-900"
                >
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setModalOpen(true);
                }}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-300 px-4 py-3 text-sm font-semibold text-zinc-950"
              >
                Request access <ArrowRight size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section id="workflow" className="relative mx-auto grid max-w-6xl scroll-mt-24 items-center gap-14 px-5 pb-24 pt-36 sm:px-8 sm:pt-44 lg:min-h-[780px] lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:pb-28 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-[11px] font-medium text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
            </span>
            <span>All systems moving</span>
            <span className="mx-0.5 h-3 w-px bg-zinc-700" />
            <span className="font-mono text-zinc-500">99.98% uptime</span>
          </div>
          <h1 className="font-display max-w-[680px] text-[clamp(3.2rem,7.2vw,6rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-white">
            Work that
            <br />
            <span className="text-zinc-500">moves itself.</span>
          </h1>
          <p className="mt-7 max-w-[490px] text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            Your best people weren&apos;t hired to chase updates. PulseFlow connects the dots, handles the handoffs, and gives focus back to your team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
            >
              Request early access
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#product" className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-800 px-6 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white">
              See how it works <ArrowDownRight size={15} />
            </a>
          </div>
          <div className="mt-9 flex items-center gap-3 text-xs text-zinc-500">
            <div className="flex -space-x-2">
              {["M", "J", "A", "K"].map((initial, index) => (
                <span
                  key={initial}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#09090B] text-[9px] font-semibold text-zinc-950 ${
                    ["bg-amber-200", "bg-sky-200", "bg-rose-200", "bg-lime-200"][index]
                  }`}
                >
                  {initial}
                </span>
              ))}
            </div>
            <span><span className="text-zinc-300">1,200+</span> teams already found their flow</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[530px]"
        >
          <div aria-hidden="true" className="absolute -inset-8 rounded-[40px] bg-lime-300/[0.035] blur-3xl" />
          <div className="relative rounded-[26px] border border-zinc-800 bg-[#0e0e10]/95 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:p-5">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-lime-300/20 bg-lime-300/10 text-lime-300">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Live workflow simulator</p>
                  <p className="mt-0.5 text-[10px] text-zinc-500">Support · ticket triage</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-zinc-800 px-2.5 py-1 text-[10px] text-zinc-400">
                <Radio size={11} className={isRunning ? "animate-pulse text-lime-300" : "text-zinc-500"} />
                {isRunning ? "Live" : workflowProgress === workflowSteps.length - 1 ? "Complete" : "Ready"}
              </span>
            </div>
            <div className="mt-4 rounded-2xl border border-zinc-800/80 bg-black/30 p-3.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                <span>Incoming task</span>
                <span className="font-mono normal-case tracking-normal">#TK-2084</span>
              </div>
              <div className="mt-3 flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                  <MessageSquareText size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-zinc-200">“I was charged twice for my plan”</p>
                  <p className="mt-1 text-[10px] text-zinc-500">New email · Northstar Studio</p>
                </div>
                <span className="rounded-md bg-rose-400/10 px-2 py-1 text-[9px] font-medium text-rose-300">Urgent</span>
              </div>
            </div>
            <div className="my-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-600">
              <span className="h-px flex-1 bg-zinc-800" /> Agent activity <span className="h-px flex-1 bg-zinc-800" />
            </div>
            <div className="space-y-1">
              {workflowSteps.map((step, index) => {
                const StepIcon = step.icon;
                const completed = workflowProgress >= index;
                const active = isRunning && workflowProgress + 1 === index;
                return (
                  <motion.div
                    key={step.title}
                    layout
                    className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors ${
                      active ? "bg-lime-300/[0.055]" : ""
                    }`}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                      completed ? "border-lime-300/20 bg-lime-300/10 text-lime-300" : "border-zinc-800 bg-zinc-900/80 text-zinc-600"
                    }`}>
                      {completed ? <StepIcon size={15} /> : <Circle size={13} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-xs ${completed ? "text-zinc-200" : "text-zinc-500"}`}>{step.title}</span>
                      <span className="mt-0.5 block text-[10px] text-zinc-600">{step.detail}</span>
                    </span>
                    {completed && <Check size={14} className="text-lime-300" />}
                    {active && <motion.span className="h-1.5 w-1.5 rounded-full bg-lime-300" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} />}
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-4">
              <p className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                <Clock3 size={12} /> Avg. resolution <span className="text-zinc-300">1.8 sec</span>
              </p>
              <button
                type="button"
                onClick={runWorkflow}
                disabled={isRunning}
                className="group inline-flex items-center gap-2 rounded-full bg-lime-300 px-4 py-2.5 text-[11px] font-semibold text-zinc-950 transition hover:bg-lime-200 disabled:cursor-wait disabled:opacity-70"
              >
                {isRunning ? <><span className="h-2 w-2 animate-pulse rounded-full bg-zinc-950" /> Running</> : <><Play size={12} fill="currentColor" /> Run agent</>}
              </button>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/95 px-3 py-2.5 shadow-xl sm:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300/10 text-lime-300"><Zap size={14} /></span>
            <span><span className="block text-[10px] font-medium text-white">Time returned</span><span className="block text-[9px] text-zinc-500">+14.2 hrs this week</span></span>
          </div>
        </motion.div>
      </section>

      <section className="relative border-y border-zinc-800/70 bg-zinc-950/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-7 px-5 py-8 sm:px-8 md:grid-cols-4 md:py-9">
          {[
            ["01.8s", "average task handoff"],
            ["4.6M", "tasks moved this month"],
            ["72%", "less time in busywork"],
            ["99.98%", "platform uptime"],
          ].map(([value, label], index) => (
            <div key={label} className={`${index > 0 ? "md:border-l md:border-zinc-800 md:pl-8" : ""}`}>
              <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[28px]">{value}</p>
              <p className="mt-1.5 text-[11px] text-zinc-500 sm:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="product" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">
              <span className="h-px w-5 bg-lime-300" /> Your work, in motion
            </p>
            <h2 className="font-display max-w-xl text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">
              Less chasing.
              <br /><span className="text-zinc-500">More making.</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-sm leading-6 text-zinc-400">
            One calm layer between the tools you use and the work you actually want to do.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <motion.article
            whileHover={{ y: -3 }}
            className="relative overflow-hidden rounded-[24px] border border-zinc-800 bg-[#0e0e10] p-5 sm:p-7 md:col-span-7"
          >
            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-lime-300/[0.04] blur-3xl" />
            <div className="relative flex h-full flex-col justify-between gap-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">01 / Response engine</p>
                  <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-white">Every handoff, on the beat.</h3>
                  <p className="mt-2 max-w-[330px] text-xs leading-5 text-zinc-500">Route the right work to the right agent, with humans where they matter.</p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 text-lime-300"><GitBranch size={16} /></div>
              </div>
              <div className="rounded-2xl border border-zinc-800/90 bg-[#09090B] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-600">Routing intelligence</p>
                    <p className="mt-1.5 text-sm font-medium text-zinc-200">{optimized ? "Adaptive routing" : "Standard routing"}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={optimized}
                    aria-label="Toggle adaptive routing"
                    onClick={() => setOptimized((value) => !value)}
                    className={`relative h-7 w-[50px] shrink-0 rounded-full border transition-colors ${optimized ? "border-lime-300/30 bg-lime-300/20" : "border-zinc-700 bg-zinc-800"}`}
                  >
                    <motion.span layout className={`absolute top-[3px] h-5 w-5 rounded-full ${optimized ? "bg-lime-300" : "bg-zinc-400"}`} animate={{ left: optimized ? 25 : 3 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
                  </button>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-zinc-800 pt-4">
                  {[
                    ["Median latency", optimized ? "1.8s" : "4.2s"],
                    ["Auto-resolved", optimized ? "82%" : "61%"],
                    ["Queue health", optimized ? "Excellent" : "Good"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[9px] text-zinc-600 sm:text-[10px]">{label}</p>
                      <motion.p key={value} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-xs font-medium text-zinc-200 sm:text-sm">{value}</motion.p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            whileHover={{ y: -3 }}
            className="overflow-hidden rounded-[24px] border border-zinc-800 bg-[#0e0e10] p-5 sm:p-7 md:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">02 / Live observability</p>
                <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-white">Nothing goes dark.</h3>
                <p className="mt-2 text-xs leading-5 text-zinc-500">A clean, human-readable trail for every agent decision.</p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 text-sky-300"><Command size={16} /></div>
            </div>
            <div className="mt-6 min-h-[150px] rounded-2xl border border-zinc-800/90 bg-[#09090B] p-4">
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="flex items-center gap-2 text-[10px] text-zinc-500"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" /> LIVE EVENT STREAM</span>
                <span className="font-mono text-[9px] text-zinc-600">production / us-east-1</span>
              </div>
              <AnimatePresence initial={false}>
                <div className="space-y-3">
                  {visibleLogs.map((log, index) => (
                    <motion.div
                      key={`${log.text}-${index}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      className="flex items-start gap-2.5 font-mono text-[9px] sm:text-[10px]"
                    >
                      <span className="shrink-0 text-zinc-700">{log.time}</span>
                      <span className={log.tone}>{log.text}</span>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            </div>
          </motion.article>

          <motion.article
            whileHover={{ y: -3 }}
            className="overflow-hidden rounded-[24px] border border-zinc-800 bg-[#0e0e10] p-5 sm:p-7 md:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">03 / Workload pulse</p>
                <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-white">Capacity, at a glance.</h3>
                <p className="mt-2 text-xs leading-5 text-zinc-500">See your team&apos;s load rebalance as work moves.</p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 text-amber-300"><Cpu size={16} /></div>
            </div>
            <div className="mt-6 rounded-2xl border border-zinc-800/90 bg-[#09090B] p-4">
              <div className="mb-5 flex items-center justify-between">
                <div><p className="text-[10px] text-zinc-600">Team capacity</p><p className="mt-1 text-xl font-medium text-white">68<span className="text-sm text-zinc-500">%</span></p></div>
                <span className="flex items-center gap-1 rounded-full bg-lime-300/10 px-2 py-1 text-[9px] font-medium text-lime-300"><ArrowDownRight size={11} /> 12% this week</span>
              </div>
              <div className="space-y-3.5">
                {[
                  ["Customer success", 72, "bg-lime-300"],
                  ["Operations", 49, "bg-sky-300"],
                  ["Engineering", 83, "bg-amber-300"],
                ].map(([team, value, color]) => (
                  <div key={team as string}>
                    <div className="mb-1.5 flex justify-between text-[9px] text-zinc-500"><span>{team}</span><span>{value}%</span></div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${value}%` }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
                        className={`h-full rounded-full ${color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          <motion.article
            whileHover={{ y: -3 }}
            className="relative overflow-hidden rounded-[24px] border border-zinc-800 bg-[#0e0e10] p-5 sm:p-7 md:col-span-7"
          >
            <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-sky-300/[0.035] blur-3xl" />
            <div className="relative grid h-full gap-6 sm:grid-cols-[1fr_0.9fr] sm:items-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">04 / Your stack, connected</p>
                <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-white">Plays nicely with everything.</h3>
                <p className="mt-2 max-w-[310px] text-xs leading-5 text-zinc-500">A few clicks to connect the tools your team already knows.</p>
                <a href="#pricing" className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-lime-300 transition hover:text-lime-200">
                  Explore the platform <ArrowRight size={13} />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  ["S", "Slack", "bg-violet-400/10 text-violet-300"],
                  ["✳", "Notion", "bg-zinc-800 text-zinc-200"],
                  ["↗", "Linear", "bg-indigo-400/10 text-indigo-300"],
                  ["◉", "HubSpot", "bg-orange-400/10 text-orange-300"],
                  ["▣", "Stripe", "bg-sky-400/10 text-sky-300"],
                  ["•••", "1,000+", "bg-lime-300/10 text-lime-300"],
                ].map(([mark, name, style]) => (
                  <div key={name} className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 py-3 ${name === "1,000+" ? "border-lime-300/15" : ""}`}>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl text-sm font-semibold ${style}`}>{mark}</span>
                    <span className="text-[9px] text-zinc-500">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="relative border-y border-zinc-800/70 bg-[#0c0c0e]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">
              <span className="h-px w-5 bg-lime-300" /> The PulseFlow difference
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              More signal.
              <br /><span className="text-zinc-500">Less noise.</span>
            </h2>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {[
              [MousePointer2, "Built for people, not prompts", "Your team stays in control. Agents show their work and know when to hand it back."],
              [Zap, "Fast by default", "Lightweight workflows move in seconds, without another maze of dashboards."],
              [CheckCircle2, "Trust you can trace", "Every step has a clear owner, a readable reason, and a place in your audit trail."],
              [Layers3, "One layer, not ten", "Connect existing tools and keep the systems your team already relies on."],
            ].map(([Icon, title, description]) => {
              const FeatureIcon = Icon as typeof Activity;
              return (
                <div key={title as string} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-lime-300"><FeatureIcon size={15} /></span>
                  <div><h3 className="text-sm font-medium text-zinc-200">{title as string}</h3><p className="mt-1.5 text-xs leading-5 text-zinc-500">{description as string}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <div className="text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">Clear lanes, no surprises</p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">Room to find your flow.</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-zinc-500">Start small. Scale when you&apos;re ready. The good stuff is always included.</p>
          <div className="mt-7 inline-flex rounded-full border border-zinc-800 bg-zinc-900/70 p-1">
            <button type="button" onClick={() => setYearly(false)} className={`relative rounded-full px-4 py-2 text-xs transition ${!yearly ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-200"}`}>
              {!yearly && <motion.span layoutId="pricing-toggle" className="absolute inset-0 rounded-full bg-lime-300" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">Monthly</span>
            </button>
            <button type="button" onClick={() => setYearly(true)} className={`relative rounded-full px-4 py-2 text-xs transition ${yearly ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-200"}`}>
              {yearly && <motion.span layoutId="pricing-toggle" className="absolute inset-0 rounded-full bg-lime-300" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">Yearly <span className={yearly ? "text-zinc-700" : "text-lime-300"}>−20%</span></span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`relative rounded-[24px] border p-6 sm:p-7 ${
                plan.featured ? "border-lime-300/40 bg-[#11130d] lime-glow" : "border-zinc-800 bg-[#0e0e10]"
              }`}
            >
              {plan.featured && <span className="absolute right-6 top-6 rounded-full border border-lime-300/20 bg-lime-300/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-lime-300">Most popular</span>}
              <h3 className="font-display text-lg font-medium text-white">{plan.name}</h3>
              <p className="mt-1 text-xs text-zinc-500">{plan.description}</p>
              <div className="mt-7 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">
                  {plan.monthly === 0 ? "$0" : `$${yearly ? plan.yearly : plan.monthly}`}
                </span>
                <span className="text-[11px] text-zinc-500">{plan.unit}</span>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition ${
                  plan.featured ? "bg-lime-300 text-zinc-950 hover:bg-lime-200" : "border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900"
                }`}
              >
                {plan.cta} <ArrowRight size={14} />
              </button>
              <div className="my-6 h-px bg-zinc-800" />
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-600">Included in {plan.name}</p>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-xs text-zinc-400">
                    <Check size={13} className={plan.featured ? "text-lime-300" : "text-zinc-500"} /> {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] text-zinc-600">All plans include secure hosting, transparent usage, and a human when you need one.</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="relative overflow-hidden rounded-[28px] border border-zinc-800 bg-[#10110d] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full bg-lime-300/[0.07] blur-[90px]" />
          <div className="relative">
            <span className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-lime-300/20 bg-lime-300/10 text-lime-300"><Activity size={19} /></span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">Make room for the work that matters.</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-zinc-400">A little more momentum changes everything. Get a first look at PulseFlow AI.</p>
            <button type="button" onClick={() => setModalOpen(true)} className="group mt-7 inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200">
              Request your invite <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 text-xs text-zinc-600 sm:px-8 md:flex-row md:items-center md:justify-between">
          <a href="#" className="flex items-center gap-2 text-zinc-300">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-lime-300 text-zinc-950"><Activity size={13} strokeWidth={2.7} /></span>
            <span className="font-display font-semibold">pulseflow<span className="text-zinc-600">.ai</span></span>
          </a>
          <p>© 2026 PulseFlow AI, Inc. Built for a better kind of busy.</p>
          <div className="flex gap-5"><a href="#product" className="transition hover:text-zinc-300">Product</a><a href="#pricing" className="transition hover:text-zinc-300">Pricing</a><button type="button" onClick={() => setModalOpen(true)} className="transition hover:text-zinc-300">Contact</button></div>
        </div>
      </footer>

      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
