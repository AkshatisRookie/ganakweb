import type { ReactNode } from "react";

type Props = {
  numeral: string;
  eyebrow: string;
  line1: string;
  /** Second headline line, set in italics. */
  line2: string;
  children: ReactNode; // one short paragraph
  visual: ReactNode;
  reverse?: boolean;
};

export function FeatureBlock({ numeral, eyebrow, line1, line2, children, visual, reverse }: Props) {
  return (
    <div className="grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-28">
      <div className={`reveal ${reverse ? "md:order-last" : ""}`}>
        <div className="mb-6 flex items-baseline gap-4">
          <span className="font-serif text-5xl leading-none text-violet md:text-6xl">{numeral}</span>
          <span className="eyebrow text-ink/65">{eyebrow}</span>
        </div>
        <h2 className="text-[2.3rem] font-bold leading-[1.16] tracking-[-0.035em] md:text-6xl">
          {line1}
          <br />
          <em className="hl font-semibold">{line2}</em>
        </h2>
        <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink/70">{children}</p>
      </div>
      <div className="reveal">{visual}</div>
    </div>
  );
}
