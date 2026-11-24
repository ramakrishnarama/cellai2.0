import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const reasons = [
  {
    title: "Full-Stack Battery Expertise",
    text: "From cell-level algorithms to fleet-scale digital twins, developed in-house.",
  },
  {
    title: "Multi-Platform Software",
    text: "Native Android, iOS and React Native delivery with a proven track record.",
  },
  {
    title: "Cloud-Native by Design",
    text: "New IoT-to-AWS pipelines connect field data to dashboards in real time.",
  },
  {
    title: "Rigorous Validation",
    text: "MIL/SIL/PIL/HIL simulation and MISRA-C code generation keep deployments production-ready.",
  },
];

export default function WhyCellai() {
  return (
    <section id="why-cellai" className="relative overflow-hidden bg-surface py-14 lg:py-20">
      <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="wrap relative">
        <SectionHeading
          center
          eyebrow="Why CELLAI"
          title={
            <>
              One team, four disciplines, <span className="text-gradient">delivered together</span>
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-brand/10 bg-white p-7 shadow-[0_8px_30px_rgba(77,109,232,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(77,109,232,0.18)]">
                <span className="absolute -right-3 -top-6 font-display text-[110px] font-bold leading-none text-brand/[0.06] transition-colors group-hover:text-brand/[0.12]">
                  {i + 1}
                </span>
                <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-brand to-mint font-display text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="relative mt-6 font-display text-xl font-bold leading-snug text-ink">
                  {r.title}
                </h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-ink-soft">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

