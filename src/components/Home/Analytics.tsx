"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  BatteryLow,
  Battery,
  CalendarX,
  Flame,
  Link2,
  PlugZap,
  ShieldQuestion,
  Snowflake,
  Upload,
  WifiOff,
} from "lucide-react";
import CountUp from "../ui/CountUp";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const kpis = [
  { label: "Total Batteries", value: 1200, icon: Battery, tone: "text-brand-soft" },
  { label: "Low SOC", value: 43, icon: BatteryLow, tone: "text-amber-300" },
  { label: "Discharge Disabled", value: 7, icon: PlugZap, tone: "text-rose-300" },
  { label: "Not Contacting", value: 21, icon: WifiOff, tone: "text-slate-300" },
  { label: "Potential Tamper", value: 4, icon: ShieldQuestion, tone: "text-rose-300" },
  { label: "Not Charged in 7 Days", value: 18, icon: CalendarX, tone: "text-amber-300" },
  { label: "High Temperature", value: 6, icon: Flame, tone: "text-orange-300" },
  { label: "Low Temperature", value: 9, icon: Snowflake, tone: "text-sky-300" },
];

const sources = [
  { icon: Link2, label: "Through API Endpoints" },
  { icon: Link2, label: "Azure IoT Hub" },
  { icon: Link2, label: "AWS IoT Core" },
  { icon: Upload, label: "Manual Upload" },
];

export default function Analytics() {
  return (
    <section
      id="analytics"
      className="relative overflow-hidden bg-night py-14 text-white lg:py-20"
    >
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="absolute -left-20 top-10 h-[420px] w-[420px] animate-aurora rounded-full bg-brand/30 blur-[130px]" />
      <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] animate-aurora rounded-full bg-mint/15 blur-[130px] [animation-delay:-8s]" />

      <div className="wrap relative">
        <SectionHeading
          tone="dark"
          eyebrow="Analytics"
          title={
            <>
              Battery Analytics <span className="text-gradient">Dashboard</span>
            </>
          }
          description="Integrate your fleet data and receive live insights, alerts and alarms."
        />

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* snapshot */}
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold">Fleet Health Snapshot</h3>
                  
                </div>
                <span className="flex items-center gap-2 rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-mint">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-mint" /> Live insights
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {kpis.map((k, i) => (
                  <motion.div
                    key={k.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    className={`rounded-2xl border border-white/10 bg-night-2/70 p-4 ${
                      i === 0 ? "col-span-2 sm:col-span-2" : ""
                    }`}
                  >
                    <k.icon className={`h-5 w-5 ${k.tone}`} />
                    <p className="mt-3 font-display text-3xl font-bold tabular-nums sm:text-4xl">
                      <CountUp to={k.value} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-400">{k.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* side */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <h3 className="font-display text-lg font-bold">Data Acquisition Options</h3>
                <ul className="mt-5 space-y-3">
                  {sources.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-night-2/70 px-4 py-3 text-sm font-medium"
                    >
                      <s.icon className="h-4 w-4 text-brand-soft" />
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-white/10 bg-linear-to-br from-brand/25 to-mint/10 p-6">
                <AlertTriangle className="h-6 w-6 text-amber-300" />
                <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
                  Per-battery telemetry — SOC, pack voltage/temperature/current, discharge cycles,
                  cell imbalance — with a live map view and recent-alerts feed on the full
                  dashboard.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}


