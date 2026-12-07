import { wordmark } from "@/lib/fonts";

type Props = { className?: string; tone?: "light" | "dark" };

/** Ganak wordmark: text only, no icon. */
export function Logo({ className = "", tone = "dark" }: Props) {
  const color = tone === "light" ? "text-cream" : "text-ink";
  return (
    <span className={`${wordmark.className} text-2xl leading-none tracking-[-0.04em] ${color} ${className}`}>
      ganak
    </span>
  );
}
