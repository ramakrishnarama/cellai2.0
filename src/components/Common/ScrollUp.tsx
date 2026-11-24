"use client";

import { useEffect } from "react";

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/**
 * - On load: jump to the #hash section if present, otherwise to the top.
 * - Smooth-scrolls every same-page `#section` link (Next's <Link> doesn't reliably do this).
 */
export default function ScrollUp() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!id) window.document.scrollingElement?.scrollTo(0, 0);
    else t = setTimeout(() => scrollToId(id), 150);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (!url.hash || !document.getElementById(url.hash.slice(1))) return;
      e.preventDefault();
      e.stopPropagation();
      scrollToId(url.hash.slice(1));
      history.pushState(null, "", url.pathname + url.hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      if (t) clearTimeout(t);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
