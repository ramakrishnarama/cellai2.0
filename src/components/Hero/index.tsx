"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import HeroVisual from "./HeroVisual";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-linear-to-b from-[#EEF2FF] via-white to-white pb-12 pt-28 lg:pb-16 lg:pt-36"
    >
      {/* background layers */}
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -left-40 top-0 -z-10 h-[520px] w-[520px] animate-aurora rounded-full bg-brand/25 blur-[120px]" />
      <div className="absolute -right-32 top-24 -z-10 h-[460px] w-[460px] animate-aurora rounded-full bg-mint/20 blur-[120px] [animation-delay:-6s]" />

      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-brand/20 bg-white/80 py-1.5 pl-2 pr-4 text-[13px] font-semibold text-brand shadow-sm backdrop-blur"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                <Layers className="h-3.5 w-3.5" />
              </span>
              Battery Intelligence · Digital Twins · Connected Software
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-7 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-6xl"
            >
              Powering the Future of <span className="text-gradient">Battery Intelligence</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft"
            >
              We are a deep-tech startup revolutionizing battery intelligence with advanced
              modeling, estimation, and digital twin technologies. From real-time SOC/SOH
              estimation to lifetime prediction, we bring precision and reliability to battery
              management systems (BMS) across electric vehicles, energy storage, and beyond.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#solutions"
                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-brand to-brand-deep px-8 py-4 text-base font-semibold text-white shadow-[0_12px_35px_rgba(77,109,232,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_45px_rgba(77,109,232,0.55)]"
              >
                Explore Solutions
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#partners"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-8 py-4 text-base font-semibold text-ink backdrop-blur transition hover:border-brand hover:text-brand"
              >
                Partner With Us
              </Link>
            </motion.div>
          </motion.div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;

