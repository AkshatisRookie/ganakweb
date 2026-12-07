import type { CSSProperties, ReactNode } from "react";

export const QUESTIONS = [
  { q: "Find the eigenvalues of the matrix A = [2 1; 1 2].", m: 4 },
  { q: "Evaluate ∫ x² eˣ dx.", m: 4 },
  { q: "Solve the differential equation y″ − 3y′ + 2y = 0.", m: 6 },
  { q: "Find ∂²f/∂x∂y for f(x, y) = x³y².", m: 3 },
  { q: "Test the series Σ 1/n² for convergence.", m: 3 },
];

type Props = {
  className?: string;
  style?: CSSProperties;
  /** How many question rows are highlighted (scan effect). */
  lit?: number;
  /** Index of a question to emphasise (the one picked). */
  picked?: number;
  /** Overlays (scan frame, scan line) drawn on top of the page. */
  children?: ReactNode;
};

/** A printed A4 question sheet (portrait, 1:√2). All sizes scale with the sheet's width. */
export function A4Sheet({ className = "", style, lit = 0, picked, children }: Props) {
  return (
    <div className={`@container ${className}`} style={style} aria-hidden="true">
      <div
        className="relative aspect-[1/1.414] w-full bg-white px-[8cqw] pb-[6cqw] pt-[7cqw] text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,.08),0_18px_40px_-18px_rgba(0,0,0,.45)] ring-1 ring-black/5"
        style={{ fontFamily: '"Times New Roman", Times, "Liberation Serif", Georgia, serif' }}
      >
        <div className="flex justify-between text-[2.6cqw]">
          <span>Name: ____________</span>
          <span>Roll No.: ________</span>
          <span>Date: ________</span>
        </div>
        <div className="mt-[2cqw] border-t-[0.35cqw] border-[#1a1a1a]" />
        <div className="mt-[0.6cqw] border-t-[0.15cqw] border-[#1a1a1a]" />

        <div className="mt-[3cqw] flex justify-between text-[2.7cqw] italic">
          <span>Answer all questions.</span>
          <span>Max. marks: 20</span>
        </div>

        <ol className="mt-[3.5cqw] space-y-[2.6cqw] text-[3.15cqw] leading-[1.35]">
          {QUESTIONS.map((x, i) => (
            <li
              key={x.q}
              className={`-mx-[1.5cqw] flex gap-[2cqw] rounded-[0.8cqw] px-[1.5cqw] py-[0.6cqw] transition-colors duration-300 ${
                i < lit ? "bg-violet/10" : ""
              } ${picked === i ? "font-bold" : ""}`}
            >
              <span className="w-[5cqw] shrink-0 font-bold">Q{i + 1}.</span>
              <span className="flex-1">{x.q}</span>
              <span className="shrink-0">[{x.m}]</span>
            </li>
          ))}
        </ol>

        <div className="absolute inset-x-0 bottom-[4cqw] text-center text-[2.6cqw]">– 1 –</div>
        {children}
      </div>
    </div>
  );
}
