"use client";

import { motion } from "framer-motion";
import { BatteryCharging, Cloud, LineChart, Smartphone } from "lucide-react";

const stages = [
  { icon: BatteryCharging, title: "Battery Intelligence", text: "AI-BMS, SOC/SOH, digital twins" },
  { icon: LineChart, title: "Data & Analytics", text: "Dashboards, alerts, fleet insight" },
  { icon: Smartphone, title: "Mobile Applications", text: "Android, iOS, React Native" },
  { icon: Cloud, title: "IoT & Cloud (AWS)", text: "Pipelines, edge to cloud, DevOps" },
];

/** "From Cell to Cloud" capability stack — content from the CELLAI catalog. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute -inset-8 rounded-full bg-linear-to-tr from-brand/30 via-brand-soft/20 to-mint/25 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_30px_80px_rgba(46,73,196,0.25)] backdrop-blur-xl"
      >
        <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-brand">
          From Cell to Cloud
        </p>
        <ol className="relative mt-5 space-y-3">
          <span className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-linear-to-b from-brand via-brand-soft to-mint" />
          {stages.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.5 }}
              className="relative flex items-center gap-4 rounded-2xl border border-brand/10 bg-white p-3 pr-4 shadow-sm"
            >
              <span className="relative z-10 flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-deep text-white shadow-[0_6px_16px_rgba(77,109,232,0.4)]">
                <s.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-[15px] font-bold leading-tight text-ink">
                  {s.title}
                </span>
                <span className="block text-xs text-ink-soft">{s.text}</span>
              </span>
              <span className="ml-auto font-display text-lg font-bold text-brand/30">{i + 1}</span>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}
