"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Headphones,
  Menu,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type Finish = {
  name: string;
  color: string;
  price: number;
  description: string;
  image: string;
  surface: string;
};

const finishes: Finish[] = [
  {
    name: "Raw Titanium",
    color: "#b7b6af",
    price: 449,
    description: "Brushed, uncoated, unmistakably honest.",
    image: "photo-1505740420928-5e560c06d30e",
    surface: "#e8e7e2",
  },
  {
    name: "Matte Obsidian",
    color: "#272827",
    price: 449,
    description: "Quiet confidence in a soft-touch finish.",
    image: "photo-1546435770-a3e426bf472b",
    surface: "#d9d9d4",
  },
  {
    name: "Warm Sandstone",
    color: "#ad8261",
    price: 479,
    description: "A warmer note, in ceramic-infused alloy.",
    image: "photo-1618366712010-f4ae9c647dcb",
    surface: "#e7ded2",
  },
];

const soundProfiles = [
  {
    name: "Studio Reference",
    subtitle: "True to the recording",
    note: "A measured, uncolored response. Hear the balance the artist and engineer intended.",
    frequencies: [1, 0.96, 0.9, 0.85, 0.81, 0.78, 0.76, 0.75, 0.75, 0.77, 0.8, 0.84, 0.87, 0.9, 0.92, 0.94, 0.96],
    color: "#b98757",
  },
  {
    name: "Deep Cinema",
    subtitle: "Room for the low end",
    note: "A gently weighted foundation brings scores, atmosphere, and late-night listening closer.",
    frequencies: [0.78, 0.7, 0.68, 0.73, 0.8, 0.84, 0.86, 0.87, 0.87, 0.88, 0.9, 0.91, 0.91, 0.89, 0.86, 0.83, 0.8],
    color: "#d29558",
  },
  {
    name: "Acoustic Vocal",
    subtitle: "A little closer",
    note: "Intimate mids and a natural top end let voices and acoustic detail take the lead.",
    frequencies: [0.98, 0.95, 0.9, 0.84, 0.78, 0.75, 0.77, 0.82, 0.88, 0.91, 0.9, 0.85, 0.8, 0.78, 0.81, 0.87, 0.92],
    color: "#8fa18d",
  },
];

const specs = [
  {
    title: "Acoustic architecture",
    rows: [
      ["Driver", "40 mm beryllium-coated dynamic"],
      ["Frequency response", "8 Hz – 40 kHz"],
      ["Impedance", "32 Ω"],
      ["Spatial audio", "Head-tracked, personalized"],
    ],
  },
  {
    title: "Listening & connectivity",
    rows: [
      ["Active noise cancellation", "Adaptive, 8-microphone array"],
      ["Bluetooth", "5.4 · Multipoint · LE Audio"],
      ["Codecs", "AAC · aptX Adaptive · Lossless USB-C"],
      ["Microphones", "6 beamforming microphones"],
    ],
  },
  {
    title: "Materials & dimensions",
    rows: [
      ["Headband", "Anodized aluminum, lambskin wrap"],
      ["Ear cushions", "Replaceable memory foam, lambskin"],
      ["Weight", "278 g"],
      ["In the box", "Kuro One · USB-C cable · woven travel case"],
    ],
  },
  {
    title: "Power & care",
    rows: [
      ["Battery", "Up to 40 hours, ANC on"],
      ["Fast charge", "15 minutes for 6 hours of listening"],
      ["Warranty", "2 years, limited hardware warranty"],
      ["Shipping & returns", "Complimentary shipping · 30-day returns"],
    ],
  },
];

const productFaqs = [
  {
    question: "Can I try Kuro One before committing?",
    answer:
      "Yes. Every pair includes a 30-day listening promise. Spend time with them at home; if they aren't right for you, return them in their original condition for a full refund.",
  },
  {
    question: "How does the warranty work?",
    answer:
      "Kuro One includes a two-year limited hardware warranty. Cushions and cables are replaceable, and our Copenhagen studio can help arrange repairs after the warranty period.",
  },
  {
    question: "When will my order arrive?",
    answer:
      "In-stock finishes leave our studio within two working days. Delivery usually takes 2–5 working days in Europe and 4–8 working days internationally. Shipping is complimentary.",
  },
];

const imageUrl = (image: string, width = 1400) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;

function ProductImage({
  image,
  alt,
  className = "",
}: {
  image: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl(image)}
      alt={alt}
      className={className}
    />
  );
}

function FrequencyCurve({ profileIndex }: { profileIndex: number }) {
  const profile = soundProfiles[profileIndex];
  const points = profile.frequencies
    .map((value, index) => {
      const x = 28 + (index / (profile.frequencies.length - 1)) * 544;
      const y = 28 + (1 - value) * 142;
      return `${x},${y}`;
    })
    .join(" ");
  const curvePath = profile.frequencies
    .map((value, index) => {
      const x = 28 + (index / (profile.frequencies.length - 1)) * 544;
      const y = 28 + (1 - value) * 142;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 600 220"
      role="img"
      aria-label={`${profile.name} frequency response curve`}
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="kuro-curve-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={profile.color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={profile.color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[55, 100, 145, 190].map((y) => (
        <line key={y} x1="28" x2="572" y1={y} y2={y} stroke="#3f3f46" strokeDasharray="2 6" />
      ))}
      <polygon points={`28,190 ${points} 572,190`} fill="url(#kuro-curve-fill)" />
      <motion.path
        d={curvePath}
        fill="none"
        stroke={profile.color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ d: curvePath }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      />
      <text x="28" y="211" fill="#71717a" fontSize="9">20 Hz</text>
      <text x="300" y="211" textAnchor="middle" fill="#71717a" fontSize="9">1 kHz</text>
      <text x="572" y="211" textAnchor="end" fill="#71717a" fontSize="9">20 kHz</text>
    </svg>
  );
}

function BagDrawer({
  open,
  finish,
  quantity,
  setQuantity,
  onClose,
}: {
  open: boolean;
  finish: Finish;
  quantity: number;
  setQuantity: (quantity: number) => void;
  onClose: () => void;
}) {
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const subtotal = finish.price * quantity;
  const shippingThreshold = 500;
  const shippingRemaining = Math.max(shippingThreshold - subtotal, 0);
  const shippingProgress = Math.min((subtotal / shippingThreshold) * 100, 100);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setCheckoutComplete(false);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="fixed inset-0 z-[90] cursor-default bg-black/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="fixed inset-y-0 right-0 z-[100] flex w-full max-w-[470px] flex-col bg-[#F5F5F3] text-[#121212] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 310, damping: 32 }}
          >
            <div className="flex items-center justify-between border-b border-zinc-300 px-6 py-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">KURO / checkout</p>
                <h2 id="bag-title" className="mt-1 font-serif text-2xl">Your bag <span className="text-zinc-400">({quantity})</span></h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Close shopping bag" className="flex h-9 w-9 items-center justify-center border border-zinc-300 text-zinc-600 transition hover:border-zinc-500"><X size={15} /></button>
            </div>
            <AnimatePresence mode="wait">
              {checkoutComplete ? (
                <motion.div key="complete" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800"><Check size={23} /></span>
                  <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#9A754D]">Order received</p>
                  <h3 className="font-serif text-3xl tracking-tight">A quieter kind of listening.</h3>
                  <p className="mt-3 max-w-[290px] text-sm leading-6 text-zinc-500">Your Kuro One in {finish.name} is reserved. A confirmation and delivery details are on their way.</p>
                  <button type="button" onClick={onClose} className="mt-7 bg-[#121212] px-6 py-3 text-xs text-white transition hover:bg-zinc-700">Continue exploring</button>
                </motion.div>
              ) : (
                <motion.div key="bag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col">
                  {quantity > 0 ? (
                    <>
                      <div className="flex items-start gap-4 border-b border-zinc-300 p-6">
                        <div className="h-28 w-28 shrink-0 overflow-hidden bg-[#e6e5e0]">
                          <ProductImage image={finish.image} alt={`Kuro One headphones in ${finish.name}`} className="h-full w-full object-cover mix-blend-multiply" />
                        </div>
                        <div className="min-w-0 flex-1 pt-1">
                          <p className="text-[8px] uppercase tracking-[0.16em] text-zinc-500">Kuro One / Wireless</p>
                          <h3 className="mt-1 font-serif text-lg">Kuro One</h3>
                          <p className="mt-1 text-[10px] text-zinc-500">{finish.name}</p>
                          <p className="mt-3 text-xs font-medium">${finish.price.toLocaleString("en-US")}</p>
                          <div className="mt-3 inline-flex items-center border border-zinc-300">
                            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(0, quantity - 1))} className="flex h-7 w-8 items-center justify-center text-zinc-600 hover:bg-white"><Minus size={11} /></button>
                            <span className="w-8 text-center text-[10px]">{quantity}</span>
                            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(Math.min(9, quantity + 1))} className="flex h-7 w-8 items-center justify-center text-zinc-600 hover:bg-white"><Plus size={11} /></button>
                          </div>
                        </div>
                        <p className="pt-1 text-xs">${subtotal.toLocaleString("en-US")}</p>
                      </div>
                      <div className="px-6 py-5">
                        <div className="mb-2 flex items-center justify-between text-[9px]">
                          <span>{shippingRemaining > 0 ? `Add $${shippingRemaining} for complimentary shipping` : "Complimentary shipping unlocked"}</span>
                          <span className="text-zinc-400">{Math.round(shippingProgress)}%</span>
                        </div>
                        <div className="h-1 overflow-hidden bg-zinc-300"><motion.div className="h-full bg-[#9A754D]" animate={{ width: `${shippingProgress}%` }} transition={{ duration: 0.4 }} /></div>
                      </div>
                      <div className="mt-auto border-t border-zinc-300 px-6 py-6">
                        <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Subtotal</span><span>${subtotal.toLocaleString("en-US")}</span></div>
                        <div className="mt-2 flex items-center justify-between text-xs"><span className="text-zinc-500">Shipping</span><span>{shippingRemaining === 0 ? "Complimentary" : "Calculated at checkout"}</span></div>
                        <button type="button" onClick={() => setCheckoutComplete(true)} className="mt-5 flex w-full items-center justify-center gap-2 bg-[#121212] px-5 py-4 text-xs font-medium text-white transition hover:bg-zinc-700">Secure checkout <ArrowRight size={14} /></button>
                        <p className="mt-3 text-center text-[9px] text-zinc-400">30-day listening promise · 2-year warranty</p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                      <span className="mb-5 flex h-14 w-14 items-center justify-center border border-zinc-300 text-zinc-500"><ShoppingBag size={20} /></span>
                      <h3 className="font-serif text-2xl">Your bag is waiting.</h3>
                      <p className="mt-2 text-xs text-zinc-500">Add something made to be listened to.</p>
                      <button type="button" onClick={onClose} className="mt-6 border border-zinc-400 px-5 py-3 text-[10px] uppercase tracking-[0.12em] hover:bg-white">Explore Kuro One</button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default function KuroPage() {
  const [activeFinish, setActiveFinish] = useState(0);
  const [activeProfile, setActiveProfile] = useState(0);
  const [openSpec, setOpenSpec] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const finish = finishes[activeFinish];
  const bagCount = quantity;
  const price = finish.price;

  function addToBag() {
    setQuantity((current) => Math.min(9, current + 1));
    setBagOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#F5F5F3] font-sans text-[#121212] antialiased selection:bg-amber-100 selection:text-amber-950" style={{ colorScheme: "light" }}>
      <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-[#F5F5F3]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#overview" aria-label="Kuro Acoustics home" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#9A754D]"><span className="h-2 w-2 rotate-45 bg-[#9A754D]" /></span>
            <span className="text-[11px] font-semibold tracking-[0.19em]">KURO <span className="font-normal text-zinc-400">ACOUSTICS</span></span>
          </a>
          <div className="hidden items-center gap-8 text-[10px] uppercase tracking-[0.11em] text-zinc-500 md:flex">
            <a href="#overview" className="transition hover:text-black">Overview</a>
            <a href="#sound" className="transition hover:text-black">Sound</a>
            <a href="#craft" className="transition hover:text-black">Craft</a>
            <a href="#specs" className="transition hover:text-black">Specs</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="flex h-9 w-9 items-center justify-center border border-zinc-300 text-zinc-600 md:hidden">
              {menuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
            <button type="button" onClick={() => setBagOpen(true)} className="inline-flex items-center gap-1.5 px-2 py-2 text-[10px] text-zinc-600 transition hover:text-black">
              <ShoppingBag size={14} strokeWidth={1.6} /> Bag ({bagCount})
            </button>
            <button type="button" onClick={addToBag} className="bg-[#121212] px-3.5 py-2.5 text-[9px] font-medium text-white transition hover:bg-zinc-700 sm:px-4 sm:text-[10px]">Order — ${price}</button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-zinc-300 bg-[#F5F5F3] md:hidden">
              <div className="grid grid-cols-2 gap-1 px-5 py-4">
                {[["Overview", "#overview"], ["Sound", "#sound"], ["Craft", "#craft"], ["Specs", "#specs"]].map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMenuOpen(false)} className="px-3 py-3 text-xs text-zinc-600 transition hover:bg-white hover:text-black">{label}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="overview">
        <section className="grid min-h-[calc(100svh-68px)] overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          <div className="order-2 flex flex-col justify-center px-6 pb-16 pt-6 sm:px-10 lg:order-1 lg:px-16 lg:py-20 xl:px-24">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <p className="mb-7 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#9A754D]"><span className="h-px w-6 bg-[#9A754D]" /> Kuro One / Wireless listening</p>
              <h1 className="max-w-[620px] font-serif text-[clamp(3.2rem,6.6vw,6.25rem)] leading-[0.95] tracking-[-0.06em] text-[#121212]">
                Silence, sculpted in <span className="italic text-zinc-500">anodized aluminum.</span>
              </h1>
              <p className="mt-6 max-w-[410px] text-sm leading-6 text-zinc-500">A considered listening instrument. Precision-machined. Acoustically unhurried. Made to disappear into the music.</p>
              <div className="mt-8">
                <p className="mb-3 text-[8px] font-medium uppercase tracking-[0.17em] text-zinc-400">Choose your finish</p>
                <div className="flex flex-wrap gap-2">
                  {finishes.map((item, index) => (
                    <button key={item.name} type="button" onClick={() => setActiveFinish(index)} aria-pressed={activeFinish === index} className={`flex items-center gap-2.5 border px-3 py-2.5 transition ${activeFinish === index ? "border-[#9A754D] bg-white" : "border-zinc-300 hover:border-zinc-400"}`}>
                      <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: item.color }} />
                      <span className="text-[9px] text-zinc-700">{item.name}</span>
                      {activeFinish === index && <Check size={11} className="text-[#9A754D]" />}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p key={finish.name} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="mt-2.5 text-[10px] text-zinc-500">{finish.description}</motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button type="button" onClick={addToBag} className="group inline-flex items-center gap-2 bg-[#121212] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white transition hover:bg-zinc-700">Add to bag — ${price}<ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" /></button>
                <a href="#sound" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.13em] text-zinc-500 transition hover:text-black">Hear the difference <ArrowDown size={12} /></a>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-zinc-300 pt-5 text-[9px] text-zinc-500">
                <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-[#9A754D]" /> 30-day listening promise</span>
                <span className="h-3 w-px bg-zinc-300" />
                <span>Complimentary shipping</span>
              </div>
            </motion.div>
          </div>
          <div className="relative order-1 min-h-[380px] overflow-hidden lg:order-2 lg:min-h-[680px]" style={{ backgroundColor: finish.surface }}>
            <AnimatePresence mode="wait">
              <motion.div key={finish.name} className="absolute inset-0" initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.99 }} transition={{ duration: 0.5 }}>
                <ProductImage image={finish.image} alt={`Kuro One over-ear headphones, ${finish.name} finish`} className="h-full w-full object-cover mix-blend-multiply" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />
            <div className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[0.16em] text-white/80 sm:bottom-7 sm:left-7">Kuro One · {finish.name}</div>
            <div className="absolute right-5 top-5 flex items-center gap-2 border border-white/40 bg-white/40 px-3 py-2 text-[8px] uppercase tracking-[0.13em] text-zinc-700 backdrop-blur-sm sm:right-7 sm:top-7"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> In stock · Ships in 2 days</div>
          </div>
        </section>

        <section aria-label="Press recognition and acoustic features" className="border-y border-zinc-300 bg-[#121212] text-white">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
            <p className="text-[8px] uppercase tracking-[0.2em] text-white/40">Recognized for a reason</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-white/70 sm:gap-x-8">
              <span className="font-serif text-sm">WIRED</span><span className="hidden h-4 w-px bg-white/20 sm:block" />
              <span className="font-serif text-sm italic">Wallpaper*</span><span className="hidden h-4 w-px bg-white/20 sm:block" />
              <span className="text-[9px] uppercase tracking-[0.12em]">Red Dot Design Award</span><span className="hidden h-4 w-px bg-white/20 sm:block" />
              <span className="text-[9px] uppercase tracking-[0.12em]">40-hour lossless battery</span>
            </div>
          </div>
        </section>

        <section id="craft" className="scroll-mt-20 bg-[#F5F5F3] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="mb-4 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#9A754D]"><span className="h-px w-6 bg-[#9A754D]" /> The material of listening</p><h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">Less, made exceptional.</h2></div>
              <p className="max-w-[320px] text-xs leading-5 text-zinc-500">No detail is incidental. No material is here without a reason. The result is a quieter kind of precision.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-12">
              <article className="group relative min-h-[440px] overflow-hidden bg-[#dedbd5] md:col-span-7">
                <ProductImage image="photo-1505740420928-5e560c06d30e" alt="Studio photograph of a premium over-ear headphone speaker and ear cup" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
                  <p className="text-[8px] uppercase tracking-[0.18em] text-white/65">01 / The transducer</p>
                  <h3 className="mt-2 font-serif text-3xl">40 mm Beryllium Drivers</h3>
                  <p className="mt-2 max-w-[320px] text-[10px] leading-5 text-white/75">A rigid, featherweight diaphragm. Fast enough for a fingertip on a string. Calm enough for the quiet after.</p>
                </div>
                <span className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center border border-white/50 text-white"><Volume2 size={16} /></span>
              </article>
              <div className="grid gap-4 md:col-span-5">
                <article className="group relative min-h-[210px] overflow-hidden bg-[#cbc4b9]">
                  <ProductImage image="photo-1546435770-a3e426bf472b" alt="Close detail of soft leather ear cushions and precision hardware" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-5 left-5 text-white sm:bottom-6 sm:left-6">
                    <p className="text-[8px] uppercase tracking-[0.16em] text-white/60">02 / Contact</p>
                    <h3 className="mt-1.5 font-serif text-2xl">Lambskin memory cushions</h3>
                    <p className="mt-1 text-[9px] text-white/70">A seal that softens with time.</p>
                  </div>
                </article>
                <article className="relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-[#1a1a19] p-6 text-white sm:p-7">
                  <div className="absolute -right-8 -top-14 h-48 w-48 rounded-full border border-white/[0.08]" /><div className="absolute -right-1 -top-7 h-32 w-32 rounded-full border border-white/[0.08]" />
                  <div className="relative flex items-center justify-between"><p className="text-[8px] uppercase tracking-[0.17em] text-white/45">03 / The outside world</p><Sparkles size={16} className="text-[#b98757]" /></div>
                  <div className="relative"><h3 className="font-serif text-3xl">Spatial ANC</h3><p className="mt-2 max-w-[260px] text-[10px] leading-5 text-white/55">Eight microphones read the room, then make more room for you.</p></div>
                  <div className="relative flex items-center gap-1.5">{Array.from({ length: 14 }, (_, i) => <motion.span key={i} animate={{ height: [6, 9 + ((i * 7) % 20), 6] }} transition={{ duration: 1.2 + (i % 5) * 0.15, repeat: Infinity, delay: i * 0.05 }} className="w-1 rounded-full bg-[#b98757]/70" />)}<span className="ml-2 text-[8px] text-white/40">Adaptive isolation</span></div>
                </article>
              </div>
              <article className="flex min-h-[225px] flex-col justify-between border border-zinc-300 bg-[#e8e7e2] p-6 sm:p-8 md:col-span-5">
                <div className="flex items-center justify-between"><p className="text-[8px] uppercase tracking-[0.17em] text-zinc-500">04 / Structure</p><span className="flex h-9 w-9 items-center justify-center border border-zinc-300 text-[#9A754D]"><Headphones size={16} /></span></div>
                <div><h3 className="font-serif text-3xl">Anodized aluminum.</h3><p className="mt-2 max-w-[340px] text-[10px] leading-5 text-zinc-500">CNC-machined from a single billet. Bead-blasted, anodized, and assembled by hand in Copenhagen.</p></div>
                <div className="flex items-end justify-between border-t border-zinc-300 pt-4"><span className="font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-500">Grade 5 titanium hinge</span><span className="font-serif text-2xl text-[#9A754D]">01—04</span></div>
              </article>
              <article className="relative flex min-h-[225px] flex-col justify-end overflow-hidden bg-[#d7d3ca] p-6 sm:p-8 md:col-span-7">
                <ProductImage image="photo-1494438639946-1ebd1d20bf85" alt="Carefully arranged design objects and refined materials in soft studio light" className="absolute inset-0 h-full w-full object-cover opacity-70 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#e7e4dc]/95 via-[#e7e4dc]/55 to-transparent" />
                <div className="relative max-w-[390px]">
                  <p className="text-[8px] uppercase tracking-[0.17em] text-zinc-500">A considered object</p>
                  <h3 className="mt-2 font-serif text-3xl leading-tight">Designed to be kept.<br /><span className="italic text-zinc-500">Not replaced.</span></h3>
                  <p className="mt-3 text-[10px] leading-5 text-zinc-600">Replaceable cushions. Repairable components. Materials chosen to age with grace.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="sound" className="scroll-mt-20 bg-[#121212] px-5 py-24 text-white sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-20">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#c8a47a]"><span className="h-px w-6 bg-[#c8a47a]" /> Find your listening room</p>
              <h2 className="font-serif text-4xl leading-[1.03] tracking-[-0.045em] sm:text-5xl">A profile for how you listen.</h2>
              <p className="mt-5 max-w-[380px] text-xs leading-6 text-white/50">Three considered tunings. Switch with a touch, and let the music lead.</p>
              <div className="mt-8 space-y-2">
                {soundProfiles.map((profile, index) => (
                  <button key={profile.name} type="button" aria-pressed={activeProfile === index} onClick={() => setActiveProfile(index)} className={`flex w-full items-center justify-between border px-4 py-3.5 text-left transition ${activeProfile === index ? "border-white/30 bg-white/[0.07]" : "border-white/10 hover:border-white/25"}`}>
                    <span><span className={`block text-xs ${activeProfile === index ? "text-white" : "text-white/60"}`}>{profile.name}</span><span className="mt-1 block text-[9px] text-white/35">{profile.subtitle}</span></span>
                    <span className={`h-2 w-2 rounded-full transition ${activeProfile === index ? "bg-[#c8a47a] shadow-[0_0_14px_rgba(200,164,122,.7)]" : "bg-white/20"}`} />
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.p key={activeProfile} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="mt-5 min-h-12 max-w-[370px] text-[10px] leading-5 text-white/50">{soundProfiles[activeProfile].note}</motion.p>
              </AnimatePresence>
            </div>
            <div className="border border-white/10 bg-[#181817] p-5 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div><p className="text-[8px] uppercase tracking-[0.16em] text-white/35">Frequency response</p><p className="mt-1 text-xs text-white/80">{soundProfiles[activeProfile].name}</p></div>
                <span className="font-mono text-[8px] text-[#c8a47a]">KURO DSP / 01</span>
              </div>
              <div className="mt-5"><FrequencyCurve profileIndex={activeProfile} /></div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-4 text-[8px] uppercase tracking-[0.13em] text-white/35"><span>Low frequency</span><span>Natural response</span><span>High frequency</span></div>
            </div>
          </div>
        </section>

        <section className="bg-[#e9e8e3] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-4 text-center text-[8px] uppercase tracking-[0.2em] text-[#9A754D]">A note from the listening room</p>
            <blockquote className="mx-auto max-w-[900px] text-center font-serif text-3xl leading-[1.2] tracking-[-0.04em] text-[#252522] sm:text-5xl">“The rare kind of headphone that makes you forget you&apos;re wearing headphones.”</blockquote>
            <div className="mt-7 flex flex-col items-center justify-center gap-2 text-[9px] text-zinc-500 sm:flex-row sm:gap-4"><span className="font-medium uppercase tracking-[0.12em]">Wired</span><span className="hidden h-3 w-px bg-zinc-400 sm:block" /><span>Editor&apos;s choice · 2025</span><span className="flex gap-0.5 text-[#9A754D]">{Array.from({ length: 5 }, (_, i) => <span key={i}>★</span>)}</span></div>
          </div>
        </section>

        <section id="specs" className="scroll-mt-20 bg-[#F5F5F3] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div><p className="mb-4 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#9A754D]"><span className="h-px w-6 bg-[#9A754D]" /> The details</p><h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">Nothing left to chance.</h2><p className="mt-4 max-w-[310px] text-xs leading-6 text-zinc-500">The engineering behind the experience, in the detail it deserves.</p><button type="button" onClick={() => setBagOpen(true)} className="mt-7 inline-flex items-center gap-2 border-b border-[#9A754D] pb-2 text-[9px] uppercase tracking-[0.13em] text-zinc-700 transition hover:text-[#9A754D]">Order Kuro One <ArrowUpRight size={12} /></button></div>
            <div>
              <div className="divide-y divide-zinc-300 border-y border-zinc-300">
                {specs.map((group, index) => {
                  const isOpen = openSpec === index;
                  return (
                    <div key={group.title}>
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpenSpec(isOpen ? null : index)} className="flex w-full items-center justify-between py-5 text-left">
                        <span className={`font-serif text-xl ${isOpen ? "text-[#121212]" : "text-zinc-500"}`}>{group.title}</span>
                        <span className={`flex h-7 w-7 items-center justify-center border transition ${isOpen ? "rotate-180 border-[#9A754D] text-[#9A754D]" : "border-zinc-300 text-zinc-500"}`}><ChevronDown size={14} /></span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                            <dl className="grid gap-x-8 pb-5 sm:grid-cols-2">
                              {group.rows.map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-t border-zinc-200 py-3"><dt className="text-[9px] text-zinc-500">{label}</dt><dd className="text-right text-[9px] text-zinc-800">{value}</dd></div>)}
                            </dl>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
              <div className="mt-10">
                <p className="mb-3 text-[8px] uppercase tracking-[0.17em] text-zinc-400">A few practical notes</p>
                <div className="divide-y divide-zinc-300 border-y border-zinc-300">
                  {productFaqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={faq.question}>
                        <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 py-4 text-left">
                          <span className={`text-xs ${isOpen ? "text-zinc-900" : "text-zinc-500"}`}>{faq.question}</span>
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center border transition ${isOpen ? "rotate-45 border-[#9A754D] text-[#9A754D]" : "border-zinc-300 text-zinc-500"}`}><Plus size={12} /></span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden"><p className="max-w-[620px] pb-4 pr-8 text-[10px] leading-5 text-zinc-500">{faq.answer}</p></motion.div>}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#121212] px-5 py-24 text-white sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div><p className="mb-4 text-[8px] uppercase tracking-[0.2em] text-[#c8a47a]">The Kuro listening promise</p><h2 className="font-serif text-3xl tracking-[-0.04em] sm:text-4xl">Listen at your own pace.</h2><p className="mt-3 max-w-[470px] text-xs leading-5 text-white/45">Take 30 days with Kuro One. If the music doesn&apos;t feel different, send it back. We&apos;ll make it easy.</p></div>
            <button type="button" onClick={addToBag} className="group inline-flex items-center justify-center gap-2 bg-[#F5F5F3] px-6 py-3.5 text-[9px] font-medium uppercase tracking-[0.13em] text-[#121212] transition hover:bg-white">Make it yours — ${price}<ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" /></button>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-300 bg-[#e9e8e3] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-9 border-b border-zinc-300 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <a href="#overview" className="inline-flex items-center gap-2.5"><span className="flex h-7 w-7 items-center justify-center border border-[#9A754D]"><span className="h-2 w-2 rotate-45 bg-[#9A754D]" /></span><span className="text-[10px] font-semibold tracking-[0.19em]">KURO <span className="font-normal text-zinc-400">ACOUSTICS</span></span></a>
              <p className="mt-4 max-w-[240px] text-[9px] leading-5 text-zinc-500">Objects for listening. Made with intention in Copenhagen, Denmark.</p>
            </div>
            <div><h3 className="text-[8px] uppercase tracking-[0.16em] text-zinc-400">Discover</h3><div className="mt-4 space-y-3 text-[9px] text-zinc-600"><a href="#overview" className="block hover:text-black">Kuro One</a><a href="#sound" className="block hover:text-black">Sound profiles</a><a href="#craft" className="block hover:text-black">Our materials</a></div></div>
            <div><h3 className="text-[8px] uppercase tracking-[0.16em] text-zinc-400">Support</h3><div className="mt-4 space-y-3 text-[9px] text-zinc-600"><a href="#specs" className="block hover:text-black">Product specifications</a><a href="#specs" className="block hover:text-black">Warranty & returns</a><a href="mailto:hello@kuro.example" className="block hover:text-black">Contact us</a></div></div>
            <div><h3 className="text-[8px] uppercase tracking-[0.16em] text-zinc-400">A quieter note</h3><p className="mt-4 max-w-[210px] text-[9px] leading-5 text-zinc-500">Occasional notes on sound, material, and the art of listening.</p><a href="mailto:hello@kuro.example" className="mt-3 inline-flex items-center gap-2 border-b border-zinc-400 pb-1 text-[9px] text-zinc-700 hover:border-[#9A754D] hover:text-[#9A754D]">Write to the studio <ArrowRight size={11} /></a></div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-5 text-[8px] text-zinc-400 sm:flex-row sm:items-center"><p>© 2025 KURO Acoustics. Copenhagen, Denmark.</p><div className="flex gap-5"><a href="#specs" className="hover:text-zinc-700">Privacy</a><a href="#specs" className="hover:text-zinc-700">Terms</a><span>Designed for the long listen.</span></div></div>
        </div>
      </footer>

      <BagDrawer
        open={bagOpen}
        finish={finish}
        quantity={quantity}
        setQuantity={setQuantity}
        onClose={() => setBagOpen(false)}
      />
    </div>
  );
}
