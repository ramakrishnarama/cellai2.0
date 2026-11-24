import {
  ArrowUpRight,
  Boxes,
  Cloud,
  Cpu,
  Database,
  Gauge,
  Route,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const pillars = [
  {
    icon: Cpu,
    title: "Model-Based AI BMS",
    short: "Adaptive, predictive battery management logic",
    text: "Scalable BMS solutions for 2W, 3W, and LCVs. Integrate SOC/SOH estimation directly into your platform.",
    href: "#ai-bms",
  },
  {
    icon: Database,
    title: "Battery Analytics API",
    short: "Structured battery data for your own apps",
    text: "Integrate your data seamlessly with our dashboard. Gain actionable insights, alerts, and reports.",
    href: "#analytics",
  },
  {
    icon: Gauge,
    title: "SOC / SOH Algorithms",
    short: "Kalman-filter based state estimation",
    text: "High-accuracy estimation under dynamic load profiles, tuned for LFP, NMC and other lithium-ion cells.",
    href: "#technology",
  },
  {
    icon: Boxes,
    title: "Digital Twin Consulting",
    short: "Cell modelling to fleet-scale twins",
    text: "Customize RUL prediction models and simulate real-world behavior for your specific battery chemistry.",
    href: "#digital-twin",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    short: "Native Android, iOS & React Native",
    text: "Apps that put BMS and digital-twin insight in front of drivers, technicians and fleet operators.",
    href: "#mobile",
  },
  {
    icon: Cloud,
    title: "IoT Pipelines on AWS",
    short: "Device-to-cloud data pipelines",
    text: "Telemetry engineered end-to-end and deployed natively on AWS — from sensor to dashboard.",
    href: "#iot",
    isNew: true,
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden bg-surface py-14 lg:py-20">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="wrap relative">
        <SectionHeading
          eyebrow="Our Solutions"
          title={
            <>
              Six capability pillars, <span className="text-gradient">one connected stack</span>
            </>
          }
          description="Empowering battery innovation with scalable, model-based solutions and advanced analytics — engineered to work together or stand alone."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.1}>
              <SpotlightCard className="h-full">
                <Link href={p.href} className="flex h-full flex-col p-7">
                  <div className="mb-6 flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-brand-deep text-white shadow-[0_8px_20px_rgba(77,109,232,0.4)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <p.icon className="h-7 w-7" strokeWidth={1.7} />
                    </span>
                    <span className="font-display text-sm font-bold text-brand/30">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                    {p.isNew && (
                      <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-night">
                        New
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-brand">{p.short}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">
                    {p.text}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Battery solutions diagram + Lab to Road */}
        <Reveal className="mt-8">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-brand/10 bg-white p-6 shadow-[0_10px_40px_rgba(77,109,232,0.1)] sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-mint/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Route className="h-3.5 w-3.5" /> Lab to Road
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                End-to-end validation support from cell characterization to on-road deployment
              </h3>
              
              <Link
                href="/contactus"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand"
              >
                Talk to our engineers <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative mx-auto aspect-[3/2] w-full max-w-[560px]">
              <Image
                src="/images/cellAi/solutionsCellAi3d.png"
                alt="Cell AI battery solutions: Model-based BMS, Battery Analytics API, Digital Twin Consulting, SOC/SOH Algorithms"
                fill
                sizes="(min-width: 992px) 560px, 90vw"
                className="object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


