import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { nav } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 text-ink">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="Ganak home">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm font-medium text-ink/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-violet">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#waitlist"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream transition hover:bg-ink-2 active:scale-95"
          >
            Join waitlist
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
