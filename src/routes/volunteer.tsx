import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Heart, Sparkles, Users } from "lucide-react";
import { PageHero } from "../components/PageHero";
import volunteerImg from "../assets/volunteer.jpg";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer — MM Lifeline Foundation" },
      { name: "description", content: "Join our volunteer network. Help run blood camps, coordinate emergencies, and save lives." },
    ],
  }),
  component: Volunteer,
});

function Volunteer() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    if (!String(fd.get("name") ?? "").trim()) errs.name = "Name is required";
    if (!/^[0-9+\-\s]{10,15}$/.test(String(fd.get("phone") ?? ""))) errs.phone = "Enter a valid phone";
    if (!fd.get("city")) errs.city = "City is required";
    if (!fd.get("role")) errs.role = "Choose a role";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow="Volunteer With Us" title="Turn your time into a lifeline." subtitle="From camp coordination to phone banking, every hour you give directly saves lives." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <img src={volunteerImg} alt="Volunteer at work" loading="lazy" width={1200} height={900} className="rounded-3xl shadow-elegant" />
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Why volunteer with MM Lifeline?</h2>
            <div className="mt-6 space-y-4">
              {[
                { icon: Sparkles, t: "Training provided", d: "Free workshops on first aid, blood handling, and donor screening." },
                { icon: Users, t: "A real community", d: "2,000+ volunteers across 30 cities — meet lifelong friends." },
                { icon: Heart, t: "Direct impact", d: "See the lives you save. Attend camps, meet recipients, hear stories." },
              ].map((v) => (
                <div key={v.t} className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-hero text-primary-foreground">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{v.t}</h3>
                    <p className="text-sm text-muted-foreground">{v.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <div className="card-surface p-6 sm:p-10">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-16 w-16 text-primary animate-pulse-drop" />
              <h2 className="mt-4 text-2xl font-bold">Welcome to the team!</h2>
              <p className="mt-2 text-muted-foreground">A coordinator will reach out within 48 hours to schedule your orientation.</p>
              <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">Sign up another volunteer</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5" noValidate>
              <h2 className="text-2xl font-bold">Volunteer Sign Up</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <VField label="Full Name" name="name" e={errors.name} />
                <VField label="Phone" name="phone" type="tel" e={errors.phone} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <VField label="City" name="city" e={errors.city} />
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Preferred Role</label>
                  <select name="role" defaultValue="" className={`w-full rounded-lg border ${errors.role ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`}>
                    <option value="" disabled>Select role</option>
                    <option>Camp Coordinator</option>
                    <option>Donor Outreach</option>
                    <option>Phone Bank</option>
                    <option>Social Media</option>
                    <option>Logistics & Transport</option>
                  </select>
                  {errors.role && <p className="mt-1 text-xs text-primary">{errors.role}</p>}
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Availability (hours per week)</label>
                <input name="hours" type="number" defaultValue={4} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Why do you want to join?</label>
                <textarea name="why" rows={4} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
              </div>
              <button type="submit" className="btn-primary mt-2"><Users className="h-4 w-4" /> Join as Volunteer</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function VField({ label, name, type = "text", e }: { label: string; name: string; type?: string; e?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input name={name} type={type} className={`w-full rounded-lg border ${e ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`} />
      {e && <p className="mt-1 text-xs text-primary">{e}</p>}
    </div>
  );
}
