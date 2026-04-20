import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "@/content/caseStudies";
import { SectionLabel } from "@/components/ui/SectionLabel";

const toneClasses: Record<string, { bg: string; fg: string; tag: string }> = {
  burnt: { bg: "bg-burnt", fg: "text-cream", tag: "text-cream/80" },
  forest: { bg: "bg-forest", fg: "text-cream", tag: "text-cream/80" },
  ink: { bg: "bg-ink", fg: "text-cream", tag: "text-cream/80" },
};

export function FeaturedWork() {
  return (
    <section
      id="featured-work"
      className="w-full px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <SectionLabel number="02">Selected Work</SectionLabel>

      <h2 className="mt-6 font-display font-[500] text-ink text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] max-w-4xl">
        Three launches, three different&nbsp;crowds.
      </h2>

      <div className="mt-16 flex flex-col gap-6">
        {caseStudies.map((cs) => {
          const tone = toneClasses[cs.heroColor];
          return (
            <Link
              key={cs.slug}
              href={`/work/${cs.slug}`}
              className={`group block ${tone.bg} ${tone.fg} transition-transform hover:-rotate-[0.3deg]`}
            >
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-8 sm:p-10 lg:p-12">
                {/* Left meta */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                  <div className="flex flex-col gap-5">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.22em] ${tone.tag}`}
                    >
                      {cs.tag}
                    </span>
                    <h3 className="font-alt font-[900] uppercase text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.95] tracking-[-0.02em]">
                      {cs.client}
                    </h3>
                    <p className="font-sans text-lg sm:text-xl text-cream/85 leading-snug max-w-2xl">
                      {cs.hook}
                    </p>
                  </div>
                  <div className="flex flex-col gap-6">
                    {/* Metrics row */}
                    <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-cream/20 pt-6">
                      {cs.metrics.map((m) => (
                        <div key={m.caption} className="flex flex-col gap-1">
                          <span className="font-alt font-[900] text-[clamp(1.4rem,2.5vw,2.25rem)] leading-[0.95]">
                            {m.value}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-cream/70">
                            {m.caption}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 font-sans text-base">
                      <span className="inline-block border-b-2 border-cream pb-1 group-hover:border-cream/60 transition-colors">
                        Read case study
                      </span>
                      <span
                        aria-hidden
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </div>
                  </div>
                </div>
                {/* Right hero image */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[3/4] w-full bg-cream/10 overflow-hidden">
                    {cs.heroImage ? (
                      <Image
                        src={cs.heroImage}
                        alt={`${cs.client} — ${cs.tag}`}
                        fill
                        sizes="(min-width: 1024px) 35vw, 90vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/50 text-center px-6">
                          Hero image coming
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
