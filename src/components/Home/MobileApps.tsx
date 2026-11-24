import {
  Bluetooth,
  Link2,
  Mic,
  Smartphone,
  TabletSmartphone,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const platforms = [
  {
    name: "Android",
    tag: "Kotlin & Java",
    text: "MVVM/MVP/Clean Architecture, Material Design, Firebase & RESTful APIs.",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    name: "iOS",
    tag: "Swift & SwiftUI",
    text: "MVVM with Combine, Core Data & CloudKit, App Store deployment.",
    gradient: "from-slate-600 to-ink",
  },
  {
    name: "React Native",
    tag: "JavaScript & TypeScript",
    text: "Redux/Context API, native modules, Hermes performance tuning.",
    gradient: "from-sky-400 to-brand",
  },
];

const emerging = [
  {
    icon: Bluetooth,
    title: "IoT App Integration",
    text: "Bluetooth, BLE, WiFi and MQTT connectivity for smart devices.",
  },
  {
    icon: TabletSmartphone,
    title: "Foldable Device Optimization",
    text: "Adaptive layouts tuned for dual-screen and foldable form factors.",
  },
  {
    icon: Link2,
    title: "Blockchain for Security",
    text: "Distributed-ledger techniques for enhanced data integrity.",
  },
  {
    icon: Mic,
    title: "Voice & Multimodal Interfaces",
    text: "Alexa, Google Home and Siri integration.",
  },
];

export default function MobileApps() {
  return (
    <section id="mobile" className="relative overflow-hidden bg-white py-14 lg:py-20">
      <div className="absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="wrap relative">
        <SectionHeading
          eyebrow="Mobile Applications"
          title={
            <>
              Intelligence delivered <span className="text-gradient">natively</span>
            </>
          }
          description="Battery insight only creates value once it reaches the people who act on it. Our mobile team builds native Android, iOS and cross-platform React Native apps that surface BMS and digital-twin data in the field."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <SpotlightCard className="h-full">
                <div className="p-7">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${p.gradient} text-white shadow-lg`}
                  >
                    <Smartphone className="h-7 w-7" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-ink">{p.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand">{p.tag}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Expertise in Emerging Tech Integration
          </h3>
          <p className="mt-2 text-ink-soft">
            Mobile apps that reach beyond the phone — into devices, chains and voice.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {emerging.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-brand/10 bg-surface p-6 transition hover:border-brand/30 hover:bg-white hover:shadow-[0_12px_35px_rgba(77,109,232,0.12)]">
                <e.icon className="h-7 w-7 text-brand" strokeWidth={1.7} />
                <h4 className="mt-4 font-display text-lg font-bold text-ink">{e.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

