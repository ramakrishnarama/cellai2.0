"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";

type TabItem = { label: string; content: ReactNode };

/** Pill-style tab switcher; keeps long content compact. */
export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();

  return (
    <div>
      <div
        role="tablist"
        className="mx-auto mb-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-brand/10 bg-white p-1.5 shadow-[0_6px_24px_rgba(77,109,232,0.1)]"
      >
        {items.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              active === i ? "text-white" : "text-ink-soft hover:text-brand"
            }`}
          >
            {active === i && (
              <motion.span
                layoutId={`tab-pill-${uid}`}
                className="absolute inset-0 rounded-full bg-linear-to-r from-brand to-brand-deep shadow-[0_8px_20px_rgba(77,109,232,0.4)]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {items[active].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
