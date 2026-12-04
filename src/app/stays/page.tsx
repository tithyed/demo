"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Stay = {
  id: string;
  name: string;
  location: string;
  region: string;
  rate: number;
  guests: number;
  type: string;
  image: string;
  imageAlt: string;
  description: string;
  cleaningFee: number;
};

const stays: Stay[] = [
  {
    id: "casa-selva",
    name: "Casa Selva",
    location: "Todos Santos, Mexico",
    region: "Mexico",
    rate: 485,
    guests: 4,
    type: "Desert modern",
    image: "photo-1600607687939-ce8a6c25118c",
    imageAlt: "Sculptural white villa opening onto a sunlit garden",
    description:
      "A quiet study in shade and light, set between the Sierra de la Laguna and the Pacific. Handmade plaster, a private courtyard, and mornings that ask nothing of you.",
    cleaningFee: 95,
  },
  {
    id: "the-a-frame",
    name: "The A-Frame",
    location: "Catskills, New York",
    region: "United States",
    rate: 360,
    guests: 2,
    type: "Forest cabin",
    image: "photo-1449158743715-0a90ebb6d2d8",
    imageAlt: "Contemporary timber cabin tucked into a deep green forest",
    description:
      "A considered cabin for two, tucked into a stand of hemlock. Wake to the forest, make coffee slowly, and spend the evening by the fire.",
    cleaningFee: 75,
  },
  {
    id: "villa-oliva",
    name: "Villa Oliva",
    location: "Noto, Sicily",
    region: "Italy",
    rate: 620,
    guests: 6,
    type: "Restored masseria",
    image: "photo-1613490493576-7fde63acd811",
    imageAlt: "Mediterranean villa with pale stone terraces and a still blue pool",
    description:
      "Old stone, olive shade, and a long table made for a full house. A restored country home just beyond the baroque streets of Noto.",
    cleaningFee: 140,
  },
  {
    id: "piedra-house",
    name: "Piedra House",
    location: "Valle de Bravo, Mexico",
    region: "Mexico",
    rate: 540,
    guests: 5,
    type: "Lake house",
    image: "photo-1600210492486-724fe5c67fb0",
    imageAlt: "Warm contemporary living space with natural wood and stone",
    description:
      "A cedar-and-stone retreat above the water, designed around the changing light. Take the morning on the terrace and the afternoon on the lake.",
    cleaningFee: 110,
  },
  {
    id: "atelier-azure",
    name: "Atelier Azure",
    location: "Comporta, Portugal",
    region: "Portugal",
    rate: 440,
    guests: 3,
    type: "Coastal hideaway",
    image: "photo-1600607687920-4e2a09cf159d",
    imageAlt: "Calm modern coastal home with warm neutral interiors",
    description:
      "An easygoing coastal home among the pines. Salt air, soft linen, and the long, unhurried beaches of the Alentejo a short ride away.",
    cleaningFee: 85,
  },
  {
    id: "casa-nube",
    name: "Casa Nube",
    location: "Oaxaca, Mexico",
    region: "Mexico",
    rate: 395,
    guests: 4,
    type: "Courtyard home",
    image: "photo-1600566753086-00f18fb6b3ea",
    imageAlt: "Minimalist courtyard home framed by greenery and natural materials",
    description:
      "A small urban sanctuary with a generous courtyard. Collected objects, local craft, and the best of Oaxaca just beyond the front door.",
    cleaningFee: 90,
  },
];

const regions = ["Anywhere", "Mexico", "United States", "Italy", "Portugal"];

const faqs = [
  {
    question: "What makes an Aether stay different?",
    answer:
      "Every home is personally visited and selected for its architecture, sense of place, and thoughtful hosting. We look for places that feel like somewhere, not just somewhere to sleep.",
  },
  {
    question: "When is payment taken?",
    answer:
      "A 30% deposit secures your dates. The remaining balance is charged 30 days before arrival. For stays booked within 30 days, the full amount is due at confirmation.",
  },
  {
    question: "Can I change or cancel my reservation?",
    answer:
      "Each home has its own cancellation window, shown clearly before you book. Our guest team can help you find another set of dates or a different home if plans change.",
  },
  {
    question: "Are the homes suitable for children?",
    answer:
      "It depends on the home. Use the guest selector to find places with the right capacity, then check the individual listing details for family-specific amenities and safety notes.",
  },
];

function UnsplashPhoto({
  photo,
  alt,
  className = "",
  sizes = "100vw",
}: {
  photo: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1400&q=85`}
      alt={alt}
      sizes={sizes}
      className={className}
    />
  );
}

function BookingModal({
  stay,
  nights,
  guests,
  onClose,
}: {
  stay: Stay | null;
  nights: number;
  guests: number;
  onClose: () => void;
}) {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!stay) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stay, onClose]);

  useEffect(() => {
    setConfirmed(false);
  }, [stay?.id]);

  if (!stay) return null;

  const subtotal = stay.rate * nights;
  const total = subtotal + stay.cleaningFee;

  return (
    <AnimatePresence>
      {stay && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-zinc-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stay-modal-title"
            className="relative max-h-[92vh] w-full max-w-[760px] overflow-y-auto bg-[#F9F8F6] text-[#18181B] shadow-2xl sm:max-h-[88vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F9F8F6]/90 text-zinc-700 transition hover:bg-white"
            >
              <X size={16} />
            </button>
            <div className="grid md:grid-cols-[1fr_0.95fr]">
              <div className="relative min-h-[230px] md:min-h-[490px]">
                <UnsplashPhoto
                  photo={stay.image}
                  alt={stay.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {confirmed ? (
                    <motion.div
                      key="confirmed"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex min-h-[390px] flex-col items-center justify-center text-center"
                    >
                      <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                        <Check size={23} />
                      </span>
                      <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]">
                        Request received
                      </p>
                      <h2 className="font-serif text-3xl tracking-tight">A little closer to away.</h2>
                      <p className="mt-3 max-w-[300px] text-sm leading-6 text-zinc-500">
                        We&apos;ve saved your request for {stay.name}. Our reservations team will be in touch to confirm your dates.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-7 inline-flex items-center gap-2 bg-zinc-900 px-5 py-3 text-xs font-medium text-white transition hover:bg-zinc-700"
                      >
                        Back to stays <ArrowRight size={13} />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="booking"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#B45309]">
                        Aether collection / {stay.type}
                      </p>
                      <h2 id="stay-modal-title" className="mt-2 font-serif text-3xl tracking-tight">
                        {stay.name}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                        <MapPin size={12} /> {stay.location}
                      </p>
                      <p className="mt-5 text-xs leading-5 text-zinc-600">{stay.description}</p>
                      <div className="mt-6 border-y border-zinc-200 py-5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-zinc-600">{`$${stay.rate} × ${nights} ${nights === 1 ? "night" : "nights"}`}</span>
                          <span>${subtotal.toLocaleString("en-US")}</span>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <span className="text-zinc-600">One-time cleaning fee</span>
                          <span>${stay.cleaningFee.toLocaleString("en-US")}</span>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-4">
                          <span className="text-sm font-medium">Estimated total</span>
                          <span className="font-serif text-2xl">${total.toLocaleString("en-US")}</span>
                        </div>
                        <p className="mt-1 text-right text-[9px] text-zinc-400">USD · taxes calculated at checkout</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[10px] text-zinc-500">
                        <span>{nights} {nights === 1 ? "night" : "nights"}</span><span>{guests} {guests === 1 ? "guest" : "guests"}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConfirmed(true)}
                        className="mt-5 flex w-full items-center justify-center gap-2 bg-[#B45309] px-5 py-3.5 text-xs font-medium text-white transition hover:bg-amber-800"
                      >
                        Request to reserve <ArrowRight size={14} />
                      </button>
                      <p className="mt-3 text-center text-[9px] text-zinc-400">No payment is taken until your stay is confirmed.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function StaysPage() {
  const [location, setLocation] = useState("Anywhere");
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredStays = useMemo(
    () =>
      stays.filter(
        (stay) =>
          (location === "Anywhere" || stay.region === location) &&
          stay.guests >= guests,
      ),
    [location, guests],
  );

  function toggleWishlist(id: string) {
    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setNewsletterSubmitted(true);
  }

  return (
    <div
      className="min-h-screen bg-[#F9F8F6] font-sans text-[#18181B] antialiased selection:bg-amber-100 selection:text-amber-950"
      style={{ colorScheme: "light" }}
    >
      <header className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#F9F8F6]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Aether Stays home">
            <span className="flex h-8 w-8 items-center justify-center border border-[#B45309]/30 text-[#B45309]">
              <span className="h-3 w-3 rotate-45 border border-current" />
            </span>
            <span className="font-serif text-[15px] font-medium tracking-[0.1em]">AETHER <span className="text-zinc-400">STAYS</span></span>
          </a>
          <div className="hidden items-center gap-8 text-[11px] text-zinc-600 md:flex">
            <a href="#destinations" className="transition hover:text-[#B45309]">Destinations</a>
            <a href="#architecture" className="transition hover:text-[#B45309]">Architecture</a>
            <a href="#experiences" className="transition hover:text-[#B45309]">Experiences</a>
            <a href="#journal" className="transition hover:text-[#B45309]">Journal</a>
          </div>
          <div className="flex items-center gap-2">
            <a href="#destinations" className="hidden border border-[#B45309] px-4 py-2.5 text-[10px] font-medium text-[#B45309] transition hover:bg-[#B45309] hover:text-white sm:inline-flex">
              Reserve stay <ArrowUpRight size={12} className="ml-2" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center border border-[#E4E4E7] md:hidden"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#E4E4E7] bg-[#F9F8F6] md:hidden"
            >
              <div className="space-y-1 px-5 py-4">
                {[
                  ["Destinations", "#destinations"],
                  ["Architecture", "#architecture"],
                  ["Experiences", "#experiences"],
                  ["Journal", "#journal"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-3 text-sm text-zinc-600 hover:bg-white"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href="#destinations"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 bg-[#B45309] px-4 py-3 text-xs font-medium text-white"
                >
                  Reserve stay <ArrowRight size={13} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="relative mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="relative min-h-[610px] overflow-hidden sm:min-h-[680px]">
            <UnsplashPhoto
              photo="photo-1600607687920-4e2a09cf159d"
              alt="A serene modernist villa nestled into a natural landscape"
              className="absolute inset-0 h-full w-full object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
            <div className="relative flex min-h-[610px] flex-col justify-center px-6 pb-28 pt-16 text-white sm:min-h-[680px] sm:px-12 lg:px-20">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[740px]"
              >
                <p className="mb-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-white/75">
                  <span className="h-px w-7 bg-white/70" /> Places with a point of view
                </p>
                <h1 className="font-serif text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-[0.91] tracking-[-0.06em]">
                  Stay somewhere
                  <br />
                  <span className="italic">that stays with you.</span>
                </h1>
                <p className="mt-6 max-w-[370px] text-sm leading-6 text-white/80">
                  A considered collection of architectural homes, far from the everyday.
                </p>
                <a href="#destinations" className="mt-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white transition hover:text-white/70">
                  Explore the collection <ArrowDown size={13} />
                </a>
              </motion.div>
              <div className="absolute bottom-7 right-7 hidden text-right text-[8px] uppercase tracking-[0.17em] text-white/70 sm:block">
                <span className="block">Casa del Agua</span>
                <span className="mt-1 block">Pacific coast, Baja California</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto -mt-16 max-w-[1060px] px-2 sm:-mt-[54px] sm:px-8">
            <div className="grid border border-white/60 bg-[#F9F8F6]/95 p-4 shadow-[0_16px_50px_rgba(24,24,27,0.12)] backdrop-blur-xl sm:grid-cols-[1.4fr_0.8fr_0.8fr_auto] sm:items-end sm:p-5">
              <label className="border-b border-[#E4E4E7] pb-3 sm:border-b-0 sm:border-r sm:px-4 sm:pb-0 sm:pr-5 sm:pl-0">
                <span className="block text-[8px] font-medium uppercase tracking-[0.16em] text-zinc-400">Where to?</span>
                <span className="relative mt-2 block">
                  <MapPin size={13} className="absolute left-0 top-1/2 -translate-y-1/2 text-[#B45309]" />
                  <select
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    aria-label="Select destination"
                    className="w-full appearance-none bg-transparent pl-5 pr-5 text-xs text-zinc-800 outline-none"
                  >
                    {regions.map((region) => <option key={region}>{region}</option>)}
                  </select>
                  <ChevronDown size={12} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-zinc-400" />
                </span>
              </label>
              <div className="flex items-center justify-between border-b border-[#E4E4E7] py-3 sm:border-b-0 sm:border-r sm:px-5 sm:py-0">
                <div>
                  <span className="block text-[8px] font-medium uppercase tracking-[0.16em] text-zinc-400">Nights</span>
                  <span className="mt-2 block text-xs text-zinc-800">{nights} nights</span>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Remove one night" onClick={() => setNights((count) => Math.max(1, count - 1))} className="flex h-7 w-7 items-center justify-center border border-[#E4E4E7] text-zinc-600 hover:border-zinc-400"><Minus size={12} /></button>
                  <button type="button" aria-label="Add one night" onClick={() => setNights((count) => Math.min(30, count + 1))} className="flex h-7 w-7 items-center justify-center border border-[#E4E4E7] text-zinc-600 hover:border-zinc-400"><Plus size={12} /></button>
                </div>
              </div>
              <label className="border-b border-[#E4E4E7] py-3 sm:border-b-0 sm:border-r sm:px-5 sm:py-0">
                <span className="block text-[8px] font-medium uppercase tracking-[0.16em] text-zinc-400">Guests</span>
                <span className="relative mt-2 block">
                  <select value={guests} onChange={(event) => setGuests(Number(event.target.value))} aria-label="Select number of guests" className="w-full appearance-none bg-transparent pr-5 text-xs text-zinc-800 outline-none">
                    {[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={number}>{number} {number === 1 ? "guest" : "guests"}</option>)}
                  </select>
                  <ChevronDown size={12} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-zinc-400" />
                </span>
              </label>
              <a href="#destinations" className="mt-3 flex items-center justify-center gap-2 bg-[#B45309] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.12em] text-white transition hover:bg-amber-800 sm:ml-4 sm:mt-0">
                Find a stay <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Press and guest rating" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center justify-between gap-6 border-y border-[#E4E4E7] py-6 text-center md:flex-row md:text-left">
            <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-zinc-400">As seen in</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-zinc-500 sm:gap-x-9">
              <span className="font-serif text-sm tracking-[0.03em]">Architectural Digest</span>
              <span className="hidden h-4 w-px bg-[#E4E4E7] sm:block" />
              <span className="font-serif text-sm italic">Condé Nast Traveler</span>
              <span className="hidden h-4 w-px bg-[#E4E4E7] sm:block" />
              <span className="font-serif text-sm tracking-[0.1em]">Wallpaper*</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-600">
              <span className="flex gap-0.5 text-[#B45309]">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={11} fill="currentColor" strokeWidth={0} />)}</span>
              <span className="font-medium">4.98</span><span className="text-zinc-400">guest rating</span>
            </div>
          </div>
        </section>

        <section id="destinations" className="scroll-mt-24 mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]"><span className="h-px w-6 bg-[#B45309]" /> Places to settle into</p>
              <h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">The considered collection.</h2>
            </div>
            <p className="max-w-[330px] text-xs leading-5 text-zinc-500">Each home chosen for its architecture, its setting, and the feeling of being exactly where you should be.</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4">
            <p className="text-[10px] text-zinc-500">
              {filteredStays.length} {filteredStays.length === 1 ? "home" : "homes"}
              {location !== "Anywhere" ? ` in ${location}` : " in the collection"}
              <span className="text-zinc-400"> · {guests} {guests === 1 ? "guest" : "guests"} · {nights} {nights === 1 ? "night" : "nights"}</span>
            </p>
            <span className="text-[9px] text-zinc-400">Thoughtfully hosted, always.</span>
          </div>
          {filteredStays.length ? (
            <motion.div layout className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredStays.map((stay, index) => (
                  <motion.article
                    layout
                    key={stay.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3, delay: index * 0.035 }}
                    className="group min-w-0"
                  >
                    <div className="relative aspect-[1.18] overflow-hidden bg-zinc-200">
                      <UnsplashPhoto
                        photo={stay.image}
                        alt={stay.imageAlt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                      />
                      <span className="absolute left-4 top-4 bg-[#F9F8F6]/90 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.12em] text-zinc-700 backdrop-blur-sm">{stay.type}</span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(stay.id)}
                        aria-label={wishlist.includes(stay.id) ? `Remove ${stay.name} from wishlist` : `Add ${stay.name} to wishlist`}
                        aria-pressed={wishlist.includes(stay.id)}
                        className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition ${wishlist.includes(stay.id) ? "bg-[#B45309] text-white" : "bg-[#F9F8F6]/90 text-zinc-700 hover:bg-white"}`}
                      >
                        <Heart size={15} fill={wishlist.includes(stay.id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="flex items-start justify-between gap-3 px-1 pt-4">
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl tracking-tight text-[#18181B]">{stay.name}</h3>
                        <p className="mt-1 flex items-center gap-1 text-[10px] text-zinc-500"><MapPin size={11} /> {stay.location}</p>
                      </div>
                      <p className="shrink-0 text-right text-[10px] text-zinc-500"><span className="font-medium text-zinc-900">${stay.rate}</span> / night</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] px-1 pt-3">
                      <span className="text-[9px] text-zinc-400">Up to {stay.guests} guests</span>
                      <button type="button" onClick={() => setSelectedStay(stay)} className="group/link inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#B45309] transition hover:text-amber-800">
                        Inspect & book <ArrowRight size={12} className="transition-transform group-hover/link:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8 border border-[#E4E4E7] bg-white p-8 text-center">
              <p className="font-serif text-xl">A little more room to choose.</p>
              <p className="mt-2 text-xs text-zinc-500">No homes match that guest count in this destination. Try fewer guests or a different place.</p>
              <button type="button" onClick={() => { setGuests(2); setLocation("Anywhere"); }} className="mt-4 text-[10px] font-medium text-[#B45309] underline underline-offset-4">Clear filters</button>
            </div>
          )}
        </section>

        <section id="architecture" className="scroll-mt-24 mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="grid bg-[#EFEDE8] lg:grid-cols-[1.04fr_0.96fr]">
            <div className="relative min-h-[370px] overflow-hidden sm:min-h-[480px]">
              <UnsplashPhoto
                photo="photo-1600210492486-724fe5c67fb0"
                alt="Thoughtfully crafted interior with natural stone, timber, and soft light"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute bottom-5 left-5 bg-[#F9F8F6]/90 px-3 py-2 text-[8px] uppercase tracking-[0.15em] text-zinc-600">Materials, in their own time</span>
            </div>
            <div className="p-6 sm:p-8 lg:p-12">
              <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]"><span className="h-px w-6 bg-[#B45309]" /> Architecture, thoughtfully lived</p>
              <h2 className="max-w-[470px] font-serif text-4xl leading-[1.04] tracking-[-0.05em] sm:text-5xl">A sense of place, built into every detail.</h2>
              <p className="mt-5 max-w-[440px] text-xs leading-6 text-zinc-600">We believe the best spaces do more with less. Every home in the collection has a point of view, grounded in its landscape and made for real life.</p>
              <div className="mt-8 divide-y divide-zinc-300/80 border-y border-zinc-300/80">
                {[
                  ["01", "Honest materials", "Stone, timber, linen. Materials that hold their character and feel at home in their surroundings."],
                  ["02", "Considered restraint", "A quieter palette leaves room for the light, the landscape, and the people you came with."],
                  ["03", "Made to belong", "Architecture that listens to its setting, from the first line drawn to the last chair placed."],
                ].map(([number, title, copy]) => (
                  <div key={number} className="grid grid-cols-[32px_1fr] gap-3 py-4 sm:gap-4">
                    <span className="pt-1 font-mono text-[9px] text-[#B45309]">{number}</span>
                    <div><h3 className="font-serif text-lg">{title}</h3><p className="mt-1.5 max-w-[380px] text-[10px] leading-5 text-zinc-500">{copy}</p></div>
                  </div>
                ))}
              </div>
              <a href="#experiences" className="mt-6 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.14em] text-zinc-700 transition hover:text-[#B45309]">How we choose each home <ArrowRight size={12} /></a>
            </div>
          </div>
        </section>

        <section id="experiences" className="scroll-mt-24 mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="grid gap-8 border-y border-[#E4E4E7] py-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]">The Aether feeling</p>
              <h2 className="font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">Arrive, and let the rest fall away.</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                ["01 / Before", "A thoughtful arrival", "The house is ready when you are. Local notes, a warm welcome, no unnecessary instructions."],
                ["02 / During", "Room to be present", "An outdoor shower, a long lunch, another chapter. The best plans can wait."],
                ["03 / After", "A little more rested", "A different rhythm has a way of following you home. That's part of the point."],
              ].map(([eyebrow, title, copy]) => (
                <div key={eyebrow} className="border-l border-[#B45309]/40 pl-4">
                  <p className="text-[8px] uppercase tracking-[0.14em] text-zinc-400">{eyebrow}</p>
                  <h3 className="mt-2 font-serif text-lg">{title}</h3>
                  <p className="mt-2 text-[10px] leading-5 text-zinc-500">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="journal" className="scroll-mt-24 bg-[#F0EEE9]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]"><span className="h-px w-6 bg-[#B45309]" /> Notes from elsewhere</p>
              <h2 className="font-serif text-4xl tracking-[-0.05em] sm:text-5xl">A few words that stayed.</h2>
              <p className="mt-4 max-w-[330px] text-xs leading-5 text-zinc-500">The best recommendation is a guest who wishes they had booked one more night.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["“The house had a way of making the whole week feel longer, in the best possible sense.”", "Maya R.", "Casa Selva · October 2025"],
                ["“Nothing felt overdone. Every detail was considered, and the landscape did the rest.”", "Thomas & Eli", "The A-Frame · September 2025"],
              ].map(([quote, name, stay]) => (
                <figure key={name} className="flex flex-col justify-between border border-[#E4E4E7] bg-[#F9F8F6] p-6 sm:p-8">
                  <div>
                    <span className="flex gap-0.5 text-[#B45309]">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={10} fill="currentColor" strokeWidth={0} />)}</span>
                    <blockquote className="mt-5 font-serif text-xl leading-[1.35] tracking-tight text-zinc-800">{quote}</blockquote>
                  </div>
                  <figcaption className="mt-7 border-t border-[#E4E4E7] pt-4">
                    <span className="flex items-center gap-1.5 text-[9px] font-medium text-zinc-700"><Check size={10} className="text-emerald-700" /> Verified guest · {name}</span>
                    <span className="mt-1 block text-[9px] text-zinc-400">{stay}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:px-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#B45309]"><span className="h-px w-6 bg-[#B45309]" /> The practical things</p>
            <h2 className="font-serif text-4xl tracking-[-0.05em]">Good to know.</h2>
            <p className="mt-4 max-w-[280px] text-xs leading-5 text-zinc-500">A few useful details before you start imagining the journey.</p>
          </div>
          <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left">
                    <span className={`font-serif text-lg ${isOpen ? "text-zinc-900" : "text-zinc-600"}`}>{faq.question}</span>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center border transition ${isOpen ? "rotate-45 border-[#B45309] bg-[#B45309] text-white" : "border-[#E4E4E7] text-zinc-500"}`}><Plus size={13} /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24 }} className="overflow-hidden">
                        <p className="max-w-[650px] pb-5 pr-8 text-xs leading-6 text-zinc-500">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E7] bg-[#F0EEE9]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-b border-[#E4E4E7] pb-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center border border-[#B45309]/30 text-[#B45309]"><span className="h-3 w-3 rotate-45 border border-current" /></span>
                <span className="font-serif text-[14px] tracking-[0.1em]">AETHER <span className="text-zinc-400">STAYS</span></span>
              </a>
              <p className="mt-4 max-w-[230px] text-[10px] leading-5 text-zinc-500">A collection of considered places, selected for the way they make you feel.</p>
            </div>
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.16em] text-zinc-400">Explore</h3>
              <div className="mt-4 space-y-3 text-[10px] text-zinc-600">
                <a href="#destinations" className="block transition hover:text-[#B45309]">All stays</a>
                <a href="#architecture" className="block transition hover:text-[#B45309]">Architecture</a>
                <a href="#experiences" className="block transition hover:text-[#B45309]">Experiences</a>
              </div>
            </div>
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.16em] text-zinc-400">The details</h3>
              <div className="mt-4 space-y-3 text-[10px] text-zinc-600">
                <a href="#faq" className="block transition hover:text-[#B45309]">Guest questions</a>
                <a href="mailto:hello@aetherstays.example" className="block transition hover:text-[#B45309]">Get in touch</a>
                <a href="#journal" className="block transition hover:text-[#B45309]">Journal</a>
              </div>
            </div>
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.16em] text-zinc-400">A letter from elsewhere</h3>
              <p className="mt-3 text-[10px] leading-5 text-zinc-500">Occasional notes on places, spaces, and taking the long way around.</p>
              <AnimatePresence mode="wait">
                {newsletterSubmitted ? (
                  <motion.p key="thanks" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center gap-2 text-[10px] text-emerald-800"><Check size={13} /> You&apos;re on the list. Until then, take the scenic route.</motion.p>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={submitNewsletter} className="mt-4 flex border-b border-zinc-400">
                    <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Your email address"
                      className="min-w-0 flex-1 bg-transparent py-2 text-[10px] text-zinc-800 outline-none placeholder:text-zinc-400"
                    />
                    <button type="submit" aria-label="Subscribe to newsletter" className="flex items-center justify-center pl-3 text-[#B45309] transition hover:text-amber-800"><ArrowRight size={14} /></button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-5 text-[8px] text-zinc-400 sm:flex-row sm:items-center">
            <p>© 2025 Aether Stays. Made for staying a little longer.</p>
            <div className="flex gap-5"><a href="#top" className="hover:text-zinc-600">Privacy</a><a href="#top" className="hover:text-zinc-600">Terms</a><span>Independent stays, considered together.</span></div>
          </div>
        </div>
      </footer>

      <BookingModal
        key={selectedStay?.id ?? "no-selection"}
        stay={selectedStay}
        nights={nights}
        guests={guests}
        onClose={() => setSelectedStay(null)}
      />
    </div>
  );
}
