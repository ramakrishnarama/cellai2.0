import { Check } from "lucide-react";
import Image from "next/image";
import { Feature } from "@/types/feature";
import SpotlightCard from "../ui/SpotlightCard";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { image, title, paragraph, points } = feature;

  return (
    <SpotlightCard className="h-full">
      <div className="flex h-full flex-col p-8">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/15 bg-white shadow-[0_8px_24px_rgba(77,109,232,0.18)] transition-transform duration-300 group-hover:scale-110">
          <Image src={image} alt="" width={40} height={40} />
        </div>
        <h3 className="font-display text-2xl font-bold leading-tight text-ink">{title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{paragraph}</p>
        <ul className="mt-6 space-y-4 border-t border-brand/10 pt-6">
          {points.map((p) => (
            <li key={p.title} className="flex gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/20 text-emerald-700">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="text-[15px] leading-relaxed text-ink-soft">
                <strong className="font-semibold text-ink">
                  {p.title}
                  {p.description ? "." : ""}
                </strong>{" "}
                {p.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
};

export default SingleFeature;

