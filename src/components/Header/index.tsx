"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import menuData from "./menuData";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Smooth-scroll to in-page sections when already on the home page.
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path?: string) => {
    setOpen(false);
    if (!path || pathname !== "/" || !(path === "/" || path.startsWith("/#"))) return;
    e.preventDefault();
    if (path === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.pushState(null, "", "/");
      return;
    }
    const id = path.slice(2);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", `/#${id}`);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-2xl px-4 transition-all duration-300 lg:rounded-full lg:px-6 ${
          scrolled || open
            ? "border border-brand/10 bg-white/80 py-2 shadow-[0_10px_40px_rgba(77,109,232,0.14)] backdrop-blur-xl"
            : "border border-transparent bg-transparent py-3"
        }`}
      >
        <Link href="/" aria-label="Cell AI home" className="shrink-0">
          <Image
            src="/images/logo/cellAiNew.png"
            alt="Cell AI"
            width={140}
            height={40}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {menuData.map((item) => {
            const active = item.path === pathname;
            return (
              <Link
                key={item.id}
                href={item.path ?? "/"}
                onClick={(e) => handleNav(e, item.path)}
                className={`group relative rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  active ? "text-brand" : "text-ink-soft hover:text-brand"
                }`}
              >
                {item.title}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-linear-to-r from-brand to-mint transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#partners"
            onClick={(e) => handleNav(e, "/#partners")}
            className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:inline-flex"
          >
            Partner With Us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-brand/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1240px] rounded-2xl border border-brand/10 bg-white/95 p-3 shadow-[0_20px_50px_rgba(77,109,232,0.18)] backdrop-blur-xl lg:hidden"
          >
            {menuData.map((item) => (
              <Link
                key={item.id}
                href={item.path ?? "/"}
                onClick={(e) => handleNav(e, item.path)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-brand/5 hover:text-brand"
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/#partners"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-brand to-brand-deep px-4 py-3 font-semibold text-white"
            >
              Partner With Us <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
