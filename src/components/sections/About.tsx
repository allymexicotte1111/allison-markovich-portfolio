import Image from "next/image";
import { aboutParagraphs, aboutFooter } from "@/content/about";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  return (
    <section
      id="about"
      className="w-full bg-forest text-cream px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: photo */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="relative mx-auto max-w-[22rem] lg:max-w-none aspect-[4/5]">
            <div
              aria-hidden
              className="absolute inset-0 bg-burnt -translate-x-3 -translate-y-3 sm:-translate-x-4 sm:-translate-y-4"
            />
            <div className="relative h-full w-full bg-ink overflow-hidden">
              <Image
                src="/images/ally-portrait.png"
                alt="Ally Markovich"
                fill
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Right: copy */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="[&_span]:text-cream">
            <SectionLabel number="04">About</SectionLabel>
          </div>

          <h2 className="font-display font-[500] text-cream text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] max-w-xl">
            I didn&rsquo;t set out to do this.
          </h2>

          <div className="flex flex-col gap-6 max-w-xl font-sans text-cream/85 text-lg leading-relaxed">
            {aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-4 pt-8 border-t border-cream/15 flex flex-col gap-2 font-sans text-cream/80 text-base max-w-xl">
            <p>{aboutFooter.location}</p>
            <p>
              Currently taking on{" "}
              <span className="text-burnt font-[600]">
                2 new clients for Summer 2026
              </span>
              .
            </p>
            <p className="text-cream/60 text-sm mt-1">
              {aboutFooter.bestFits}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
