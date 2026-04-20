export type CaseStudyMetric = {
  value: string;
  caption: string;
};

export type GalleryItem = {
  src: string; // path under /public; empty string = placeholder slot
  caption: string;
  platform: "tiktok" | "instagram" | "web";
  stat?: string; // e.g. "21.8M views", "8.8K likes"
  postUrl?: string; // TODO: Ally to paste real post URL
  aspect?: "square" | "portrait" | "landscape";
};

export type CaseStudy = {
  slug: string;
  client: string;
  tag: string;
  hook: string;
  metrics: CaseStudyMetric[];
  heroColor: "burnt" | "forest" | "ink";
  heroImage?: string;
  context: string;
  work: { heading: string; body: string }[];
  results: CaseStudyMetric[];
  gallery: GalleryItem[];
  links?: { label: string; url: string }[]; // external links to live channels
  order: number;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "second-star-events",
    client: "Second Star Events",
    tag: "Event Marketing",
    hook: "Full social launch for a magical NYC gala — sold out.",
    metrics: [
      { value: "26K", caption: "TikTok followers" },
      { value: "10K", caption: "IG followers" },
      { value: "3.4M+", caption: "Views" },
    ],
    heroColor: "burnt",
    heroImage: "/images/case-studies/second-star-events/01-gothic-ghost.png",
    context:
      "Second Star Events produces immersive, theatrical gala experiences in New York. The Neverland Ball was their flagship launch — a first-time gala that needed to sell out a ticketed NYC event from a standing start.",
    work: [
      {
        heading: "Social strategy",
        body: "Channel strategy across TikTok and Instagram, content calendar built backward from the launch date, and a voice that matched the gown-and-gold visual identity.",
      },
      {
        heading: "Content creation",
        body: "Branded IG and TikTok posts, teasers, and short-form video cut from event-day footage. Every asset designed to be quoted, re-shared, or re-cut.",
      },
      {
        heading: "Event photography",
        body: "On-site photography and quick-turnaround deliverables so the event could feed its own social loop in real time.",
      },
    ],
    results: [
      { value: "26K", caption: "TikTok followers acquired" },
      { value: "10K", caption: "IG followers acquired" },
      { value: "3.4M+", caption: "Total views across platforms" },
      { value: "Sold out", caption: "Tickets for the Neverland Ball" },
    ],
    gallery: [
      {
        src: "/images/case-studies/second-star-events/01-gothic-ghost.png",
        caption: "Gothic horror inspired — Crimson Peak reference",
        platform: "tiktok",
        stat: "1.2K likes",
        postUrl: "", // TODO: paste post URL
        aspect: "portrait",
      },
      {
        src: "", // drop: 02-neverland-carousel.png
        caption: "“You are going to the Neverland Ball” — pick your vibes carousel",
        platform: "tiktok",
        stat: "426K likes · 45K saves",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "", // drop: 03-dress-choice.png
        caption: "“Let’s pick your dress” — carousel slide",
        platform: "tiktok",
        stat: "Part of 426K-like carousel",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "", // drop: 04-ig-grid-pirate.png
        caption: "Instagram grid — Pirate edition / SOLD OUT",
        platform: "instagram",
        stat: "Full feed treatment",
        postUrl: "",
        aspect: "square",
      },
      {
        src: "", // drop: 05-blue-dress.png
        caption: "Editorial — blue gown, NYC night",
        platform: "instagram",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "", // drop: 06-neverland-flatlay.png
        caption: "Brand flatlay — invite, candle, book",
        platform: "instagram",
        postUrl: "",
        aspect: "landscape",
      },
    ],
    links: [
      { label: "TikTok: @secondstarevents", url: "https://www.tiktok.com/@secondstarevents" },
      { label: "Instagram: @secondstarevents", url: "https://instagram.com/secondstarevents" },
    ],
    order: 1,
  },
  {
    slug: "moving-mountains-recovery",
    client: "Moving Mountains Recovery",
    tag: "Mission-Driven Brand",
    hook: "Social content that drives admits to addiction recovery.",
    metrics: [
      { value: "330K+", caption: "Views on flagship recap" },
      { value: "Live", caption: "Monthly newsletter" },
      { value: "Ongoing", caption: "Templates still in rotation" },
    ],
    heroColor: "forest",
    heroImage: "/images/case-studies/moving-mountains-recovery/01-river-recap.png",
    context:
      "Moving Mountains Recovery is an addiction-recovery organization that needs to reach people in crisis and the families trying to help them. The work had to feel warm and clinical at once — social content that doesn't skate past the gravity of the subject.",
    work: [
      {
        heading: "Content system",
        body: "Branded post templates and a newsletter cadence designed to keep the org present with its audience without piling on more work for the in-house team.",
      },
      {
        heading: "Flagship video",
        body: "A recap/outdoor-activity edit that passed 330K+ views and became a go-to example of the org's voice on social.",
      },
      {
        heading: "Handoff",
        body: "Templates and a monthly newsletter structure that the team still runs on their own today.",
      },
    ],
    results: [
      { value: "330K+", caption: "Views on flagship recap" },
      { value: "Monthly", caption: "Newsletter cadence, live" },
      { value: "Handed off", caption: "System still running in-house" },
    ],
    gallery: [
      {
        src: "/images/case-studies/moving-mountains-recovery/01-river-recap.png",
        caption: "Recap reel — outdoor programming",
        platform: "instagram",
        stat: "8.8K likes · 64 comments",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "",
        caption: "Newsletter design — monthly cadence",
        platform: "web",
        postUrl: "",
        aspect: "landscape",
      },
      {
        src: "",
        caption: "Post templates — still in rotation",
        platform: "instagram",
        postUrl: "",
        aspect: "square",
      },
    ],
    links: [
      { label: "Instagram: @movingmountainsrecovery", url: "https://instagram.com/movingmountainsrecovery" },
    ],
    order: 2,
  },
  {
    slug: "climbing-with-boobs",
    client: "@climbingwithboobs",
    tag: "Community Brand",
    hook: "A climbing-culture community we grew to 55K and a single video with 21M views.",
    metrics: [
      { value: "55K", caption: "TikTok followers" },
      { value: "21M", caption: "Views on single video" },
      { value: "3.6M", caption: "Total likes" },
    ],
    heroColor: "ink",
    context:
      "@climbingwithboobs is a climbing-culture community channel — irreverent, inclusive, built for the people who actually show up at the crag. We ran the account as a co-founder, not a vendor.",
    work: [
      {
        heading: "Voice & cadence",
        body: "Set the tone and posting rhythm that made the account feel like a real person, not a brand. Consistency over polish.",
      },
      {
        heading: "Short-form video",
        body: "Edited, captioned, and published the videos — including the one that crossed 21M views and carried the account into a new audience tier.",
      },
      {
        heading: "Community",
        body: "Replies, DMs, and off-platform collaborations. The audience showed up because the account showed up.",
      },
    ],
    results: [
      { value: "55K", caption: "TikTok followers" },
      { value: "21M", caption: "Views on flagship video" },
      { value: "3.6M", caption: "Total likes across content" },
    ],
    gallery: [
      {
        src: "", // drop: 01-profile-55k.png
        caption: "TikTok profile — Ally, Rachel, & Katie",
        platform: "tiktok",
        stat: "55.2K followers · 3.6M likes",
        postUrl: "https://www.tiktok.com/@climbingwithb00bs",
        aspect: "landscape",
      },
      {
        src: "", // drop: 02-viral-21m.png
        caption: "Flagship video — 21.8M views",
        platform: "tiktok",
        stat: "21.8M views",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "", // drop: 03-pinned-4m.png
        caption: "“Touches all fake rocks” — pinned",
        platform: "tiktok",
        stat: "3.9M views",
        postUrl: "",
        aspect: "portrait",
      },
      {
        src: "", // drop: 04-pinned-1m.png
        caption: "Climber friend POV — pinned",
        platform: "tiktok",
        stat: "1.3M views",
        postUrl: "",
        aspect: "portrait",
      },
    ],
    links: [
      { label: "TikTok: @climbingwithb00bs", url: "https://www.tiktok.com/@climbingwithb00bs" },
      { label: "Instagram: @climbingwithboobs", url: "https://instagram.com/climbingwithboobs" },
    ],
    order: 3,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
