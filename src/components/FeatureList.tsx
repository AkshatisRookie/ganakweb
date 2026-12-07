import type { ReactNode } from "react";

const ico = "h-6 w-6";
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ITEMS: { label: string; line: string; icon: ReactNode }[] = [
  {
    label: "Phone-free",
    line: "No apps. No notifications. No distractions.",
    icon: (
      <svg viewBox="0 0 24 24" className={ico} {...s}>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M3 3l18 18" />
      </svg>
    ),
  },
  {
    label: "Our own AI",
    line: "Built and trained by us.",
    icon: (
      <svg viewBox="0 0 24 24" className={ico} {...s}>
        <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z" />
        <path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />
      </svg>
    ),
  },
  {
    label: "Designed & assembled in India",
    line: "Every unit is designed and put together here.",
    icon: (
      <svg viewBox="0 0 24 24" className={ico} {...s}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v6.5M12 14.5V21M3 12h6.5M14.5 12H21" />
      </svg>
    ),
  },
  {
    label: "USB-C battery",
    line: "Rechargeable. Same cable as your phone.",
    icon: (
      <svg viewBox="0 0 24 24" className={ico} {...s}>
        <rect x="3" y="7" width="16" height="10" rx="2" />
        <path d="M21 10.5v3M11 9.5l-2 3h4l-2 3" />
      </svg>
    ),
  },
];

export function FeatureList() {
  return (
    <section aria-labelledby="specs-title" className="bg-cream-2">
      <div className="container-x py-20 md:py-24">
        <h2 id="specs-title" className="text-3xl font-bold leading-[1.16] tracking-[-0.03em] md:text-4xl">
          Also <em className="hl font-semibold">inside.</em>
        </h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {ITEMS.map((it) => (
            <li key={it.label} className="reveal flex gap-4 border-t border-ink/10 py-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-yellow" aria-hidden="true">
                {it.icon}
              </span>
              <p className="text-ink/70">
                <b className="block text-lg font-bold text-ink">{it.label}</b>
                {it.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
