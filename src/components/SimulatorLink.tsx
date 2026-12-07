import { site } from "@/lib/site";

export function SimulatorLink() {
  return (
    <section id="try" aria-labelledby="try-title" className="bg-cream">
      <div className="container-x py-16 md:py-20">
        <div className="reveal flex flex-col items-start gap-6 rounded-[2rem] border-2 border-dashed border-ink/15 p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-start gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-yellow" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
              </svg>
            </span>
            <div>
              <h2 id="try-title" className="text-2xl font-bold tracking-tight md:text-3xl">
                Try it first in the simulator
              </h2>
              <p className="mt-1 max-w-lg text-ink/65">
                A working prototype, in your browser.
              </p>
            </div>
          </div>

          {site.simulatorUrl ? (
            <a
              href={site.simulatorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-ink px-6 py-3.5 font-semibold text-cream transition hover:bg-ink-2"
            >
              Open the simulator ↗
            </a>
          ) : (
            <span className="shrink-0 rounded-full bg-cream-2 px-5 py-3 text-sm font-semibold text-ink/65">Coming soon</span>
          )}
        </div>
      </div>
    </section>
  );
}
