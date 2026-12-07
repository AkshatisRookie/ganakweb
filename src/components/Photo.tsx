import Image from "next/image";
import type { ReactNode } from "react";
import { wordmark } from "@/lib/fonts";

/*
 * Product photos (public/renders). Next/Image serves resized WebP/AVIF automatically.
 * LCD position on front.png, measured from the image: left 15.8%, top 16.2%, 68.8% × 9.9%.
 */

type Props = { className?: string; priority?: boolean; sizes?: string };

export function PhotoBack({ className = "", priority, sizes = "(min-width: 768px) 260px, 40vw" }: Props) {
  return (
    <Image
      src="/renders/back.png"
      alt="Back of the calculator, with the camera in the centre"
      width={375}
      height={675}
      priority={priority}
      sizes={sizes}
      className={`h-auto drop-shadow-[0_24px_30px_rgba(23,17,15,.28)] ${className}`}
    />
  );
}

export function PhotoFront({
  className = "",
  priority,
  sizes = "(min-width: 768px) 320px, 50vw",
  screen,
}: Props & { screen?: ReactNode }) {
  return (
    <div className={`@container relative ${className}`}>
      <Image
        src="/renders/front.png"
        alt="Front of the calculator"
        width={532}
        height={980}
        priority={priority}
        sizes={sizes}
        className="h-auto w-full drop-shadow-[0_24px_30px_rgba(23,17,15,.28)]"
      />
      {/* "ganak" printed on the body, left-aligned with the screen */}
      <span
        className={`${wordmark.className} pointer-events-none absolute text-[7.6cqw] leading-none tracking-[-0.035em]`}
        style={{
          left: "15.8%",
          top: "6%",
          color: "rgba(244,243,238,.88)",
          // faint pad-print emboss: dark edge above, soft light edge below
          textShadow: "0 -0.12cqw 0 rgba(0,0,0,.55), 0 0.14cqw 0 rgba(255,255,255,.16)",
        }}
        aria-hidden="true"
      >
        ganak
      </span>
      {screen && (
        <div
          className="absolute overflow-hidden rounded-[1.2cqw] bg-[#c9d3b8] font-mono text-[#1b2416]"
          style={{ left: "15.8%", top: "16.2%", width: "68.8%", height: "9.9%" }}
          aria-hidden="true"
        >
          {screen}
        </div>
      )}
    </div>
  );
}

/** Two-line text for the real LCD (top = small label, main = big line). */
export function Lcd({ top, main }: { top: string; main: string }) {
  return (
    <div className="flex h-full flex-col justify-center px-[3cqw] leading-tight">
      <div className="text-[3.6cqw] font-semibold tracking-wider opacity-70">{top}</div>
      <div className="truncate text-[5.6cqw] font-bold">{main}</div>
    </div>
  );
}
