"use client";

import { motion } from "framer-motion";
import { BatteryCharging, Cloud, LineChart, Smartphone } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const stages = [
  {
    icon: BatteryCharging,
    title: "Battery Intelligence",
    text: "AI-BMS, SOC/SOH, digital twins",
  },
  {
    icon: LineChart,
    title: "Data & Analytics",
    text: "Dashboards, alerts, fleet insight",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    text: "Android, iOS, React Native",
  },
  {
    icon: Cloud,
    title: "IoT & Cloud (AWS)",
    text: "Pipelines, edge to cloud, DevOps",
  },
];

export default function CellToCloud() {
  return (
    <section id="overview" className="relative bg-white py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading
          center
          eyebrow="Overview"
          title={
            <>
              From Cell to <span className="text-gradient">Cloud</span>
            </>
          }
          description="One connected capability set spanning battery intelligence, mobile software, and cloud infrastructure."
        />

        <Reveal>
          <p className="mx-auto -mt-6 mb-16 max-w-3xl text-center text-base leading-relaxed text-ink-soft">
            CELLAI was built around a simple idea: the value of a battery doesn&apos;t stop at the
            cell — it depends on the intelligence that estimates its state, the digital twin that
            predicts its future, and the software that puts that insight in front of drivers,
            technicians, and operations teams in real time.
          </p>
        </Reveal>

        <div className="relative">
          {/* connector line (desktop) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 lg:block">
            <div className="h-full w-full bg-brand/15" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
              className="absolute inset-0 origin-left bg-linear-to-r from-brand via-brand-soft to-mint"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <div className="group relative text-center">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-brand/15 bg-white shadow-[0_10px_30px_rgba(77,109,232,0.15)] transition duration-300 group-hover:-translate-y-1.5 group-hover:border-brand/40">
                    <span className="absolute inset-0 rounded-3xl bg-linear-to-br from-brand/10 to-mint/10" />
                    <s.icon className="relative h-8 w-8 text-brand" strokeWidth={1.7} />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink font-display text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-ink-soft">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

