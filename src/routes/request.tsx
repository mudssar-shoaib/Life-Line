import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Phone } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/request")({
  head: () => ({
    meta: [
      { title: "Request Blood — MM Lifeline Foundation" },
      { name: "description", content: "Need blood urgently? Submit a request and our network will match a donor within 60 minutes." },
    ],
  }),
  component: Request,
});

const GROUPS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];

function Request() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    if (!String(fd.get("patient") ?? "").trim()) errs.patient = "Patient name is required";
    if (!/^[0-9+\-\s]{10,15}$/.test(String(fd.get("phone") ?? ""))) errs.phone = "Enter a valid phone";
    if (!fd.get("group")) errs.group = "Select blood group";
    if (!fd.get("hospital")) errs.hospital = "Hospital name is required";
    const units = Number(fd.get("units"));
    if (!units || units < 1 || units > 20) errs.units = "Enter 1–20 units";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow="Blood Request" title="Help is on the way." subtitle="Submit the details below. Our coordinators call the nearest matching donors immediately.">
        <a href="tel:1122" className="inline-flex items-center gap-2 rounded-full bg-background/80 px-5 py-2.5 text-sm font-semibold text-primary backdrop-blur">
          <Phone className="h-4 w-4" /> 24/7 Emergency: 1122
        </a>
      </PageHero>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5">
          <AlertTriangle className="h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm">
            <span className="font-semibold">Life-threatening emergency?</span> Call <a href="tel:1122" className="text-primary underline">1122</a> immediately. Use this form for scheduled or non-critical requests.
          </p>
        </div>
        <div className="card-surface p-6 sm:p-10">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-16 w-16 text-primary animate-pulse-drop" />
              <h2 className="mt-4 text-2xl font-bold">Request received</h2>
              <p className="mt-2 text-muted-foreground">Our team is contacting matched donors now. You'll hear from us within 60 minutes.</p>
              <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">Submit another request</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5" noValidate>
              <h2 className="text-2xl font-bold">Blood Request Form</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <F label="Patient Name" name="patient" e={errors.patient} />
                <F label="Contact Phone" name="phone" type="tel" e={errors.phone} placeholder="+92 300 1234567" />
              </div>
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Blood Group</label>
                  <select name="group" defaultValue="" className={`w-full rounded-lg border ${errors.group ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`}>
                    <option value="" disabled>Select</option>
                    {GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  {errors.group && <p className="mt-1 text-xs text-primary">{errors.group}</p>}
                </div>
                <F label="Units Needed" name="units" type="number" e={errors.units} />
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Urgency</label>
                  <select name="urgency" defaultValue="normal" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm">
                    <option value="critical">Critical (within hours)</option>
                    <option value="urgent">Urgent (within 24h)</option>
                    <option value="normal">Scheduled</option>
                  </select>
                </div>
              </div>
              <F label="Hospital Name & City" name="hospital" e={errors.hospital} />
              <div>
                <label className="mb-1.5 block text-sm font-medium">Additional Notes</label>
                <textarea name="notes" rows={4} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" placeholder="Diagnosis, ward, or any additional info…" />
              </div>
              <button type="submit" className="btn-primary mt-2">Submit Request</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function F({ label, name, type = "text", placeholder, e }: { label: string; name: string; type?: string; placeholder?: string; e?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input name={name} type={type} placeholder={placeholder} className={`w-full rounded-lg border ${e ? "border-primary" : "border-input"} bg-background px-3 py-2.5 text-sm`} />
      {e && <p className="mt-1 text-xs text-primary">{e}</p>}
    </div>
  );
}
