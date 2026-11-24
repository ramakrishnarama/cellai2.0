import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
  tone?: "light" | "dark";
  badge?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  tone = "light",
  badge,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={`mb-9 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <div
        className={`mb-5 flex flex-wrap items-center gap-3 ${
          center ? "justify-center" : ""
        }`}
      >
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${
            dark
              ? "border-white/15 bg-white/5 text-brand-soft"
              : "border-brand/20 bg-brand/5 text-brand"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          {eyebrow}
        </span>
        {badge && (
          <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-night">
            {badge}
          </span>
        )}
      </div>
      <h2
        className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-ink-soft"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

