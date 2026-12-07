import { PhotoFront } from "../Photo";

// y = sin x on [0, 2π] drawn into the wide LCD strip (viewBox 200×52, axis at y=26)
const pts = Array.from({ length: 61 }, (_, i) => {
  const t = (i / 60) * 2 * Math.PI;
  return [6 + (t / (2 * Math.PI)) * 120, 26 - Math.sin(t) * 19] as const;
});
const curve = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const area = `M6 26 ${pts.slice(0, 31).map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")} L66 26 Z`;

/** Feature III — Pro colour screen with a plotted curve and shaded integral. */
export function GraphVisual() {
  const screen = (
    <div className="h-full bg-[#14100e]">
      <svg viewBox="0 0 200 52" className="h-full w-full" aria-hidden="true">
        <line x1="6" x2="128" y1="26" y2="26" stroke="#fff" strokeOpacity=".35" />
        <path d={area} fill="#ffd43b" fillOpacity=".4" />
        <path d={curve} fill="none" stroke="#c4a5ff" strokeWidth="2.4" strokeLinecap="round" className="draw-on" />
        <text x="136" y="22" fontSize="11" fill="#ffd43b" fontFamily="monospace">∫ sin x</text>
        <text x="136" y="38" fontSize="12" fill="#fff" fontFamily="monospace" fontWeight="700">0→π = 2</text>
      </svg>
    </div>
  );

  return (
    <div className="relative mx-auto flex w-full max-w-md justify-center">
      <div aria-hidden="true" className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.22),transparent)]" />
      <PhotoFront className="relative w-[58%] max-w-[17rem] -rotate-[4deg]" screen={screen} />
      <span className="absolute bottom-[12%] right-0 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-cream shadow-lg md:right-2">
        Ganak Pro · colour screen
      </span>
    </div>
  );
}
