/**
 * Single source of truth for links, prices and contact details.
 * Leave a URL as "" and the matching link is hidden / shown as "coming soon".
 */
export const site = {
  name: "Ganak",
  fullName: "Ganak – AI Calculator",
  tagline: "The AI calculator that shows every step.",
  description:
    "Ganak is a phone-free AI calculator. Point it at your textbook page, pick the question number, and get step-by-step solutions. Designed & assembled in India. Join the waitlist.",
  url: "https://ganak.vercel.app", // update after your first Vercel deploy / custom domain

  /** TODO: add when ready */
  contactEmail: "",
  demoVideoUrl: "",
  simulatorUrl: "", // your Wokwi demo URL

  launchYear: 2027,
  aiMonthlyPrice: "₹149",

  /** Guarantee wording, used across the page. */
  guarantee: {
    short: "1-year guarantee: money back or a free replacement",
    full: "If your Ganak fails within a year, we'll refund your money or replace it with a new, working one for free.",
  },
} as const;

export type ModelId = "ganak" | "ganak-pro";

export const models: Record<
  ModelId,
  { name: string; price: string; freeAiMonths: number; blurb: string; perks: string[] }
> = {
  ganak: {
    name: "Ganak",
    price: "₹4,999",
    freeAiMonths: 3,
    blurb: "The essentials.",
    perks: [
      "Autofocus page-scanning camera",
      "Step-by-step solutions",
      "Graphs and integrals",
      "Scientific mode, offline",
    ],
  },
  "ganak-pro": {
    name: "Ganak Pro",
    price: "₹6,999",
    freeAiMonths: 8,
    blurb: "In full colour.",
    perks: [
      "Everything in Ganak",
      '2.8" colour screen',
      "Steps and graphs in colour",
    ],
  },
};

export const nav = [
  { href: "#calculator", label: "Calculator" },
  { href: "#how", label: "How it works" },
  { href: "#try", label: "Try it" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;
