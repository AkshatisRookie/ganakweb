import { site } from "@/lib/site";
import { SimPlayer } from "./SimPlayer";

const STEPS = [
  { n: "01", title: "Point", body: "Hold it over the page." },
  { n: "02", title: "Pick", body: "Enter the question number." },
  { n: "03", title: "Learn", body: "Follow it, step by step." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-t border-ink/10 bg-cream text-ink">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow text-violet-ink">How it works</p>
        <h2 id="how-title" className="mt-3 text-4xl font-bold leading-[1.16] tracking-[-0.03em] md:text-6xl">
          Three steps.
          <br />
          <em className="hl font-semibold">That&apos;s it.</em>
        </h2>

        <div className="reveal mt-10 md:mt-12">
          <SimPlayer steps={STEPS} />
        </div>

        <div className="mt-10">
          {site.demoVideoUrl ? (
            <a
              href={site.demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-semibold text-cream transition hover:bg-ink-2"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-yellow" aria-hidden="true">▶</span>
              Watch the demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-3 rounded-full border border-ink/15 px-6 py-3.5 font-semibold text-ink/70">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink/5 text-sm" aria-hidden="true">▶</span>
              Full demo video coming soon
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
