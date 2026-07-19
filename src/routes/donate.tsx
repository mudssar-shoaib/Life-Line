import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Droplets } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate Blood — MM Lifeline Foundation" },
      { name: "description", content: "Register as a blood donor. Save up to three lives with a single donation." },
      { property: "og:title", content: "Donate Blood — MM Lifeline" },
      { property: "og:description", content: "Register in 2 minutes. Save lives for a lifetime." },
    ],
  }),
  component: Donate,
});

const GROUPS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];

function Donate() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    if (!String(fd.get("name") ?? "").trim()) errs.name = "Full name is required";
    const phone = String(fd.get("phone") ?? "");
    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) errs.phone = "Enter a valid phone number";
    const email = String(fd.get("email") ?? "");
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errs.email = "Enter a valid email";
    const age = Number(fd.get("age"));
    if (!age || age < 18 || age > 60) errs.age = "Age must be between 18 and 60";
    if (!fd.get("group")) errs.group = "Select a blood group";
    if (!fd.get("city")) errs.city = "City is required";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow="Become a Donor" title="One donation. Three lives. Zero effort." subtitle="Register below. We'll match you with a nearby camp or emergency request within days." />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="card-surface p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary animate-pulse-drop" />
                <h2 className="mt-4 text-2xl font-bold">You're registered — thank you!</h2>
                <p className="mt-2 text-muted-foreground">Our coordinator will reach out within 24 hours to confirm your nearest camp.</p>
                <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">Register another donor</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5" noValidate>
                <h2 className="text-2xl font-bold">Donor Registration</h2>
                <Field label="Full Name" name="name" error={errors.name} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Phone" name="phone" type="tel" placeholder="+92 300 1234567" error={errors.phone} />
                  <Field label="Email (optional)" name="email" type="email" error={errors.email} />
                </div>
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Age" name="age" type="number" error={errors.age} />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Blood Group</label>
                    <select name="group" defaultValue="" className={`w-full rounded-lg border ${errors.group ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring`}>
                      <option value="" disabled>Select</option>
                      {GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                    {errors.group && <p className="mt-1 text-xs text-primary">{errors.group}</p>}
                  </div>
                  <Field label="City" name="city" error={errors.city} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Message (optional)</label>
                  <textarea name="message" rows={3} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <label className="flex items-start gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" required className="mt-1 accent-[color:var(--color-primary)]" />
                  I confirm I'm healthy, weigh 50 kg+, and haven't donated in the past 3 months.
                </label>
                <button type="submit" className="btn-primary mt-2">
                  <Droplets className="h-4 w-4" /> Register as Donor
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <InfoCard title="Eligibility">
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>• Age between 18 and 60 years</li>
                <li>• Weight at least 50 kg</li>
                <li>• Hemoglobin above 12.5 g/dL</li>
                <li>• No donation in past 3 months</li>
              </ul>
            </InfoCard>
            <InfoCard title="Before Your Donation">
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>• Get 8 hours of sleep</li>
                <li>• Drink plenty of water</li>
                <li>• Eat iron-rich meals</li>
                <li>• Avoid alcohol for 24 hours</li>
              </ul>
            </InfoCard>
            <div className="rounded-2xl gradient-hero p-6 text-primary-foreground shadow-elegant">
              <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Zakat / Sadaqah</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Prefer to give financially?</h3>
              <p className="mt-2 text-sm text-primary-foreground/90">Your charity funds camps, testing kits, and patient treatment costs.</p>
              <a href="#" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-background px-4 py-2 text-sm font-semibold text-primary hover:scale-105">Donate Now →</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", placeholder, error }: { label: string; name: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input name={name} type={type} placeholder={placeholder} className={`w-full rounded-lg border ${error ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring`} />
      {error && <p className="mt-1 text-xs text-primary">{error}</p>}
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-surface p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </div>
  );
}
