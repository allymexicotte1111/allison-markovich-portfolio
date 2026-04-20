import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { testimonials } from "@/content/testimonials";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Gallery } from "@/components/ui/Gallery";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study — Allison Markovich" };
  return {
    title: `${cs.client} — Allison Markovich`,
    description: cs.hook,
  };
}

const toneClasses: Record<string, { bg: string; fg: string; sub: string }> = {
  burnt: { bg: "bg-burnt", fg: "text-cream", sub: "text-cream/80" },
  forest: { bg: "bg-forest", fg: "text-cream", sub: "text-cream/80" },
  ink: { bg: "bg-ink", fg: "text-cream", sub: "text-cream/80" },
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const tone = toneClasses[cs.heroColor];
  const testimonial = testimonials.find((t) => t.clientSlug === cs.slug);
  const currentIndex = caseStudies.findIndex((c) => c.slug === cs.slug);
  const nextCase = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <main className="flex flex-col">
      {/* Top label bar */}
      <div className="px-6 sm:px-10 lg:px-16 py-6 border-b border-ink/10 flex items-center justify-between">
        <Link
          href="/"
          className="group font-mono text-[11px] uppercase tracking-[0.22em] text-taupe hover:text-ink transition-colors inline-flex items-center gap-2"
        >
          <span
            aria-hidden
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          <span>All work</span>
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-taupe">
          Case {String(cs.order).padStart(2, "0")}
          {" / "}
          {String(caseStudies.length).padStart(2, "0")}
        </span>
      </div>

      {/* Hero banner */}
      <section
        className={`${tone.bg} ${tone.fg} px-6 sm:px-10 lg:px-16 py-24 sm:py-32`}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.22em] ${tone.sub}`}
            >
              {cs.tag}
            </span>
            <h1 className="font-alt font-[900] uppercase text-[clamp(2.75rem,8vw,7rem)] leading-[0.92] tracking-[-0.02em]">
              {cs.client}
            </h1>
            <p className="font-display font-[500] text-[clamp(1.25rem,2.5vw,2rem)] leading-snug max-w-3xl">
              {cs.hook}
            </p>
            {cs.links && cs.links.length > 0 && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {cs.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] uppercase tracking-[0.2em] border-b border-cream/60 hover:border-cream transition-colors pb-1"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
          {cs.heroImage && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] max-w-[24rem] mx-auto lg:ml-auto bg-ink overflow-hidden">
                <Image
                  src={cs.heroImage}
                  alt={`${cs.client} hero`}
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Context */}
      <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-b border-ink/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionLabel number="01">Context</SectionLabel>
          </div>
          <p className="lg:col-span-8 font-display font-[500] text-ink text-[clamp(1.35rem,2.2vw,1.875rem)] leading-snug tracking-[-0.01em]">
            {cs.context}
          </p>
        </div>
      </section>

      {/* The work */}
      <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-b border-ink/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionLabel number="02">The Work</SectionLabel>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-10">
            {cs.work.map((w, i) => (
              <div key={i} className="flex flex-col gap-3">
                <h3 className="font-alt font-[900] uppercase text-ink text-lg tracking-[-0.01em]">
                  {w.heading}
                </h3>
                <p className="font-sans text-ink/80 text-lg leading-relaxed max-w-2xl">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className={`${tone.bg} ${tone.fg} px-6 sm:px-10 lg:px-16 py-20 sm:py-28`}>
        <div className="max-w-6xl mx-auto">
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.22em] ${tone.sub}`}
          >
            03 — Results
          </span>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
            {cs.results.map((r) => (
              <div key={r.caption} className="flex flex-col gap-3">
                <span className="font-alt font-[900] text-[clamp(3rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em]">
                  {r.value}
                </span>
                <span className="font-sans text-cream/80 text-sm leading-snug max-w-[14rem]">
                  {r.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected content — gallery with clickable tiles */}
      <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-b border-ink/10">
        <div className="max-w-6xl mx-auto">
          <SectionLabel number="04">Selected Content</SectionLabel>
          <div className="mt-10">
            <Gallery items={cs.gallery} />
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-taupe/70">
            Additional imagery: drop files into public/images/case-studies/{cs.slug}/
          </p>
        </div>
      </section>

      {/* Testimonial */}
      {testimonial && (
        <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 bg-cream border-b border-ink/10">
          <figure className="max-w-4xl mx-auto flex flex-col gap-8">
            <span
              aria-hidden
              className="font-alt font-[900] text-burnt text-7xl leading-none"
            >
              &ldquo;
            </span>
            <blockquote className="font-display font-[500] text-ink text-[clamp(1.5rem,3vw,2.5rem)] leading-snug tracking-[-0.01em]">
              {testimonial.quote}
            </blockquote>
            <figcaption className="flex flex-col gap-1 pt-4 border-t border-ink/15">
              <span className="font-sans font-[600] text-ink">
                {testimonial.name}
              </span>
              <span className="font-sans text-taupe text-sm">
                {testimonial.title} · {testimonial.company}
              </span>
            </figcaption>
          </figure>
        </section>
      )}

      {/* Next project */}
      <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-taupe">
              Next case study
            </span>
            <Link
              href={`/work/${nextCase.slug}`}
              className="group font-alt font-[900] uppercase text-ink text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em] hover:text-burnt transition-colors"
            >
              {nextCase.client}
              <span
                aria-hidden
                className="inline-block ml-3 transition-transform group-hover:translate-x-2"
              >
                →
              </span>
            </Link>
          </div>
          <a
            href={`mailto:${site.email}?subject=Project%20inquiry`}
            className="group inline-flex items-center gap-3 self-start bg-ink text-cream px-6 py-3.5 font-sans font-[500] text-base sm:text-lg transition-colors hover:bg-burnt"
          >
            <span>Start a project</span>
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
