import { trustStats } from "@/content/stats";

export function TrustBar() {
  return (
    <section
      id="trust"
      className="w-full bg-ink text-cream px-6 sm:px-10 lg:px-16 py-20 sm:py-28"
    >
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12">
        {trustStats.map((stat, i) => {
          const isFirst = i === 0;
          const isLast = i === trustStats.length - 1;
          return (
            <div
              key={stat.label}
              className={`flex flex-col gap-3 ${isFirst ? "" : "lg:pl-10"} ${
                isLast ? "" : "lg:pr-10 lg:border-r lg:border-cream/15"
              }`}
            >
              <span className="font-alt font-[900] text-cream text-[clamp(3rem,5.5vw,4.75rem)] leading-[0.9] tracking-[-0.02em]">
                {stat.value}
              </span>
              <span className="font-sans text-cream/70 text-sm leading-snug max-w-[14rem]">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>

    </section>
  );
}
