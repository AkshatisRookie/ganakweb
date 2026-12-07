import { site } from "@/lib/site";
import { Lcd, PhotoBack, PhotoFront } from "./Photo";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/10 bg-cream text-ink">

      <div className="container-x relative grid items-center gap-x-10 pb-10 pt-12 text-center md:pt-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:pb-16 lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <p className="eyebrow mb-6"><span className="hl px-2 py-1">The AI calculator</span></p>

          <h1 className="max-w-4xl text-[3.3rem] font-bold leading-[1.14] tracking-[-0.04em] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
            <span className="hl">
              It shows
              <br />
              <em className="font-semibold">every</em> step.
            </span>
          </h1>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#waitlist"
              className="rounded-full bg-ink px-7 py-4 text-base font-semibold text-cream shadow-[0_6px_0_rgba(23,17,15,.25)] transition hover:bg-ink-2 active:scale-[.98]"
            >
              Join the waitlist
            </a>
            <a
              href="#how"
              className="rounded-full border-2 border-ink px-7 py-4 text-base font-semibold text-ink transition hover:bg-ink/5"
            >
              How it works
            </a>
          </div>
          <p className="mt-5 flex max-w-[19rem] items-center gap-2 text-left text-sm font-medium text-ink/75 sm:max-w-none">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet text-[0.65rem] text-cream" aria-hidden="true">✓</span>
            {site.guarantee.short}
          </p>
        </div>

        <div className="flex flex-col items-center">
          {/* product: front + back */}
          <div className="relative mt-14 flex w-full max-w-md items-end justify-center md:mt-16 lg:mt-0">
            <PhotoBack priority className="w-[40%] translate-x-[10%] -rotate-[6deg]" />
            <PhotoFront
              priority
              className="relative z-10 w-[50%] -translate-x-[4%] rotate-[3deg]"
              screen={<Lcd top="Q1 · SOLVED" main="λ = 1,  λ = 3" />}
            />
          </div>
          <p className="mt-8 text-xs text-ink/75">Concept render. Final design may vary.</p>
        </div>

        <a
          href="#calculator"
          className="mt-8 flex flex-col items-center gap-2 justify-self-center text-xs font-medium uppercase tracking-[0.2em] text-ink/75 hover:text-ink lg:col-span-2"
        >
          Scroll
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-bob" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
