"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

/** Card with a cursor-following radial highlight. */
export default function SpotlightCard({
  children,
  className = "",
  tone = "light",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const dark = tone === "dark";

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 ${
        dark
          ? "border-white/10 bg-white/[0.04] hover:border-brand-soft/40"
          : "border-brand/10 bg-white shadow-[0_2px_20px_rgba(77,109,232,0.06)] hover:border-brand/30 hover:shadow-[0_18px_50px_rgba(77,109,232,0.16)]"
      } ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${
            dark ? "rgba(148,169,255,0.16)" : "rgba(77,109,232,0.10)"
          }, transparent 65%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
