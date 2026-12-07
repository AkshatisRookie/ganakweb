import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "./Logo";
import { FooterSignup } from "./FooterSignup";
import { site } from "@/lib/site";

/** Cached at build time (Next 16 Cache Components), refreshed on later rebuilds. */
async function Year() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const help = [
    { href: "/#faq", label: "FAQ" },
    { href: "/#how", label: "How it works" },
    ...(site.contactEmail ? [{ href: `mailto:${site.contactEmail}`, label: "Contact" }] : []),
    { href: "/privacy", label: "Privacy" },
  ];
  const company = [
    { href: "/#pricing", label: "Pricing" },
    { href: "/#waitlist", label: "Join the waitlist" },
    { href: "/#try", label: "Simulator" },
  ];

  return (
    <footer className="border-t border-ink/10 bg-cream pb-10 text-ink">
      <div className="container-x grid gap-12 pt-16 md:grid-cols-[1.3fr_1fr_1fr_1.5fr] md:gap-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-ink/65">{site.tagline}</p>
        </div>

        <nav aria-label="Help">
          <h2 className="eyebrow text-ink/60">Help</h2>
          <ul className="mt-4 space-y-3">
            {help.map((l) => (
              <li key={l.label}>
                {l.href.startsWith("mailto:") ? (
                  <a href={l.href} className="text-ink/80 hover:text-violet">{l.label}</a>
                ) : (
                  <Link href={l.href} className="text-ink/80 hover:text-violet">{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="eyebrow text-ink/60">Company</h2>
          <ul className="mt-4 space-y-3">
            {company.map((l) => (
              <li key={l.label}><Link href={l.href} className="text-ink/80 hover:text-violet">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-ink/60">Updates</h2>
          <p className="mt-4 mb-3 text-sm text-ink/65">One email at launch.</p>
          <FooterSignup />
        </div>
      </div>

      <div className="container-x mt-14 flex flex-col gap-2 border-t border-ink/10 pt-6 text-sm text-ink/65 md:flex-row md:justify-between">
        <p>© <Year /> Ganak. All rights reserved.</p>
        <p>1-year money-back or free-replacement guarantee</p>
      </div>
    </footer>
  );
}
