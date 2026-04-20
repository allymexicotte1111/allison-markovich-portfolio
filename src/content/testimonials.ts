export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  clientSlug?: string;
};

// Placeholder copy — Ally to replace with real quotes once collected
// (see brief Section 4.6 for outreach template).
export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder quote. Ally built us a social presence from zero and we sold out the first event she touched. She'll stay until the thing actually works.",
    name: "TBD",
    title: "Founder",
    company: "Second Star Events",
    clientSlug: "second-star-events",
  },
  {
    quote:
      "Placeholder quote. The content Ally built for us is still in rotation every week — she set us up to keep going without her. That's rare.",
    name: "Colby",
    title: "TBD",
    company: "Moving Mountains Recovery",
    clientSlug: "moving-mountains-recovery",
  },
  {
    quote:
      "Placeholder quote. We grew from nothing to 55K because Ally treated the account like it was hers. Which it kind of was.",
    name: "TBD",
    title: "Co-founder",
    company: "@climbingwithboobs",
    clientSlug: "climbing-with-boobs",
  },
];
