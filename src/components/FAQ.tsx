import { models, site } from "@/lib/site";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is there a subscription?",
    a: `The AI is free for ${models.ganak.freeAiMonths} months with Ganak and ${models["ganak-pro"].freeAiMonths} months with Ganak Pro. After that it's ${site.aiMonthlyPrice}/month via UPI AutoPay, and you can cancel anytime. Without the plan, Ganak still works forever as a scientific calculator.`,
  },
  {
    q: "What if it stops working?",
    a: site.guarantee.full,
  },
  {
    q: "Does it work offline?",
    a: "The scientific calculator does, always. Scanning and step-by-step solutions use our AI, so they need an internet connection.",
  },
  {
    q: "When can I get one?",
    a: `We're launching in ${site.launchYear}. Waitlist members hear first.`,
  },
];

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream">
      <div className="container-x grid gap-10 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
        <div>
          <p className="eyebrow text-violet-ink">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-4xl font-bold leading-[1.16] tracking-[-0.035em] md:text-5xl">
            Fair
            <br />
            <em className="hl font-semibold">questions.</em>
          </h2>
          {site.contactEmail && (
            <p className="mt-4 text-ink/70">
              Anything else?{" "}
              <a href={`mailto:${site.contactEmail}`} className="font-semibold text-violet underline underline-offset-4">
                Write to us
              </a>
            </p>
          )}
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {FAQS.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold">
                {f.q}
                <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink/5 text-xl transition-transform group-open:bg-yellow" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-12 leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
