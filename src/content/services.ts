export type Service = {
  number: string;
  name: string;
  what: string;
  bestFor: string;
};

export const services: Service[] = [
  {
    number: "01",
    name: "Social Media Strategy & Management",
    what: "Channel strategy, content calendar, scheduling, community management, reporting.",
    bestFor: "Brands launching or scaling their social presence.",
  },
  {
    number: "02",
    name: "Content Creation",
    what: "Branded Instagram and TikTok posts, short-form video, newsletter design, flyer and print design, copywriting.",
    bestFor: "Teams who need high-quality visual assets without hiring in-house.",
  },
  {
    number: "03",
    name: "Photography",
    what: "Event photography, editorial, product, social-ready brand shoots.",
    bestFor: "Launches, events, and brands who want photography that actually fits their feed.",
  },
];

export const pricingLine = "Retainers from $1,500/month. Project work from $750.";
