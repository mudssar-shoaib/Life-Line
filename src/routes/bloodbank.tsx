import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/bloodbank")({
  head: () => ({
    meta: [
      { title: "Blood Bank — Live Availability | MM Lifeline" },
      { name: "description", content: "Live inventory across our partner blood banks. Filter by blood group and city." },
    ],
  }),
  component: BloodBank,
});

const GROUPS = ["All", "A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];

type Bank = { name: string; city: string; group: string; units: number; updated: string };
const BANKS: Bank[] = [
  { name: "Jinnah Central Bank", city: "Lahore", group: "O+", units: 71, updated: "2 min ago" },
  { name: "Jinnah Central Bank", city: "Lahore", group: "O−", units: 5, updated: "2 min ago" },
  { name: "Jinnah Central Bank", city: "Lahore", group: "A+", units: 42, updated: "2 min ago" },
  { name: "Aga Khan Center", city: "Karachi", group: "B+", units: 56, updated: "5 min ago" },
  { name: "Aga Khan Center", city: "Karachi", group: "AB+", units: 14, updated: "5 min ago" },
  { name: "Aga Khan Center", city: "Karachi", group: "AB−", units: 3, updated: "5 min ago" },
  { name: "PIMS Islamabad", city: "Islamabad", group: "A−", units: 8, updated: "8 min ago" },
  { name: "PIMS Islamabad", city: "Islamabad", group: "B−", units: 4, updated: "8 min ago" },
  { name: "PIMS Islamabad", city: "Islamabad", group: "O+", units: 33, updated: "8 min ago" },
  { name: "Faisalabad Regional", city: "Faisalabad", group: "A+", units: 26, updated: "12 min ago" },
  { name: "Faisalabad Regional", city: "Faisalabad", group: "O−", units: 2, updated: "12 min ago" },
  { name: "Multan Nishtar Bank", city: "Multan", group: "B+", units: 19, updated: "20 min ago" },
];

function BloodBank() {
  const [group, setGroup] = useState("All");
  const [city, setCity] = useState("");
  const cities = useMemo(() => Array.from(new Set(BANKS.map((b) => b.city))), []);
  const filtered = BANKS.filter((b) => (group === "All" || b.group === group) && (city === "" || b.city === city));

  return (
    <>
      <PageHero eyebrow="Blood Bank" title="Live availability, always." subtitle="Updated every minute from our partner centers across Pakistan." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <button key={g} onClick={() => setGroup(g)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${group === g ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card hover:border-primary/50"}`}>
                {g}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 rounded-full border border-border bg-card px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-transparent py-2 pr-2 text-sm outline-none">
              <option value="">All cities</option>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b, i) => {
            const tone = b.units < 6 ? "text-primary" : b.units < 20 ? "text-amber-500" : "text-emerald-500";
            const status = b.units < 6 ? "Critical" : b.units < 20 ? "Low" : "Stable";
            return (
              <div key={i} className="card-surface p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{b.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {b.city}</p>
                  </div>
                  <div className="gradient-text font-display text-3xl font-bold">{b.group}</div>
                </div>
                <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
                  <div>
                    <div className="text-3xl font-bold">{b.units}</div>
                    <div className="text-xs text-muted-foreground">units available</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${tone}`}>{status}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{b.updated}</div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
              No stock found for this filter. Try another group or city.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
