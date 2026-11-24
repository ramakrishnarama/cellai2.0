import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const explore = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#technology", label: "Technology" },
  { href: "/#digital-twin", label: "Digital Twin" },
  { href: "/#analytics", label: "Analytics" },
  { href: "/#iot", label: "Cloud & IoT" },
  { href: "/#case-studies", label: "Case Studies" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/#why-cellai", label: "Why CELLAI" },
  { href: "/#partners", label: "Partner With Us" },
  { href: "/contactus", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-slate-300">
      <div className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]" />

      <div className="wrap relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5">
              <Image
                src="/images/logo/cellAiNew.png"
                alt="Cell AI"
                width={140}
                height={40}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate-400">
              Battery intelligence, digital twins and connected software — from
              cell to cloud, for EVs, energy storage and IoT.
            </p>
            <a
              href="mailto:tech@cellai.in"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-brand-soft hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-mint" /> tech@cellai.in
            </a>
          </div>

          <FooterList title="Explore" items={explore} />
          <FooterList title="Company" items={company} />

          <div>
            <h4 className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Get in touch
            </h4>
            <ul className="space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-soft" />
                <span>
                  101 Tech Park Road
                  <br />
                  Bengaluru, India
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-soft" />
                <span>
                  <a href="tel:+919980755835" className="hover:text-white">
                    +91 99807 55835
                  </a>
                  <br />
                  <a href="tel:+919731095791" className="hover:text-white">
                    +91 97310 95791
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-soft" />
                <span>
                  Mon – Sat: 08:00 – 18:00
                  <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">CELLAI Pvt Ltd.</span> All
            rights reserved.
          </p>
          <a href="https://www.cellai.in/" className="hover:text-white">
            www.cellai.in
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
        {title}
      </h4>
      <ul className="space-y-3 text-[15px]">
        {items.map((i) => (
          <li key={i.href + i.label}>
            <Link
              href={i.href}
              className="transition-colors hover:text-white"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
