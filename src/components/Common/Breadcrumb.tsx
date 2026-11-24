import { ChevronRight } from "lucide-react";
import Link from "next/link";

const Breadcrumb = ({
  pageName,
  description,
}: {
  pageName: string;
  description: string;
}) => {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-[#EEF2FF] to-white pb-16 pt-36 lg:pb-24 lg:pt-44">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]" />
      <div className="absolute -left-32 top-0 -z-10 h-[420px] w-[420px] animate-aurora rounded-full bg-brand/25 blur-[110px]" />
      <div className="absolute -right-24 top-16 -z-10 h-[360px] w-[360px] animate-aurora rounded-full bg-mint/20 blur-[110px] [animation-delay:-6s]" />

      <div className="wrap">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-sm font-medium text-ink-soft"
        >
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-brand/50" />
          <span className="text-brand">{pageName}</span>
        </nav>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {pageName}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{description}</p>
      </div>
    </section>
  );
};

export default Breadcrumb;
