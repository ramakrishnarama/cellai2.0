"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Cpu,
  Database,
  Radio,
  Server,
  Workflow,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const pipeline = [
  { icon: Cpu, title: "Edge Devices & Sensors", text: "Battery packs, vehicles, smart-home hardware" },
  { icon: Radio, title: "AWS IoT Core", text: "Secure MQTT / HTTPS device gateway & registry" },
  { icon: Server, title: "IoT Greengrass", text: "Edge compute — local inference & offline buffering" },
  { icon: Workflow, title: "Kinesis + Lambda", text: "Real-time stream processing & transformation" },
  { icon: Database, title: "Timestream / DynamoDB", text: "Time-series & document storage at scale" },
  { icon: BarChart3, title: "QuickSight / Grafana + SNS", text: "Dashboards, alerts and downstream apps" },
];

const columns = [
  {
    title: "Provisioning & Ingestion",
    items: [
      "Device provisioning & fleet management with AWS IoT Device Management",
      "X.509 certificate-based authentication per device",
      "Secure MQTT / HTTPS ingestion via AWS IoT Core",
      "Edge inference & offline resilience with AWS IoT Greengrass",
    ],
  },
  {
    title: "Processing & Storage",
    items: [
      "Real-time stream processing with Kinesis Data Streams & Lambda",
      "Time-series storage in Amazon Timestream; document/state in DynamoDB",
      "Serverless microservices via API Gateway + Lambda",
      "Data lake & batch analytics with S3 and Athena",
    ],
  },
  {
    title: "Deployment & Ops",
    items: [
      "CI/CD pipelines with AWS CodePipeline & CodeBuild",
      "Infrastructure as Code via CloudFormation / Terraform",
      "Monitoring & alerting with CloudWatch, SNS and SES",
      "IAM-scoped access control and least-privilege security by design",
    ],
  },
];

export default function IotAws() {
  return (
    <section
      id="iot"
      className="relative overflow-hidden bg-night-2 py-14 text-white lg:py-20"
    >
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      <div className="absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand/25 blur-[140px]" />

      <div className="wrap relative">
        <SectionHeading
          tone="dark"
          eyebrow="IoT & AWS"
          badge="New Service"
          title={
            <>
              IoT pipelines, <span className="text-gradient">engineered end-to-end</span>
            </>
          }
          description="Device telemetry, deployed natively on AWS — from sensor to dashboard. Production-grade infrastructure, deployed and operated with the same rigor as our BMS code."
        />

        {/* pipeline */}
        <div className="relative">
          <div className="absolute left-[8.3%] right-[8.3%] top-[34px] hidden h-0.5 text-brand-soft/60 xl:block">
            <div className="dash-flow h-full w-full" />
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-6">
            {pipeline.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.1} className="h-full">
                <div className="relative h-full rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-center backdrop-blur-xl transition hover:-translate-y-1 hover:border-brand-soft/50 hover:bg-white/[0.08]">
                  <span className="relative mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-linear-to-br from-brand to-brand-deep shadow-[0_10px_30px_rgba(77,109,232,0.5)]">
                    <p.icon className="h-7 w-7" strokeWidth={1.7} />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-mint font-display text-[11px] font-bold text-night">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.text}</p>
                  {/* travelling data dot */}
                  <motion.span
                    aria-hidden
                    className="absolute -right-3 top-[34px] hidden h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_#14c8a0] xl:block"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3 }}
                  />
                </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* detail columns */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                <h3 className="font-display text-xl font-bold text-white">{c.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

