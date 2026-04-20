# Allison Markovich — portfolio

Personal portfolio for [Ally Markovich](https://allisonmarkovich.com) — social media manager, graphic designer, and photographer in Brooklyn, NY.

> *I build social presences for things that need to draw a crowd.*

**Live site:** _deploy URL goes here once live on Vercel._

## Built with Claude Code

This site was designed and coded in a single working session with [Claude Code](https://claude.com/claude-code) as the pair-programming partner. Ally directed the creative and product decisions — color palette, typography choices, content, layout feedback, which screenshots to feature — and Claude wrote the code, extracted images from PDF source material, and set up the build.

The transcript is the artifact. Every commit in this repo reflects a concrete piece of back-and-forth direction rather than solo authorship.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4** (CSS-first config, design tokens in `src/app/globals.css`)
- **TypeScript**
- **Vercel** for hosting (free tier)

## Project layout

```
src/
  app/
    page.tsx              Home — composes all sections
    layout.tsx            Root layout, fonts, metadata
    globals.css           Design tokens (cream, ink, burnt, forest, taupe)
    work/[slug]/page.tsx  Case study template
  components/
    sections/             One file per home-page section
    ui/                   Reusable: SectionLabel, Gallery
  content/                Typed content files (swap to a CMS later if needed)
  lib/fonts.ts            Font loading (Fraunces / Archivo / Inter Tight / JetBrains Mono)
public/
  images/                 Portrait, case-study hero images, galleries
```

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Editing content

All copy and case-study data lives in plain TypeScript files under `src/content/`. No CMS, no backend, no database — edit a file, save, and the site updates.

- `site.ts` — name, email, Calendly URL, social links
- `caseStudies.ts` — three case studies, their metrics, galleries, post URLs
- `services.ts` — the three service pillars + pricing line
- `testimonials.ts` — client quotes
- `about.ts` — the About section paragraphs
- `stats.ts` — the big numbers in the Trust bar

## Assets

Images are plain `.png` files under `public/images/`. To add one to a case study gallery, drop the file into `public/images/case-studies/<slug>/` and paste its path into the matching `gallery` entry in `caseStudies.ts`.

---

Design direction, brand voice, and business positioning by Ally Markovich.
Code pair-programmed with Claude (Anthropic).
