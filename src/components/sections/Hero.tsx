import Image from "next/image";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full px-6 sm:px-10 lg:px-16 pt-10 pb-16 flex flex-col overflow-hidden"
    >
      {/* Top label strip */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-taupe">
        <span>{site.name}</span>
        <span className="hidden sm:inline">{site.location} · 2026</span>
      </div>

      {/* Main hero grid */}
      <div className="flex-1 flex items-center pt-10 lg:pt-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: text */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <h1 className="font-display text-ink leading-[0.98] tracking-[-0.02em] text-[clamp(3rem,7.5vw,7rem)]">
              <span className="font-[500]">I build social presences for</span>
              <span className="block font-[500] text-ink/90">
                things that need to
              </span>
              <span className="block font-alt font-[900] uppercase text-burnt tracking-[-0.02em] leading-[0.95]">
                draw a crowd
              </span>
            </h1>

            <p className="font-sans text-ink/70 text-base sm:text-lg max-w-xl leading-relaxed">
              {site.subline}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 pt-2">
              <a
                href={site.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-ink text-cream px-6 py-3.5 font-sans font-[500] text-base sm:text-lg transition-colors hover:bg-burnt"
              >
                <span>Book an intro call</span>
                <span
                  aria-hidden
                  className="inline-block transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#featured-work"
                className="group font-sans text-base text-ink"
              >
                <span className="inline-block border-b-2 border-ink/60 group-hover:border-burnt group-hover:text-burnt transition-colors pb-1">
                  See recent work
                </span>
                <span
                  aria-hidden
                  className="inline-block ml-2 transition-transform group-hover:translate-y-1"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* Right: Ally portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[26rem] lg:max-w-none lg:ml-auto aspect-[4/5]">
              {/* Burnt orange block offset behind — event-poster feel */}
              <div
                aria-hidden
                className="absolute inset-0 bg-burnt translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4"
              />
              {/* Forest corner accent */}
              <div
                aria-hidden
                className="absolute -top-3 -left-3 w-20 h-20 sm:w-28 sm:h-28 bg-forest"
              />
              {/* Photo container */}
              <div className="relative h-full w-full bg-ink overflow-hidden">
                <Image
                  src="/images/ally-portrait.png"
                  alt="Ally Markovich"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
