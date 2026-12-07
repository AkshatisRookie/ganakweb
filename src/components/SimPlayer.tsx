"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { A4Sheet, QUESTIONS } from "./A4Sheet";
import { Lcd, PhotoBack, PhotoFront } from "./Photo";

/*
 * A short, video-style simulation of how Ganak works (no video file: plain HTML/CSS driven by a timer,
 * so it's tiny and crisp on any screen). Plays once when scrolled into view, pauses when out of view.
 */

const TOTAL = 16000;
const CHAPTERS = [
  { label: "Point", start: 0, caption: "Hold Ganak about 30 cm above the page." },
  { label: "Scan", start: 4000, caption: "It reads every question at once." },
  { label: "Pick", start: 8000, caption: "Enter the question number." },
  { label: "Learn", start: 11500, caption: "Follow the solution, step by step." },
];
const STEPS = ["m² − 3m + 2 = 0", "m = 1,  m = 2", "y = c₁eˣ + c₂e²ˣ"];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (x: number) => 1 - Math.pow(1 - x, 3);

type Step = { n: string; title: string; body: string };

export function SimPlayer({ steps }: { steps: Step[] }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const userPaused = useRef(false);
  const last = useRef(0);
  const tRef = useRef(0);

  // timer (≈30 fps is plenty and kind to cheap phones)
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last.current < 33) return;
      last.current = now;
      tRef.current = (tRef.current + (now - prev)) % TOTAL; // loop forever
      prev = now;
      setT(tRef.current);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // autoplay once when half visible; pause when scrolled away
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        // play whenever on screen (pausing off-screen saves battery on phones)
        if (e.isIntersecting && !reduce && !userPaused.current) setPlaying(true);
        else if (!e.isIntersecting) setPlaying(false);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const seek = useCallback((ms: number) => {
    started.current = true;
    userPaused.current = false;
    tRef.current = ms;
    setT(ms);
    setPlaying(true);
  }, []);

  const toggle = () => {
    started.current = true;
    userPaused.current = playing; // remember a manual pause
    setPlaying(!playing);
  };

  const chapter = CHAPTERS.reduce((acc, c, i) => (t >= c.start ? i : acc), 0);
  const activeStep = chapter < 2 ? 0 : chapter === 2 ? 1 : 2;

  // ── scene values ──
  const backIn = ease(prog(t, 200, 1800)); // device back lowers over the page
  const frameIn = prog(t, 1800, 2400); // dashed scan frame
  const scan = prog(t, 4300, 6800); // scan line sweep 0→1
  const found = prog(t, 6900, 7300); // "5 questions found"
  const toFront = ease(prog(t, 8000, 8900)); // page out, device front in
  const tapAt = 9400;
  const picked = t >= tapAt;
  const learning = t >= 11500;
  const stepsShown = learning ? Math.min(3, 1 + Math.floor((t - 11800) / 1200)) : 0;

  const screen = learning ? (
    <Lcd top={`Q3 · STEP ${Math.max(1, stepsShown)}/3`} main={STEPS[Math.max(0, stepsShown - 1)]} />
  ) : (
    <div className="flex h-full items-center gap-[2cqw] px-[3cqw] text-[5cqw] font-bold">
      <span className="text-[3.6cqw] font-semibold tracking-wider opacity-70">PICK Q</span>
      {["1", "2", "3", "4", "5"].map((q) => (
        <span key={q} className={`rounded-[1cqw] px-[1.2cqw] transition-colors ${q === "3" && picked ? "bg-[#1b2416] text-[#c9d3b8]" : ""}`}>
          {q}
        </span>
      ))}
    </div>
  );

  return (
    <div>
      {/* ── the "video" ── */}
      <div
        ref={frame}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[radial-gradient(120%_90%_at_50%_30%,#3a2a2e_0%,#17110f_70%)] ring-1 ring-white/10 sm:aspect-video"
        style={{ containerType: "size" }}
      >
        <span className="absolute left-4 top-4 z-20 rounded-full bg-black/35 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cream/90">
          Simulation
        </span>

        {/* A4 question sheet */}
        <A4Sheet
          className="absolute left-1/2 top-[44%] w-[46cqmin]"
          style={{ opacity: 1 - toFront, transform: `translate(-50%,-50%) scale(${1 - toFront * 0.15}) rotate(-1.5deg)` }}
          lit={Math.floor(scan * QUESTIONS.length + 0.4)}
          picked={t >= 8000 ? 2 : undefined}
        >
          {/* scan frame + sweep */}
          <div className="absolute inset-[3%] border-2 border-dashed border-violet" style={{ opacity: frameIn }} />
          {scan > 0 && scan < 1 && (
            <div className="absolute inset-x-[4%] h-[0.5%] rounded-full bg-violet shadow-[0_0_12px_#7c3aed]" style={{ top: `${6 + scan * 86}%` }} />
          )}
        </A4Sheet>

        {/* device back, hovering over the page */}
        <div
          className="absolute left-[calc(50%+19cqmin)] top-[9%] w-[19cqmin]"
          style={{
            opacity: backIn * (1 - toFront),
            transform: `translateY(${(1 - backIn) * -40}cqmin) rotate(8deg)`,
          }}
          aria-hidden="true"
        >
          <PhotoBack sizes="200px" className="w-full" />
        </div>
        {/* distance marker */}
        <div
          className="absolute left-[calc(50%-34cqmin)] top-[12%] flex h-[14cqmin] flex-col items-center"
          style={{ opacity: frameIn * (1 - prog(t, 4000, 4400)) }}
          aria-hidden="true"
        >
          <span className="h-px w-[2cqmin] bg-cream/70" />
          <span className="w-px flex-1 bg-cream/50" />
          <span className="h-px w-[2cqmin] bg-cream/70" />
          <span className="absolute left-[2.4cqmin] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-cream px-[1.6cqmin] py-[0.6cqmin] text-[2.6cqmin] font-bold text-ink">
            ≈ 30 cm
          </span>
        </div>

        {/* "found" chip */}
        <div
          className="absolute left-1/2 top-[13%] -translate-x-1/2 whitespace-nowrap rounded-full bg-violet px-[2.6cqmin] py-[1cqmin] text-[2.8cqmin] font-semibold text-cream"
          style={{ opacity: found * (1 - toFront), transform: `translate(-50%, ${(1 - found) * 2}cqmin)` }}
          aria-hidden="true"
        >
          ✓ 5 questions found
        </div>

        {/* device front */}
        <div
          className="absolute left-1/2 top-[44%] w-[34cqmin]"
          style={{
            opacity: toFront,
            transform: `translate(-50%, calc(-50% + ${(1 - toFront) * 12}cqmin))`,
          }}
          aria-hidden="true"
        >
          <PhotoFront sizes="300px" screen={screen} />
        </div>

        {/* caption */}
        <p
          aria-live="polite"
          className="absolute inset-x-0 bottom-[15%] z-10 px-6 text-center text-[clamp(0.85rem,3.6cqmin,1.35rem)] font-semibold text-cream [text-shadow:0_2px_10px_rgba(0,0,0,.6)] sm:bottom-[16%]"
        >
          {CHAPTERS[chapter].caption}
        </p>

        {/* controls */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-8">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-ink transition hover:bg-white active:scale-95"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
            )}
          </button>
          <div className="flex flex-1 gap-1.5">
            {CHAPTERS.map((c, i) => {
              const end = CHAPTERS[i + 1]?.start ?? TOTAL;
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => seek(c.start)}
                  className="group flex-1 text-left"
                  aria-label={`Jump to ${c.label}`}
                >
                  <span className="block h-1 overflow-hidden rounded-full bg-cream/25">
                    <span className="block h-full rounded-full bg-yellow" style={{ width: `${prog(t, c.start, end) * 100}%` }} />
                  </span>
                  <span className={`mt-1 hidden text-[0.68rem] font-semibold uppercase tracking-wider sm:block ${i === chapter ? "text-cream" : "text-cream/60 group-hover:text-cream/80"}`}>
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── steps, synced with the simulation ── */}
      <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-5">
        {steps.map((st, i) => (
          <li key={st.n}>
            <button
              type="button"
              onClick={() => seek(CHAPTERS[i === 0 ? 0 : i === 1 ? 2 : 3].start)}
              className={`flex w-full items-start gap-4 rounded-3xl p-6 text-left ring-1 transition md:block ${
                i === activeStep && t > 0 ? "bg-cream ring-2 ring-ink" : "bg-cream-2 ring-ink/5 hover:ring-ink/20"
              }`}
            >
              <span className="text-4xl font-light tracking-tight text-violet md:text-5xl">{st.n}</span>
              <span className="block md:mt-5">
                <span className="block text-xl font-bold md:text-2xl">{st.title}</span>
                <span className="mt-1 block text-ink/70">{st.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
