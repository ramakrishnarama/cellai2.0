const tags = [
  "Kalman Filter",
  "MATLAB / Simulink",
  "MISRA-C",
  "MIL · SIL · PIL · HIL",
  "LFP",
  "NMC",
  "Renesas",
  "NXP",
  "TI",
  "48V · 60V · 72V",
  "AWS IoT Core",
  "Greengrass",
  "Kinesis",
  "Timestream",
  "Kotlin",
  "SwiftUI",
  "React Native",
  "MQTT · BLE",
];

export default function TechMarquee() {
  const row = [...tags, ...tags];
  return (
    <div
      aria-label="Technologies we work with"
      className="relative overflow-hidden border-y border-brand/10 bg-white py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-4 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft"
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-brand/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

