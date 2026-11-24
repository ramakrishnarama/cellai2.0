import { Home, Truck } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const studies = [
  {
    icon: Truck,
    title: "Fleet Management Suite",
    accent: "from-brand to-brand-deep",
    items: [
      {
        k: "Driver Partner App",
        v: "Onboarding, attendance, pay-out, delivery tracking, SOS breakdown alerts, training modules, critical battery/temperature alerts.",
      },
      {
        k: "Supervisor App",
        v: "Attendance, vehicle inventory reconciliation, battery/vehicle alerts, SLA & penalty management.",
      },
      {
        k: "Technician App",
        v: "Preventive maintenance, breakdown ticketing, battery swap/charging, vehicle service tracking.",
      },
      {
        k: "Operations Web Portals & Dashboards",
        v: "Asset, client and order management with business, HR and battery dashboards.",
      },
    ],
  },
  {
    icon: Home,
    title: "Smart Home Automation",
    accent: "from-mint to-teal-600",
    items: [
      {
        k: "Smart Lighting",
        v: "Scene management, automation scheduling and energy optimization through the app.",
      },
      {
        k: "Home Automation Hub",
        v: "Centralized control of smart devices with Alexa, Google Home and Siri integration — AC, air purifier, smart plug, IR blaster.",
      },
      {
        k: "Solar User App",
        v: "Real-time solar generation monitoring with predictive analytics and performance insights.",
      },
    ],
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative bg-white py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading
          eyebrow="Case Studies"
          title={
            <>
              Selected work across <span className="text-gradient">fleets & smart homes</span>
            </>
          }
          description="Selected work across fleet operations and smart-home automation."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {studies.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <article className="h-full overflow-hidden rounded-3xl border border-brand/10 bg-white shadow-[0_8px_30px_rgba(77,109,232,0.08)] transition hover:shadow-[0_20px_55px_rgba(77,109,232,0.18)]">
                <header className={`flex items-center gap-4 bg-linear-to-r ${s.accent} px-8 py-6 text-white`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                </header>
                <dl className="divide-y divide-brand/10 px-8 py-2">
                  {s.items.map((it) => (
                    <div key={it.k} className="py-5">
                      <dt className="font-display text-[17px] font-bold text-ink">{it.k}</dt>
                      <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{it.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

