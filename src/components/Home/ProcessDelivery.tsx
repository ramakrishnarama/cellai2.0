import { Code2, PackageCheck, ShieldCheck } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const columns = [
  {
    icon: Code2,
    title: "Development",
    items: [
      "Agile & Scrum methodology",
      "Cloud-based architecture & integration",
      "RESTful API design & microservices",
      "GIT-based version control",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Quality & Testing",
    items: [
      "Automated cross-platform testing",
      "Manual testing on real devices",
      "Functional & regression coverage",
      "Performance, load & security testing",
    ],
  },
  {
    icon: PackageCheck,
    title: "Release & Support",
    items: [
      "App Store & Google Play publishing",
      "Alpha/beta staged rollouts",
      "Real-time monitoring & analytics",
      "Post-launch support & updates",
    ],
  },
];

export default function ProcessDelivery() {
  return (
    <section className="relative bg-surface py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading
          center
          eyebrow="Delivery"
          title={
            <>
              Robust process, testing & <span className="text-gradient">deployment</span>
            </>
          }
          description="The same delivery discipline runs across battery, mobile and cloud work."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-brand/10 bg-white p-8 shadow-[0_8px_30px_rgba(77,109,232,0.07)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{c.title}</h3>
                <ul className="mt-5 space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-[15px] text-ink-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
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

