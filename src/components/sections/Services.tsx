import { services, pricingLine } from "@/content/services";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Services() {
  return (
    <section
      id="services"
      className="w-full bg-cream px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-ink/10"
    >
      <SectionLabel number="03">Services</SectionLabel>

      <h2 className="mt-6 font-display font-[500] text-ink text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] max-w-4xl">
        Three ways I work with a&nbsp;brand.
      </h2>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-ink/15">
        {services.map((s, i) => (
          <div
            key={s.number}
            className={`flex flex-col gap-6 py-10 md:py-12 md:px-8 ${
              i === 0 ? "md:pl-0" : ""
            } ${i === services.length - 1 ? "md:pr-0" : ""} ${
              i < services.length - 1
                ? "border-b md:border-b-0 md:border-r border-ink/15"
                : ""
            }`}
          >
            <span className="font-mono text-sm text-burnt tracking-[0.2em]">
              {s.number}
            </span>
            <h3 className="font-alt font-[900] uppercase text-ink text-[clamp(1.25rem,1.8vw,1.625rem)] leading-[1.05]">
              {s.name}
            </h3>
            <p className="font-sans text-ink/80 leading-relaxed">{s.what}</p>
            <p className="font-sans text-sm text-taupe leading-relaxed mt-auto">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-taupe/80 block mb-1">
                Best for
              </span>
              {s.bestFor}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-10 border-t border-ink/15">
        <p className="font-display font-[500] text-ink text-xl sm:text-2xl leading-snug max-w-2xl">
          {pricingLine}
        </p>
        <a
          href={`mailto:${site.email}?subject=Project%20inquiry`}
          className="group inline-flex items-center gap-3 bg-ink text-cream px-6 py-3.5 font-sans font-[500] text-base sm:text-lg transition-colors hover:bg-burnt whitespace-nowrap"
        >
          <span>Inquire</span>
          <span
            aria-hidden
            className="inline-block transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </section>
  );
}
