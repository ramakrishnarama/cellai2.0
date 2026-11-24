"use client";

import {
  Activity,
  BatteryWarning,
  Bell,
  FileCheck2,
  Hourglass,
  LineChart,
  Zap,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Tabs from "../ui/Tabs";

const stages = [
  { title: "Battery Cell Selection", text: "Choose the right cell chemistry for the application." },
  {
    title: "Cell Testing & Modelling",
    text: "Characterization, drive-cycle and aging tests; ECM / EIS / EM models.",
  },
  { title: "Algorithm Development", text: "Battery state & BMS algorithms in MATLAB/Simulink." },
  {
    title: "Digital Twin Platform Development",
    text: "Battery cell & vehicle analytics dashboards.",
  },
  {
    title: "Client-Based Customization",
    text: "Tailored digital twin platform for your fleet or product.",
  },
];

const inputs = [
  "Equivalent Circuit Model (2RC)",
  "Electrochemical Model (P2D)",
  "Cell Characterization & Lab Data",
  "Manufacturer Specifications",
  "Calendar & Cyclic Aging Data",
];

const outputs = [
  { icon: LineChart, text: "Capacity Fade / SOH Estimation" },
  { icon: Hourglass, text: "Remaining Useful Life (RUL) Prediction" },
  { icon: Bell, text: "Safe Management — Alerts & Alarms" },
  { icon: Zap, text: "Power Fade Estimation" },
  { icon: BatteryWarning, text: "Degradation (Aging) Estimation" },
  { icon: FileCheck2, text: "Warranty Management" },
];

function Roadmap() {
  return (
    <div>
      <ol className="relative grid gap-5 lg:grid-cols-5">
        <div className="absolute left-[10%] right-[10%] top-[27px] hidden h-0.5 bg-linear-to-r from-brand to-mint lg:block" />
        {stages.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
            <span className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border-4 border-surface bg-linear-to-br from-brand to-brand-deep font-display text-lg font-bold text-white shadow-[0_8px_22px_rgba(77,109,232,0.45)]">
              {i + 1}
            </span>
            <div className="lg:mt-4">
              <h3 className="font-display text-base font-bold leading-snug text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-ink-soft">
        Each stage builds toward a platform tuned to your cell chemistry, tested against real drive
        cycles and aging data, and delivered as a customizable digital twin dashboard your team can
        operate day to day.
      </p>
    </div>
  );
}

function Architecture() {
  return (
    <div>
      <div className="grid items-center gap-5 lg:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-3xl border border-brand/10 bg-white p-5">
          <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-brand">
            Inputs
          </p>
          <ul className="space-y-2">
            {inputs.map((t) => (
              <li key={t} className="rounded-xl bg-surface px-4 py-2.5 text-sm font-medium text-ink">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/30" />
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/30 [animation-delay:1.2s]" />
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-linear-to-br from-brand via-brand-deep to-ink text-center text-white shadow-[0_20px_60px_rgba(46,73,196,0.5)]">
            <Activity className="mb-1.5 h-7 w-7 text-mint" />
            <span className="font-display text-lg font-bold leading-tight">
              Battery
              <br />
              Digital Twin
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-brand/10 bg-white p-5">
          <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">
            Outputs
          </p>
          <ul className="space-y-2">
            {outputs.map((o) => (
              <li
                key={o.text}
                className="flex items-center gap-3 rounded-xl bg-mint/10 px-4 py-2.5 text-sm font-medium text-ink"
              >
                <o.icon className="h-4 w-4 shrink-0 text-emerald-600" />
                {o.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-ink-soft">
        Lab data and field sensor data converge into one predictive model per battery. Sensor data
        streams back continuously, so predictions, alerts and protections stay current as the fleet
        ages.
      </p>
    </div>
  );
}

export default function DigitalTwin() {
  return (
    <section id="digital-twin" className="relative bg-white py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading
          eyebrow="Digital Twin"
          title={
            <>
              Battery Digital Twin <span className="text-gradient">Platform</span>
            </>
          }
          description="A five-stage roadmap from cell selection to a client-customized digital twin."
        />
        <Reveal>
          <Tabs
            items={[
              { label: "5-Stage Roadmap", content: <Roadmap /> },
              { label: "Digital Twin Architecture", content: <Architecture /> },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

