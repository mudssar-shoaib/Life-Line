import { createFileRoute } from "@tanstack/react-router";
import { Award, Heart, Target, Users } from "lucide-react";
import { PageHero } from "../components/PageHero";
import teamImg from "../assets/team.jpg";
import { Counter } from "../components/Counter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MM Lifeline Foundation" },
      { name: "description", content: "Our mission, story, and the team behind Pakistan's most trusted blood donation network." },
      { property: "og:title", content: "About MM Lifeline Foundation" },
      { property: "og:description", content: "A community-powered network saving lives one drop at a time." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="A promise, kept in every drop." subtitle="Founded in 2014 in memory of Mahmood Muhammad, our foundation began with one van and 12 volunteers. Today we run one of Pakistan's largest voluntary blood networks." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <img src={teamImg} alt="Our volunteer team" width={1200} height={900} loading="lazy" className="rounded-3xl shadow-elegant" />
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Built by the community, for the community.</h2>
            <p className="mt-4 text-muted-foreground">
              We believe healthcare is a right, not a privilege. MM Lifeline runs on unpaid volunteers,
              transparent donations, and a fierce belief that no patient should die waiting for blood.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <Metric n={48213} suffix="+" label="Lives Impacted" />
              <Metric n={12540} suffix="+" label="Active Donors" />
              <Metric n={320} suffix="+" label="Camps Held" />
              <Metric n={30} suffix="" label="Cities Covered" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Our Values</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, t: "Compassion", d: "Every request is a family in fear. We show up with care." },
              { icon: Target, t: "Transparency", d: "Every rupee, every unit is audited and traceable." },
              { icon: Users, t: "Community", d: "We're not an NGO — we're neighbors helping neighbors." },
              { icon: Award, t: "Excellence", d: "Certified processes, screened supplies, zero shortcuts." },
            ].map((v) => (
              <div key={v.t} className="card-surface p-6">
                <div className="grid h-12 w-12 place-items-center rounded-xl gradient-hero text-primary-foreground">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Journey</h2>
        <ol className="mt-12 space-y-6 border-l-2 border-primary/30 pl-6">
          {[
            { y: "2014", t: "Founded in Lahore with 12 volunteers and a single donation van." },
            { y: "2017", t: "First permanent blood bank opens; 5,000+ donors registered." },
            { y: "2020", t: "COVID-19 plasma drive: 8,000+ units collected in 90 days." },
            { y: "2023", t: "Nationwide expansion; helpline 1122 partnership signed." },
            { y: "2025", t: "12,000+ active donors, 40+ centers, 30 cities." },
          ].map((m) => (
            <li key={m.y} className="relative">
              <span className="absolute -left-[34px] top-1 grid h-6 w-6 place-items-center rounded-full gradient-hero text-[10px] font-bold text-primary-foreground">•</span>
              <div className="text-sm font-semibold text-primary">{m.y}</div>
              <p className="mt-1 text-muted-foreground">{m.t}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Metric({ n, suffix, label }: { n: number; suffix?: string; label: string }) {
  return (
    <div>
      <div className="gradient-text font-display text-3xl font-bold"><Counter end={n} suffix={suffix} /></div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
