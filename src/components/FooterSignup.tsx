"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export function FooterSignup() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
          website: fd.get("website"),
          source: "footer",
          t: Date.now() - mountedAt.current,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.errors?.email || out.error || "Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (state === "done") {
    return <p className="rounded-xl bg-cream-2 px-4 py-3 text-sm text-ink" role="status">Thanks! You&apos;ll hear from us before launch.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="relative">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <div className="flex gap-2">
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-full border border-ink/15 bg-cream px-4 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-full bg-ink px-5 py-3 font-semibold text-cream transition hover:bg-ink-2 disabled:opacity-60"
        >
          {state === "sending" ? "…" : "Notify me"}
        </button>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
      {state === "error" && <p role="alert" className="mt-2 text-sm text-red-600">{msg}</p>}
    </form>
  );
}
