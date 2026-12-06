"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Menu,
  MoveUpRight,
  Sparkles,
  Type,
  Zap,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const CONTRA_URL = "https://contra.com";

type ProjectCategory = "SaaS & Agency" | "Hospitality & Retail";
type ProjectFilter = "All (4)" | ProjectCategory;

const projects = [
  {
    number: "01",
    name: "PulseFlow AI",
    category: "Dark-Mode SaaS Landing Page",
    discipline: "SaaS · Product design · Frontend",
    href: "/pulseflow",
    image: "photo-1460925895917-afdab827c52f",
    alt: "A carefully arranged digital analytics dashboard on a laptop",
    imagePosition: "object-center",
    rationale:
      "A sharp hierarchy moves the story from product promise to live workflow proof, so the value feels tangible before the first scroll. Confident type and a focused conversion path give a complex AI product a clear, memorable point of entry.",
    imageTint: "bg-[#d9e1d8]",
    mark: "pf.",
    group: "SaaS & Agency",
  },
  {
    number: "02",
    name: "Vanguard Studio",
    category: "B2B Growth & Product Agency",
    discipline: "Agency · Strategy · Editorial",
    href: "/vanguard",
    image: "photo-1600607687939-ce8a6c25118c",
    alt: "Sculptural contemporary architecture framed by warm natural light",
    imagePosition: "object-center",
    rationale:
      "An editorial type system gives a specialist studio the authority of a considered publication, not another agency template. Case studies lead with outcomes and a restrained booking flow turns credibility into a confident next step.",
    imageTint: "bg-[#dce2d7]",
    mark: "VS.",
    group: "SaaS & Agency",
  },
  {
    number: "03",
    name: "Aether Stays",
    category: "Boutique Architecture & Booking Platform",
    discipline: "Travel · Hospitality · Commerce",
    href: "/stays",
    image: "photo-1600607687920-4e2a09cf159d",
    alt: "A serene modernist villa with warm neutral finishes",
    imagePosition: "object-center",
    rationale:
      "Large, immersive photography and quiet typography make each home feel like a destination before a detail is read. A compact search-to-stay journey reduces friction, while considered property stories build the desire to book.",
    imageTint: "bg-[#e4d9cc]",
    mark: "A.",
    group: "Hospitality & Retail",
  },
  {
    number: "04",
    name: "Kuro Acoustics",
    category: "Flagship Audio Hardware Store",
    discipline: "Hardware · E-commerce · Art direction",
    href: "/kuro",
    image: "photo-1505740420928-5e560c06d30e",
    alt: "Premium over-ear headphones photographed as an industrial design object",
    imagePosition: "object-center",
    rationale:
      "A high-contrast product story treats the headphones like an object of craft, balancing dramatic imagery with precise technical details. Finish selection and a persistent order path keep the experience tactile while making purchase decisions feel effortless.",
    imageTint: "bg-[#dfdcd5]",
    mark: "K.",
    group: "Hospitality & Retail",
  },
];

const projectFilters: ProjectFilter[] = ["All (4)", "SaaS & Agency", "Hospitality & Retail"];

const principles = [
  {
    number: "01",
    title: "Visual hierarchy & typography",
    body: "Editorial clarity first. Every type scale, contrast, and composition earns its place and helps people find what matters.",
    icon: Type,
  },
  {
    number: "02",
    title: "Responsive 8-point systems",
    body: "A deliberate spacing rhythm carries from the smallest screen to the widest canvas, without losing the character of the work.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Fast full-stack delivery",
    body: "Thoughtful interfaces, built in Next.js and TypeScript, with the polish and performance to feel ready for real customers.",
    icon: Zap,
  },
];

const packages = [
  {
    name: "Starter Launch",
    href: "https://contra.com/s/YMggZEOs-custom-startup-landing-page-in-48-hours",
    price: "$90",
    delivery: "48-Hour Delivery",
    description: "A focused, conversion-ready home for your next idea.",
    features: [
      "Custom responsive landing page",
      "Next.js & Tailwind UI",
      "Interactive sections",
      "Waitlist or contact form",
      "Live Netlify / Vercel deployment",
    ],
  },
  {
    name: "Full-Stack Launch",
    href: "https://contra.com/s/2EeMXve2-full-stack-website-supabase-and-cloudflare-launch",
    price: "$180",
    delivery: "4-Day Delivery",
    description: "A complete, connected foundation for your product.",
    features: [
      "Multi-page responsive website",
      "Supabase database & auth integration",
      "Custom domain + Cloudflare SSL setup",
      "Full GitHub handoff",
    ],
  },
];

export default function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All (4)");
  const [mobileBookingVisible, setMobileBookingVisible] = useState(true);
  const visibleProjects =
    activeFilter === "All (4)"
      ? projects
      : projects.filter((project) => project.group === activeFilter);

  return (
    <div
      className="min-h-screen bg-[#FAF9F6] font-sans text-[#18181B] antialiased selection:bg-emerald-100 selection:text-emerald-950"
      style={{ colorScheme: "light" }}
    >
      <header className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#FAF9F6]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex min-h-11 items-center gap-2.5" aria-label="Timileyin Adebayo home">
            <span className="flex h-8 w-8 items-center justify-center bg-[#18181B] text-[10px] font-medium tracking-tight text-white transition group-hover:bg-emerald-700">
              TA
            </span>
            <span className="text-[10px] font-semibold tracking-[0.13em] sm:text-[11px]">TIMILEYIN ADEBAYO</span>
          </a>
          <div className="hidden items-center gap-6 text-[10px] text-zinc-500 md:flex">
            <a href="#work" className="flex min-h-11 items-center transition hover:text-emerald-700">Selected Work</a>
            <a href="#services" className="flex min-h-11 items-center transition hover:text-emerald-700">Services</a>
            <a href="#process" className="flex min-h-11 items-center transition hover:text-emerald-700">Process</a>
            <a href="#about" className="flex min-h-11 items-center transition hover:text-emerald-700">About</a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={CONTRA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-1.5 border border-[#18181B] px-4 text-[10px] font-medium text-[#18181B] transition hover:border-emerald-700 hover:bg-emerald-700 hover:text-white md:inline-flex"
            >
              Book on Contra <ArrowUpRight size={12} />
            </a>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center border border-[#E4E4E7] text-zinc-700 md:hidden">
              {menuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-[#E4E4E7] bg-[#FAF9F6] md:hidden">
              <div className="space-y-1 px-5 py-3 text-[11px] text-zinc-600">
                {[["Selected Work", "#work"], ["Services", "#services"], ["Process", "#process"], ["About", "#about"]].map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center px-3 transition hover:bg-white hover:text-emerald-700">{label}</a>
                ))}
                <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-between bg-[#18181B] px-3 text-white transition hover:bg-emerald-700">Book on Contra <ArrowUpRight size={13} /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-[610px] max-w-[1280px] gap-12 px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-6 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700">
              <span className="h-px w-6 bg-emerald-600" /> Independent designer & frontend engineer
            </p>
            <h1 className="max-w-[800px] font-serif text-4xl font-normal leading-[0.97] tracking-[-0.03em] text-[#18181B] sm:text-5xl lg:text-6xl">
              Designing &amp; building high-converting web experiences in{" "}
              <span className="italic text-emerald-700">48 hours.</span>
            </h1>
            <p className="mt-7 max-w-[570px] text-sm leading-7 text-zinc-500 sm:text-base">
              I bring product thinking and frontend craft together to make the internet&apos;s next great first impression. Built with Next.js, TypeScript, and Tailwind CSS—finished with a close eye for the details.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#work" className="group inline-flex min-h-11 items-center justify-center gap-2 bg-[#18181B] px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white transition hover:bg-emerald-700">
                Explore selected work <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#E4E4E7] px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.1em] text-zinc-700 transition hover:border-emerald-700 hover:text-emerald-700">
                Hire on Contra <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="mt-9 flex items-center gap-2 text-[9px] text-zinc-400">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" /></span>
              Available for select projects
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[0.94] overflow-hidden bg-[#e5e3dc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
                alt="Sunlit creative studio with a desk, laptop, and carefully arranged work materials"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10" />
              <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/60 bg-[#FAF9F6]/75 px-3 py-2 text-[8px] uppercase tracking-[0.13em] text-zinc-700 backdrop-blur-sm">
                <Sparkles size={11} className="text-emerald-700" /> Thoughtful by design
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div><p className="text-[8px] uppercase tracking-[0.16em] text-white/70">Design meets delivery</p><p className="mt-1 font-serif text-2xl">Good work, made real.</p></div>
                <span className="flex h-9 w-9 items-center justify-center border border-white/60"><ArrowDown size={14} /></span>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-3 hidden border border-[#E4E4E7] bg-[#FAF9F6] px-4 py-3 sm:block">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-400">From first sketch to live</p>
              <p className="mt-1 font-serif text-xl text-[#18181B]">Built in 48 hours.</p>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-[#E4E4E7] bg-[#F3F2EE]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-zinc-400">A small selection of recent builds</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[9px] text-zinc-500 sm:gap-x-8">
              <span>Product thinking</span><span className="text-zinc-300">/</span><span>Visual systems</span><span className="text-zinc-300">/</span><span>Frontend craft</span><span className="text-zinc-300">/</span><span>Shipped fast</span>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700"><span className="h-px w-6 bg-emerald-600" /> Selected work / 2025—26</p>
              <h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">Four ideas, out in the world.</h2>
            </div>
            <p className="max-w-[330px] text-xs leading-5 text-zinc-500">Each project is designed to feel distinct, make its value clear, and move people toward the next step.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative inline-flex min-h-11 items-center overflow-hidden rounded-full border px-4 text-[10px] transition ${
                    isActive
                      ? "border-[#18181B] text-white"
                      : "border-[#E4E4E7] bg-white/70 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter"
                      className="absolute inset-0 rounded-full bg-[#18181B]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
          <motion.div layout className="mt-5 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: index * 0.06 }}
                className="group min-w-0 border border-[#E4E4E7] bg-white"
              >
                <div className={`relative aspect-[1.55] overflow-hidden ${project.imageTint}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=85`}
                    alt={project.alt}
                    className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.025] ${project.imagePosition}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/60 bg-[#FAF9F6]/80 font-serif text-sm text-zinc-800 backdrop-blur-sm">{project.mark}</span>
                  <span className="absolute bottom-4 left-5 text-[8px] uppercase tracking-[0.15em] text-white/80">{project.discipline}</span>
                  <span className="absolute bottom-4 right-5 font-mono text-[9px] text-white/75">{project.number} / 04</span>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div><p className="text-[8px] font-medium uppercase tracking-[0.15em] text-emerald-700">{project.category}</p><h3 className="mt-2 font-serif text-2xl tracking-tight">{project.name}</h3></div>
                    <span className="hidden h-8 w-8 items-center justify-center border border-[#E4E4E7] text-zinc-400 transition group-hover:border-emerald-700 group-hover:text-emerald-700 sm:flex"><MoveUpRight size={14} /></span>
                  </div>
                  <p className="mt-4 max-w-[560px] text-xs leading-6 text-zinc-500">{project.rationale}</p>
                  <Link href={project.href} className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-zinc-300 pb-2 text-[9px] font-medium uppercase tracking-[0.13em] text-zinc-800 transition hover:border-emerald-700 hover:text-emerald-700">
                    Open Live Build <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="process" className="scroll-mt-20 border-y border-[#E4E4E7] bg-[#F0EFEA]">
          <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700"><span className="h-px w-6 bg-emerald-600" /> The work, in three parts</p>
                <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.05em] sm:text-5xl">Good thinking.<br /><span className="italic text-zinc-500">Good making.</span></h2>
                <p className="mt-5 max-w-[330px] text-xs leading-6 text-zinc-500">A focused way from first conversation to a live, considered digital experience.</p>
              </div>
              <div className="divide-y divide-zinc-300 border-y border-zinc-300">
                {[
                  ["01", "Get clear", "We start with the people, product, and purpose. Then find the one story the page needs to tell."],
                  ["02", "Make it tangible", "Visual direction and interaction come together in a responsive prototype, designed around real decisions."],
                  ["03", "Build & ship", "I bring the experience to life in Next.js and TypeScript, then refine the details until it feels finished."],
                ].map(([number, title, copy]) => (
                  <div key={number} className="grid grid-cols-[36px_1fr] gap-3 py-5 sm:grid-cols-[50px_1fr_1.2fr] sm:gap-5 sm:py-6">
                    <span className="pt-1 font-mono text-[9px] text-emerald-700">{number}</span>
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="col-start-2 text-[10px] leading-5 text-zinc-500 sm:col-start-auto">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 mx-auto grid max-w-[1280px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700"><span className="h-px w-6 bg-emerald-600" /> Design-minded. Code-literate.</p>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.05em] sm:text-5xl">One person, from the first line to the last.</h2>
          </div>
          <div>
            <p className="max-w-[670px] font-serif text-xl leading-[1.55] tracking-[-0.02em] text-zinc-700 sm:text-2xl">
              I&apos;m Timileyin Adebayo—a personal web designer and frontend engineer who likes ambitious ideas, clear type, and interfaces that feel as good as they work.
            </p>
            <p className="mt-5 max-w-[610px] text-xs leading-6 text-zinc-500">
              Working across product design and frontend development means fewer handoffs and more attention where it counts. From the first conversation to a polished, responsive build, I keep the whole experience in view.
            </p>
            <a href="https://contra.com/timileyin_adebayo_rusvvtju?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=timileyin_adebayo_rusvvtju" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-[9px] font-medium uppercase tracking-[0.13em] text-emerald-700 transition hover:text-emerald-900">Let&apos;s make something useful <ArrowUpRight size={12} /></a>
          </div>
        </section>

        <section aria-label="Design and engineering principles" className="border-y border-[#E4E4E7] bg-[#18181B] text-white">
          <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="mb-3 text-[8px] font-medium uppercase tracking-[0.2em] text-emerald-400">The details are the difference</p><h2 className="font-serif text-3xl tracking-[-0.04em] sm:text-4xl">A few things I won&apos;t compromise.</h2></div>
              <span className="text-[9px] text-white/40">Design &amp; engineering principles</span>
            </div>
            <div className="grid gap-8 md:grid-cols-3 md:gap-6">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <article key={principle.number} className="border-t border-white/20 pt-5">
                    <div className="flex items-center justify-between"><span className="font-mono text-[9px] text-emerald-400">{principle.number}</span><Icon size={16} strokeWidth={1.4} className="text-white/45" /></div>
                    <h3 className="mt-6 font-serif text-xl">{principle.title}</h3>
                    <p className="mt-3 max-w-[310px] text-[10px] leading-5 text-white/50">{principle.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 border-y border-[#E4E4E7] bg-[#F0EFEA]">
          <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700"><span className="h-px w-6 bg-emerald-600" /> Clear scope. Clear investment.</p>
                <h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">A good place to start.</h2>
              </div>
              <p className="max-w-[340px] text-xs leading-5 text-zinc-500">Fixed-price launches with thoughtful design, careful engineering, and a real delivery date.</p>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              {packages.map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: index * 0.08 }}
                  className="border border-[#E4E4E7] bg-[#FAF9F6] p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
                    <div><p className="text-[8px] font-medium uppercase tracking-[0.16em] text-emerald-700">{item.delivery}</p><h3 className="mt-2 font-serif text-2xl tracking-tight">{item.name}</h3><p className="mt-2 text-[10px] text-zinc-500">{item.description}</p></div>
                    <p className="font-serif text-3xl tracking-tight text-[#18181B]">{item.price}</p>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[10px] leading-5 text-zinc-600">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800"><ArrowRight size={9} /></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#18181B] px-5 text-[10px] font-medium uppercase tracking-[0.1em] text-white transition hover:bg-emerald-700">
                    Book {item.name} ↗ ({item.price})
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-24 text-center sm:px-8 lg:px-12">
          <p className="mb-4 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-700">Have something in mind?</p>
          <h2 className="mx-auto max-w-[740px] font-serif text-4xl leading-[1.05] tracking-[-0.05em] sm:text-6xl">Let&apos;s make your next launch feel inevitable.</h2>
          <p className="mx-auto mt-4 max-w-[420px] text-xs leading-5 text-zinc-500">A good first conversation can make the whole project clearer.</p>
          <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 bg-emerald-700 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white transition hover:bg-emerald-800">Book on Contra <ArrowUpRight size={13} /></a>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E7] bg-[#F0EFEA]">
        <div className="mx-auto max-w-[1280px] px-5 py-9 pb-24 sm:px-8 sm:pb-24 lg:px-12 md:pb-9">
          <div className="grid gap-8 border-b border-zinc-300 pb-8 sm:grid-cols-[1.1fr_0.9fr_1fr]">
            <div><a href="#top" className="inline-flex min-h-11 items-center text-[10px] font-semibold tracking-[0.13em]">TIMILEYIN ADEBAYO</a><p className="mt-2 max-w-[220px] text-[9px] leading-5 text-zinc-500">Independent web designer &amp; frontend engineer. Building the next good thing.</p></div>
            <div><h3 className="text-[8px] uppercase tracking-[0.16em] text-zinc-400">Around the web</h3><div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-zinc-600"><a href="https://contra.com/timileyin_adebayo_rusvvtju?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=timileyin_adebayo_rusvvtju" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 px-1 hover:text-emerald-700">Contra <ArrowUpRight size={10} /></a><a href="https://www.linkedin.com/in/timileyinadebayo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 px-1 hover:text-emerald-700">LinkedIn <ArrowUpRight size={10} /></a></div></div>
            <div><h3 className="text-[8px] uppercase tracking-[0.16em] text-zinc-400">Live builds</h3><div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[9px] text-zinc-600"><Link href="/pulseflow" className="inline-flex min-h-11 items-center px-1 hover:text-emerald-700">PulseFlow</Link><Link href="/vanguard" className="inline-flex min-h-11 items-center px-1 hover:text-emerald-700">Vanguard</Link><Link href="/stays" className="inline-flex min-h-11 items-center px-1 hover:text-emerald-700">Aether Stays</Link><Link href="/kuro" className="inline-flex min-h-11 items-center px-1 hover:text-emerald-700">Kuro</Link></div></div>
          </div>
          <div className="flex flex-col justify-between gap-2 pt-5 text-[8px] text-zinc-400 sm:flex-row"><p>© 2026 Timileyin Adebayo. Thoughtfully made.</p><a href="#top" className="inline-flex min-h-11 items-center transition hover:text-zinc-700">Back to the beginning ↑</a></div>
        </div>
      </footer>
      <AnimatePresence>
        {mobileBookingVisible && (
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <div className="mx-auto flex max-w-md items-center justify-between gap-3 border border-white/70 bg-[#FAF9F6]/90 px-4 py-2 shadow-[0_8px_32px_rgba(24,24,27,0.12)] backdrop-blur-xl">
              <div className="flex min-h-11 min-w-0 items-center gap-2.5">
                <span className="relative flex h-2 w-2 shrink-0"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" /></span>
                <span className="truncate text-[10px] text-zinc-600">Available for 48h builds</span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-1 bg-emerald-700 px-4 text-[10px] font-medium text-white transition hover:bg-emerald-800">Book <ArrowRight size={12} /></a>
                <button type="button" onClick={() => setMobileBookingVisible(false)} aria-label="Dismiss booking bar" className="flex h-11 w-11 items-center justify-center text-zinc-400 transition hover:text-zinc-800"><X size={14} /></button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
