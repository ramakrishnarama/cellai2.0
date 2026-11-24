import { Battery, Handshake, Truck, Zap } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const partners = [
  { icon: Zap, title: "EV OEMs" },
  { icon: Battery, title: "Battery Pack Integrators" },
  { icon: Truck, title: "Fleet Operators" },
  { icon: Handshake, title: "Battery Swapping Infrastructure Providers" },
];

export default function PartnerSection() {
  return (
    <section id="partners" className="relative overflow-hidden bg-white py-14 lg:py-20">
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand/10 blur-[110px]" />
      <div className="wrap relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Partnerships"
              title={
                <>
                  Partner With Us — <span className="text-gradient">we are ready to help</span>
                </>
              }
              description="We're actively seeking partnerships to co-create intelligent, reliable, and sustainable energy storage solutions."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {partners.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.08}
                
              >
                <div className="group flex h-full items-center gap-4 rounded-2xl border border-brand/10 bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-[0_14px_40px_rgba(77,109,232,0.15)]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-deep text-white shadow-[0_8px_20px_rgba(77,109,232,0.35)] transition-transform group-hover:scale-110">
                    <p.icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-[17px] font-bold leading-snug text-ink">
                    {p.title}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


