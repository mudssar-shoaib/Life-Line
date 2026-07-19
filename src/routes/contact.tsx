import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MM Lifeline Foundation" },
      { name: "description", content: "Reach us for donations, requests, camps, or partnerships. 24/7 helpline: 1122." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    if (!String(fd.get("name") ?? "").trim()) errs.name = "Name is required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(fd.get("email") ?? ""))) errs.email = "Enter a valid email";
    if (!String(fd.get("message") ?? "").trim()) errs.message = "Message can't be empty";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow="Get In Touch" title="We're here around the clock." subtitle="Emergency helpline, general inquiries, media, and partnerships — we hear you." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Phone, t: "24/7 Helpline", d: "1122", sub: "Free from any network" },
            { icon: Mail, t: "Email Us", d: "help@mmlifeline.org", sub: "We reply within 4 hours" },
            { icon: MapPin, t: "Head Office", d: "Lahore, Pakistan", sub: "24-A Gulberg III" },
          ].map((c) => (
            <div key={c.t} className="card-surface p-6 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-hero text-primary-foreground shadow-glow">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{c.t}</h3>
              <p className="mt-1 gradient-text font-display text-2xl font-bold">{c.d}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="card-surface p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary animate-pulse-drop" />
                <h2 className="mt-4 text-2xl font-bold">Message sent</h2>
                <p className="mt-2 text-muted-foreground">We'll get back to you within 4 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">Send another</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5" noValidate>
                <h2 className="text-2xl font-bold">Send us a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <CF label="Name" name="name" e={errors.name} />
                  <CF label="Email" name="email" type="email" e={errors.email} />
                </div>
                <CF label="Subject" name="subject" />
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Message</label>
                  <textarea name="message" rows={6} className={`w-full rounded-lg border ${errors.message ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`} />
                  {errors.message && <p className="mt-1 text-xs text-primary">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary mt-2">Send Message</button>
              </form>
            )}
          </div>

          <aside className="card-surface p-6">
            <h3 className="text-lg font-semibold">Office Hours</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between border-b border-border pb-3">
                <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Mon – Fri</span>
                <span className="font-semibold">9:00 – 20:00</span>
              </li>
              <li className="flex items-center justify-between border-b border-border pb-3">
                <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Saturday</span>
                <span className="font-semibold">10:00 – 18:00</span>
              </li>
              <li className="flex items-center justify-between border-b border-border pb-3">
                <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Sunday</span>
                <span className="font-semibold">Emergency only</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-primary"><Phone className="h-4 w-4" /> Helpline</span>
                <span className="font-semibold text-primary">24/7</span>
              </li>
            </ul>
            <div className="mt-6 overflow-hidden rounded-xl border border-border">
              <iframe
                title="Office location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=74.34%2C31.51%2C74.36%2C31.53&layer=mapnik"
                className="h-52 w-full"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function CF({ label, name, type = "text", e }: { label: string; name: string; type?: string; e?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input name={name} type={type} className={`w-full rounded-lg border ${e ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`} />
      {e && <p className="mt-1 text-xs text-primary">{e}</p>}
    </div>
  );
}
