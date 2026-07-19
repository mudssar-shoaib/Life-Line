import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Clock, Droplets, HandHeart, Heart, MapPin, Quote, Search, ShieldCheck, Users } from "lucide-react";
import heroImg from "../assets/hero.jpg";
import donorImg from "../assets/donor.jpg";
import teamImg from "../assets/team.jpg";
import patientImg from "../assets/patient.jpg";
import volunteerImg from "../assets/volunteer.jpg";
import { Counter } from "../components/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MM Lifeline Foundation — Every Drop Saves a Life" },
      { name: "description", content: "Donate blood, request blood, and support life-saving charity drives with MM Lifeline Foundation." },
    ],
  }),
  component: Home,
});

const GROUPS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"] as const;
const STOCK: Record<string, { units: number; status: "critical" | "low" | "stable" }> = {
  "A+": { units: 42, status: "stable" }, "A−": { units: 8, status: "low" },
  "B+": { units: 56, status: "stable" }, "B−": { units: 4, status: "critical" },
  "AB+": { units: 14, status: "low" }, "AB−": { units: 3, status: "critical" },
  "O+": { units: 71, status: "stable" }, "O−": { units: 5, status: "critical" },
};

const TESTIMONIALS = [
  { name: "Ayesha K.", role: "Recipient's Mother", quote: "My daughter needed 6 units in one night. MM Lifeline volunteers arrived within an hour. I have no words — only gratitude." },
  { name: "Dr. Farhan Malik", role: "Hematologist, Jinnah Hospital", quote: "Their coordination has saved lives that would otherwise be lost. A remarkable, disciplined network of donors." },
  { name: "Bilal R.", role: "Regular Donor, 22 donations", quote: "I started donating four years ago. Every drive feels like coming home. This is the family we choose." },
];

const FAQS = [
  { q: "Who can donate blood?", a: "Anyone aged 18–60 in good health, weighing at least 50 kg, with hemoglobin above 12.5 g/dL. You must not have donated in the past 3 months." },
  { q: "Does donation hurt?", a: "You'll feel a small pinch when the needle is inserted. The donation itself takes 8–10 minutes and most donors describe it as painless." },
  { q: "How often can I donate?", a: "Men can donate every 3 months and women every 4 months. Platelet donations can be more frequent." },
  { q: "How is Zakat / Sadaqah used?", a: "100% of your charity supports patient treatment costs, camp logistics, and testing supplies. We publish an annual audited report." },
  { q: "Is my data safe?", a: "Absolutely. Donor and patient data is encrypted and never shared with third parties. Consent is required for every match." },
];

function Home() {
  const [query, setQuery] = useState("");
  const [tIndex, setTIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const filtered = GROUPS.filter((g) => g.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="animate-fade-up">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Heart className="h-3 w-3" /> Every Drop Saves a Life
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
              Give the gift of <span className="gradient-text">life</span>.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              MM Lifeline Foundation connects blood donors with patients in critical need,
              organizes camps across the country, and channels Zakat & Sadaqah into life-saving care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/donate" className="btn-primary">Donate Blood <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/request" className="btn-outline">Request Blood</Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6">
              <Stat n={48213} suffix="+" label="Lives Impacted" />
              <Stat n={12540} suffix="+" label="Active Donors" />
              <Stat n={320} suffix="+" label="Camps Held" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl gradient-hero opacity-30 blur-3xl" />
            <img
              src={heroImg}
              alt="Hands united representing blood donation"
              width={1600}
              height={1000}
              className="relative rounded-3xl object-cover shadow-elegant"
            />
          </div>
        </div>
      </section>

      {/* BLOOD GROUP SEARCH */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeader eyebrow="Live Availability" title="Find blood by group" subtitle="Real-time stock across our partner banks. Search your group below." />
        <div className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: A+, O−, AB…"
            className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {filtered.map((g) => {
            const s = STOCK[g];
            const tone = s.status === "critical" ? "text-primary" : s.status === "low" ? "text-amber-500" : "text-emerald-500";
            return (
              <div key={g} className="card-surface p-5 text-center">
                <div className="gradient-text font-display text-4xl font-bold">{g}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.units} units</div>
                <div className={`mt-3 text-xs font-semibold uppercase tracking-wider ${tone}`}>{s.status}</div>
              </div>
            );
          })}
          {filtered.length === 0 && <p className="col-span-full text-center text-muted-foreground">No groups match "{query}"</p>}
        </div>
      </section>

      {/* MISSION / FEATURES */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeader eyebrow="What We Do" title="A lifeline built on trust" subtitle="Four pillars that guide every drive, every match, every donation." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Droplets, title: "Blood Donation", desc: "Screened, safe, and stored under strict protocols across 40+ centers." },
              { icon: HandHeart, title: "Patient Support", desc: "Emergency matches within 60 minutes. 24/7 helpline for critical cases." },
              { icon: ShieldCheck, title: "Zakat & Sadaqah", desc: "Every rupee audited. Direct funding for camps, testing, and treatment." },
              { icon: Users, title: "Volunteer Network", desc: "2,000+ trained volunteers running camps in 30 cities nationwide." },
            ].map((f) => (
              <div key={f.title} className="card-surface p-6">
                <div className="grid h-12 w-12 place-items-center rounded-xl gradient-hero text-primary-foreground shadow-glow">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader eyebrow="How It Works" title="From your arm, to a life saved" />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { step: "01", title: "Register", desc: "Fill our short form or walk into any partner center. It takes 2 minutes." },
            { step: "02", title: "Donate", desc: "A trained phlebotomist collects one unit — about 10 minutes of your day." },
            { step: "03", title: "Save a life", desc: "Your unit is screened, matched, and delivered to a patient in need." },
          ].map((s) => (
            <div key={s.step} className="relative rounded-2xl border border-border bg-card p-8">
              <div className="gradient-text font-display text-6xl font-bold leading-none">{s.step}</div>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHeader eyebrow="Our Work" title="Moments of impact" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { src: donorImg, label: "Donor Care" },
            { src: teamImg, label: "Camp Volunteers" },
            { src: volunteerImg, label: "Blood Bank" },
            { src: patientImg, label: "Patient Support" },
          ].map((i) => (
            <div key={i.label} className="group relative overflow-hidden rounded-2xl">
              <img src={i.src} alt={i.label} loading="lazy" width={1200} height={900} className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 text-white">
                <p className="text-sm font-semibold">{i.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <Quote className="mx-auto h-10 w-10 text-primary" />
          <p className="mt-6 min-h-[7rem] font-display text-2xl leading-relaxed sm:text-3xl">
            "{TESTIMONIALS[tIndex].quote}"
          </p>
          <div className="mt-6 text-sm">
            <div className="font-semibold">{TESTIMONIALS[tIndex].name}</div>
            <div className="text-muted-foreground">{TESTIMONIALS[tIndex].role}</div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3">
            <button aria-label="Previous" onClick={() => setTIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-accent">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} aria-label={`Slide ${i+1}`} onClick={() => setTIndex(i)} className={`h-2 w-2 rounded-full transition-all ${tIndex === i ? "w-8 bg-primary" : "bg-muted-foreground/30"}`} />
            ))}
            <button aria-label="Next" onClick={() => setTIndex((i) => (i + 1) % TESTIMONIALS.length)} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-accent">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <SectionHeader eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {FAQS.map((f, i) => (
            <button key={f.q} onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-5 text-left transition-colors hover:bg-accent/50">
              <div className="flex items-start justify-between gap-4">
                <span className="font-semibold">{f.q}</span>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-xs transition-transform ${openFaq === i ? "rotate-45 bg-primary text-primary-foreground border-primary" : ""}`}>+</span>
              </div>
              {openFaq === i && <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>}
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl gradient-hero px-6 py-16 text-center text-primary-foreground shadow-elegant sm:px-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <h2 className="relative font-display text-3xl font-bold sm:text-5xl">Be someone's miracle today</h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-primary-foreground/90">
            One donation can save up to three lives. Join thousands of everyday heroes across the nation.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/donate" className="inline-flex items-center gap-2 rounded-lg bg-background px-6 py-3 text-sm font-semibold text-primary transition-transform hover:scale-105">
              <Droplets className="h-4 w-4" /> Donate Blood
            </Link>
            <Link to="/volunteer" className="inline-flex items-center gap-2 rounded-lg border-2 border-white/70 px-6 py-3 text-sm font-semibold hover:bg-white/10">
              <Users className="h-4 w-4" /> Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</div>}
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function Stat({ n, suffix, label }: { n: number; suffix?: string; label: string }) {
  return (
    <div>
      <div className="gradient-text font-display text-3xl font-bold sm:text-4xl"><Counter end={n} suffix={suffix} /></div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
