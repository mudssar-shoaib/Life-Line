import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { BloodDrop } from "./BloodDrop";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface text-surface-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <BloodDrop className="h-9 w-9" />
            <div>
              <div className="font-display text-lg font-bold">MM Lifeline</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Foundation</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Every Drop Saves a Life. Connecting donors, patients, and communities across the nation.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/donate" className="hover:text-primary">Donate Blood</Link></li>
            <li><Link to="/request" className="hover:text-primary">Request Blood</Link></li>
            <li><Link to="/bloodbank" className="hover:text-primary">Blood Bank</Link></li>
            <li><Link to="/volunteer" className="hover:text-primary">Volunteer</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 24-A Gulberg III, Lahore, Pakistan</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> +92 300 111 2233</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> help@mmlifeline.org</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Follow Us</h4>
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:text-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            24/7 Emergency Helpline<br />
            <span className="text-lg font-bold text-primary">1122</span>
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} MM Lifeline Foundation. All rights reserved.</p>
          <p>Every Drop Saves a Life.</p>
        </div>
      </div>
    </footer>
  );
}
