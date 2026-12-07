import { A4Sheet } from "../A4Sheet";
import { PhotoBack } from "../Photo";

/** Feature I — device held ~30 cm above a printed A4 question sheet. */
export function ScanVisual() {
  return (
    <div className="relative mx-auto aspect-[1/1.05] w-full max-w-md" aria-hidden="true">
      <A4Sheet className="absolute bottom-0 left-0 w-[66%] -rotate-[2deg]">
        <div className="absolute inset-[3%] border-2 border-dashed border-violet/70" />
      </A4Sheet>

      {/* device, camera-down above the sheet */}
      <PhotoBack sizes="140px" className="absolute right-[4%] top-0 w-[27%] rotate-[8deg]" />

      {/* distance marker */}
      <div className="absolute right-[14%] top-[44%] flex h-[24%] flex-col items-center">
        <span className="h-px w-3 bg-ink/50" />
        <span className="w-px flex-1 bg-ink/40" />
        <span className="h-px w-3 bg-ink/50" />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-cream">
          ≈ 30 cm
        </span>
      </div>
    </div>
  );
}
