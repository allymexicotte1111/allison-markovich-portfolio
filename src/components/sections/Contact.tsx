import { site } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-ink text-cream px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-12 items-start">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/60">
          06 — Contact
        </span>

        <h2 className="font-display font-[500] text-cream text-[clamp(2.5rem,7.5vw,6rem)] leading-[0.98] tracking-[-0.02em]">
          Let&rsquo;s build something
          <span className="block font-alt font-[900] uppercase text-burnt tracking-[-0.02em] leading-[0.95]">
            people notice.
          </span>
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
              Email
            </span>
            <a
              href={`mailto:${site.email}`}
              className="font-display font-[500] text-cream text-2xl sm:text-3xl leading-tight break-all hover:text-burnt transition-colors"
            >
              {site.email}
            </a>
          </div>

          <div className="flex flex-col gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
              Book a call
            </span>
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 self-start bg-cream text-ink px-6 py-3.5 font-sans font-[500] text-base sm:text-lg transition-colors hover:bg-burnt hover:text-cream"
            >
              <span>15-min intro call</span>
              <span
                aria-hidden
                className="inline-block transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        <div className="w-full mt-8 pt-10 border-t border-cream/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-sm font-sans">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-cream/80">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-burnt transition-colors"
            >
              Instagram
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-burnt transition-colors"
            >
              TikTok
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-burnt transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
            {site.location} · © {new Date().getFullYear()} Allison Markovich
          </p>
        </div>
      </div>
    </section>
  );
}
