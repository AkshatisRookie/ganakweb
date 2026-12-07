import { WaitlistForm } from "./WaitlistForm";
import { Lcd, PhotoFront } from "./Photo";
import { site } from "@/lib/site";

export function WaitlistCTA() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="relative overflow-hidden border-t border-ink/10 bg-cream text-ink">
      <div className="container-x relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="eyebrow text-violet-ink">Waitlist</p>
          <h2 id="waitlist-title" className="mt-3 text-5xl font-bold leading-[1.16] tracking-[-0.035em] md:text-7xl">
            Get it
            <br />
            <em className="hl font-semibold">first.</em>
          </h2>
          <p className="mt-5 max-w-md text-lg text-ink/70">
            We&apos;ll write to you when orders open.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-medium">
            <li className="rounded-full border border-ink/15 px-4 py-2">Designed &amp; assembled in India</li>
            <li className="rounded-full border border-ink/15 px-4 py-2">Launching {site.launchYear}</li>
            <li className="rounded-full border border-ink/15 px-4 py-2">1-year money-back or free replacement</li>
            <li className="rounded-full border border-ink/15 px-4 py-2">Free to join</li>
          </ul>
          <PhotoFront sizes="160px" className="mt-10 hidden w-40 -rotate-6 lg:block" screen={<Lcd top="SEE YOU IN" main={String(site.launchYear)} />} />
        </div>

        <div className="rounded-[2rem] bg-cream p-6 text-ink ring-1 ring-ink/10 shadow-[0_30px_60px_-35px_rgba(23,17,15,.35)] md:p-9">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
