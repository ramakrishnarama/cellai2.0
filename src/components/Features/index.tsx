import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SingleFeature from "./SingleFeature";
import featuresData from "./featuresData";

const Features = () => {
  return (
    <section id="technology" className="relative overflow-hidden bg-white py-14 lg:py-20">
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand/10 blur-[110px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-mint/10 blur-[110px]" />

      <div className="wrap relative">
        <SectionHeading
          center
          eyebrow="Our Technology"
          title={
            <>
              Model-based control meets <span className="text-gradient">digital twins</span>
            </>
          }
          description="We leverage advanced model-based control, digital twin technology, and analytics to redefine modern battery intelligence."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {featuresData.map((feature, i) => (
            <Reveal key={feature.id} delay={i * 0.12}>
              <SingleFeature feature={feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;


