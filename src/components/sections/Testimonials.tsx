import { testimonials } from "@/content/testimonials";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <SectionLabel number="05">Testimonials</SectionLabel>

      <h2 className="mt-6 font-display font-[500] text-ink text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] max-w-4xl">
        What past clients say.
      </h2>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="flex flex-col gap-8 p-8 sm:p-10 bg-cream border border-ink/15"
          >
            <span
              aria-hidden
              className="font-alt font-[900] text-burnt text-6xl leading-none"
            >
              &ldquo;
            </span>
            <blockquote className="font-display font-[500] text-ink text-xl sm:text-2xl leading-snug tracking-[-0.01em]">
              {t.quote}
            </blockquote>
            <figcaption className="mt-auto pt-6 border-t border-ink/15 flex flex-col gap-1">
              <span className="font-sans font-[600] text-ink">{t.name}</span>
              <span className="font-sans text-sm text-taupe">
                {t.title} · {t.company}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-taupe/70">
        Placeholder quotes — real testimonials being collected.
      </p>
    </section>
  );
}
