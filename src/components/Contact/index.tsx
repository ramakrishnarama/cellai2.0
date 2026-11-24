import { ArrowRight, Globe, Mail, Phone } from "lucide-react";
import Link from "next/link";
import Reveal from "../ui/Reveal";

const Contact = () => {
  return (
    <section id="contact" className="relative bg-white px-3 py-16 sm:px-5 lg:py-24">
      <Reveal>
        <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-night px-6 py-12 text-center text-white sm:px-12 lg:py-16">
          <div className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute -left-24 -top-24 -z-10 h-[420px] w-[420px] animate-aurora rounded-full bg-brand/45 blur-[110px]" />
          <div className="absolute -bottom-32 -right-20 -z-10 h-[380px] w-[380px] animate-aurora rounded-full bg-mint/25 blur-[110px] [animation-delay:-7s]" />

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Contact Us
          </span>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s Build <span className="text-gradient">Together</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            <strong className="font-semibold text-white">We&apos;d love to hear from you!</strong>{" "}
            Whether you&apos;re an EV OEM, battery pack developer, energy storage integrator, or
            investor — or need mobile and IoT software to match — let&apos;s explore how we can
            collaborate to shape the future of battery intelligence.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
            <ContactCard icon={<Mail className="h-5 w-5" />} label="Email">
              <a href="mailto:tech@cellai.in" className="hover:text-brand-soft">
                tech@cellai.in
              </a>
            </ContactCard>
            <ContactCard icon={<Globe className="h-5 w-5" />} label="Website">
              <a href="https://www.cellai.in/" className="hover:text-brand-soft">
                www.cellai.in
              </a>
            </ContactCard>
            <ContactCard icon={<Phone className="h-5 w-5" />} label="Phone">
              <a href="tel:+919980755835" className="block hover:text-brand-soft">
                +91 99807 55835
              </a>
              <a href="tel:+919731095791" className="block hover:text-brand-soft">
                +91 97310 95791
              </a>
            </ContactCard>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:tech@cellai.in"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-brand-soft"
            >
              Email Us
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="/#solutions"
              className="rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

function ContactCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-mint">
        {icon}
      </span>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="mt-1 text-[15px] font-semibold text-white">{children}</div>
    </div>
  );
}

export default Contact;

