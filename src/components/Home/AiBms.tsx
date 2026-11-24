"use client";

import {
  ArrowRight,
  BrainCircuit,
  Check,
  Cloud,
  Cpu,
  Database,
  FlaskConical,
  Boxes,
  Minus,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Tabs from "../ui/Tabs";

const rows = [
  {
    feature: "Control Logic",
    traditional: "Deterministic — fixed rules, look-up tables, equivalent circuit models.",
    ai: "Adaptive & predictive — ML/neural networks trained on the battery's real, non-linear behaviour.",
  },
  {
    feature: "Key Functions",
    traditional: "Monitoring & protection — voltage, current, temperature; over-limit shutdowns.",
    ai: "All traditional functions plus predictive analytics and continuous real-time optimization.",
  },
  {
    feature: "State Estimation",
    traditional: "Coulomb counting and pre-set degradation curves; accuracy drifts over time.",
    ai: "High-accuracy SOC, SOH and SOP that adapt to aging, temperature and usage.",
  },
  {
    feature: "Optimization",
    traditional: "Static charge/discharge profiles with simple voltage thresholds.",
    ai: "Dynamic curves shaped by predicted degradation, conditions and user behaviour.",
  },
  {
    feature: "Maintenance",
    traditional: "Reactive — issues flagged once a hard limit is crossed.",
    ai: "Predictive — degradation trends flagged before they become critical.",
  },
];

const steps = [
  {
    icon: Database,
    label: "Data Preparation",
    points: ["Voltage, current and temperature datasets for training and testing."],
  },
  {
    icon: BrainCircuit,
    label: "AI Modeling",
    points: [
      "Configure the AI model architecture (sequence input, fully connected and activation layers) in Deep Network Designer.",
      "Tune solver, learning rate and batch size.",
    ],
  },
  {
    icon: FlaskConical,
    label: "Simulation & Test",
    points: [
      "Simulate test cases across MIL, SIL, PIL and HIL before any code reaches hardware.",
      "Robust, field-validated logic.",
    ],
  },
  {
    icon: Rocket,
    label: "Deployment",
    points: [
      "Generate MISRA-C compliant code, ready for embedded deployment.",
      "Reuse functionality and focus engineering effort on the application itself.",
      "One platform, customizable by cell chemistry, hardware and product variant.",
    ],
  },
];

const bmsCore = [
  { icon: SlidersHorizontal, text: "Current Limits & Contactor Mgmt" },
  { icon: Cpu, text: "SOC / SOH / Cell Balancing Algorithms" },
  { icon: ShieldAlert, text: "Fault & Battery Protection" },
];

function Compare() {
  return (
    <div className="space-y-3">
      <div className="hidden grid-cols-[0.6fr_1fr_1.1fr] gap-3 px-2 lg:grid">
        <span />
        <span className="px-5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Traditional BMS
        </span>
        <span className="px-5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand">
          AI BMS
        </span>
      </div>
      {rows.map((r) => (
        <div
          key={r.feature}
          className="grid gap-px overflow-hidden rounded-2xl border border-brand/10 bg-brand/10 lg:grid-cols-[0.6fr_1fr_1.1fr] lg:gap-3 lg:border-0 lg:bg-transparent"
        >
          <div className="flex items-center bg-white px-5 py-4 font-display text-base font-bold text-ink lg:rounded-2xl lg:border lg:border-brand/10">
            {r.feature}
          </div>
          <div className="flex gap-3 bg-white px-5 py-4 text-sm leading-relaxed text-ink-soft lg:rounded-2xl lg:border lg:border-brand/10">
            <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            {r.traditional}
          </div>
          <div className="flex gap-3 bg-linear-to-br from-brand/[0.07] to-mint/[0.09] px-5 py-4 text-sm leading-relaxed text-ink lg:rounded-2xl lg:border lg:border-brand/25 lg:bg-white">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-night">
              <Check className="h-3 w-3" strokeWidth={3.5} />
            </span>
            {r.ai}
          </div>
        </div>
      ))}
    </div>
  );
}

function Pipeline() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <div
          key={s.label}
          className="rounded-2xl border border-brand/10 bg-white p-5 shadow-[0_6px_24px_rgba(77,109,232,0.07)]"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-deep text-white">
              <s.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                Step {i + 1}
              </p>
              <h4 className="font-display text-base font-bold leading-tight text-ink">
                {s.label}
              </h4>
            </div>
          </div>
          <ul className="space-y-2.5">
            {s.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Architecture() {
  return (
    <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
      <Node icon={<Boxes className="h-6 w-6" />} title="Battery Pack Parameters" className="lg:w-[18%]" />
      <Arrow />
      <div className="relative flex-1 rounded-3xl border-2 border-dashed border-brand/30 bg-brand/[0.04] p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {bmsCore.map((c) => (
            <div
              key={c.text}
              className="flex flex-col items-center gap-2 rounded-2xl border border-brand/10 bg-white p-4 text-center"
            >
              <c.icon className="h-6 w-6 text-brand" />
              <span className="text-sm font-semibold leading-snug text-ink">{c.text}</span>
            </div>
          ))}
        </div>
      </div>
      <Arrow />
      <div className="flex gap-2 lg:w-[24%] lg:flex-col">
        <Node icon={<Cpu className="h-5 w-5" />} title="BMS Outputs" small />
        <Node icon={<Cloud className="h-5 w-5" />} title="Cloud" small />
        <Node icon={<Boxes className="h-5 w-5" />} title="Digital Twin" small highlight />
      </div>
    </div>
  );
}

function Node({
  icon,
  title,
  className = "",
  small = false,
  highlight = false,
}: {
  icon: React.ReactNode;
  title: string;
  className?: string;
  small?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-1 items-center gap-3 rounded-2xl border p-3.5 ${
        highlight
          ? "border-transparent bg-linear-to-r from-brand to-mint text-white"
          : "border-brand/10 bg-white text-ink"
      } ${small ? "" : "flex-col py-5 text-center"} ${className}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          highlight ? "bg-white/20" : "bg-brand/10 text-brand"
        }`}
      >
        {icon}
      </span>
      <span className="font-display text-sm font-bold leading-snug">{title}</span>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-brand">
      <ArrowRight className="h-6 w-6 rotate-90 animate-pulse lg:rotate-0" />
    </div>
  );
}

export default function AiBms() {
  return (
    <section id="ai-bms" className="relative bg-surface py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading
          eyebrow="AI BMS"
          title={
            <>
              Traditional BMS vs. <span className="text-gradient">AI BMS</span>
            </>
          }
          description="Why model-based, ML-driven control outperforms fixed-rule battery management."
        />
        <Reveal>
          <Tabs
            items={[
              { label: "Comparison", content: <Compare /> },
              { label: "AI-Driven Simulation & Model-Based Software", content: <Pipeline /> },
              { label: "BMS Algorithm Architecture", content: <Architecture /> },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

