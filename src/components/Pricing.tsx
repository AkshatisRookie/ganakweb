import { PhotoFront } from "./Photo";
import { ReserveButton } from "./ReserveButton";
import { models, site, type ModelId } from "@/lib/site";

const Check = ({ className = "text-violet" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Card({ id }: { id: ModelId }) {
  const m = models[id];
  const pro = id === "ganak-pro";
  return (
    <article
      className={`reveal relative flex flex-col overflow-hidden rounded-[2rem] p-7 md:p-9 ${
        pro ? "bg-ink text-cream shadow-[0_30px_60px_-30px_rgba(23,17,15,.7)]" : "bg-white text-ink ring-1 ring-ink/10"
      }`}
    >
      <div className="flex items-end gap-5">
        <PhotoFront sizes="96px" className="w-20 shrink-0 md:w-24" />
        <div>
          <h3 className="text-2xl font-bold">{m.name}</h3>
          <p className={`mt-1 text-sm ${pro ? "text-cream/65" : "text-ink/70"}`}>{m.blurb}</p>
        </div>
      </div>

      <p className="mt-7 flex items-baseline gap-2">
        <span className="text-5xl font-bold tracking-tight">{m.price}</span>
        <span className={`text-sm ${pro ? "text-cream/70" : "text-ink/65"}`}>one-time</span>
      </p>

      <ul className="mt-6 space-y-3">
        <li className="flex gap-3">
          <Check className={pro ? "text-yellow" : "text-violet"} />
          <span className="font-bold">{m.freeAiMonths} months of AI, free</span>
        </li>
        <li className="flex gap-3">
          <Check className={pro ? "text-yellow" : "text-violet"} />
          <span>1-year money-back or free replacement</span>
        </li>
        {m.perks.map((p) => (
          <li key={p} className="flex gap-3">
            <Check className={pro ? "text-yellow" : "text-violet"} />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="flex-1" />
      <ReserveButton
        model={id}
        className={`mt-8 block rounded-full px-6 py-4 text-center font-semibold transition active:scale-[.98] ${
          pro ? "bg-yellow text-ink hover:bg-yellow-2" : "bg-ink text-cream hover:bg-ink-2"
        }`}
      >
        Join the waitlist
      </ReserveButton>
    </article>
  );
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-cream">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow text-violet">Pricing</p>
        <h2 id="pricing-title" className="mt-3 text-4xl font-bold leading-[1.16] tracking-[-0.03em] md:text-6xl">
          Mono or <em className="hl font-semibold">colour.</em>
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 [&>article]:md:min-h-[30rem]">
          <Card id="ganak" />
          <Card id="ganak-pro" />
        </div>

        <div className="reveal mt-6 rounded-[2rem] bg-cream-2 p-7 md:p-9">
          <h3 className="text-xl font-bold">Both come with</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <li className="flex gap-3"><Check /><span><b>1-year guarantee:</b> if it fails, money back or a new working one, free</span></li>
            <li className="flex gap-3"><Check /><span>After the free months, {site.aiMonthlyPrice}/month via UPI AutoPay</span></li>
            <li className="flex gap-3"><Check /><span>Cancel anytime</span></li>
            <li className="flex gap-3"><Check /><span>The calculator works forever, even without the plan</span></li>
          </ul>
        </div>

        <p className="mt-6 text-center text-sm text-ink/65">
          No payment today. The waitlist is free. Every Ganak is covered by our 1-year money-back or free-replacement guarantee.
        </p>
      </div>
    </section>
  );
}
