"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MODEL_EVENT } from "@/lib/modelEvent";
import { setWaitlistedName, useWaitlistedName } from "@/lib/clientStore";
import { validateWaitlist, type FieldErrors, type ModelChoice } from "@/lib/validation";

const MODEL_OPTIONS: { value: ModelChoice; label: string; sub: string }[] = [
  { value: "ganak", label: "Ganak", sub: "₹4,999" },
  { value: "ganak-pro", label: "Ganak Pro", sub: "₹6,999 · colour" },
];

type Status = "idle" | "sending" | "done" | "error";

const input =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink/35 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/15 aria-[invalid=true]:border-red-500";

export function WaitlistForm() {
  const [model, setModel] = useState<ModelChoice | "">("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const savedName = useWaitlistedName();
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
    const onModel = (e: Event) => setModel((e as CustomEvent<ModelChoice>).detail);
    window.addEventListener(MODEL_EVENT, onModel);
    return () => window.removeEventListener(MODEL_EVENT, onModel);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      model,
      source: "form",
      website: String(fd.get("website") ?? ""), // honeypot
      t: Date.now() - mountedAt.current,
    };

    const check = validateWaitlist(payload);
    if (!check.ok) {
      setErrors(check.errors);
      const first = Object.keys(check.errors)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus?.();
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) {
        if (out.errors) setErrors(out.errors);
        throw new Error(out.error || "Something went wrong. Please try again.");
      }
      setWaitlistedName(check.data.name.split(" ")[0]);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  // Returning visitors who already signed up see the success card straight away.
  if (status === "done" || (savedName !== null && status === "idle"))
    return (
      <Success
        name={savedName ?? ""}
        onReset={() => {
          setWaitlistedName(null);
          setStatus("idle");
        }}
      />
    );

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Your name</label>
        <input id="name" name="name" autoComplete="name" className={input}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        {err("name")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className={input}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Mobile</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/65">+91</span>
            <input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" className={`${input} pl-14`}
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
          </div>
          {err("phone")}
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Model</legend>
        <div className="grid grid-cols-2 gap-2">
          {MODEL_OPTIONS.map((o) => (
            <label
              key={o.value}
              className={`cursor-pointer rounded-xl border px-2 py-3 text-center transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-violet/25 ${
                model === o.value ? "border-violet bg-violet text-cream" : "border-ink/15 bg-white hover:border-ink/35"
              }`}
            >
              <input type="radio" name="model" value={o.value} checked={model === o.value} onChange={() => setModel(o.value)} className="sr-only" />
              <span className="block text-sm font-bold">{o.label}</span>
              <span className={`block text-[0.7rem] ${model === o.value ? "text-cream/75" : "text-ink/65"}`}>{o.sub}</span>
            </label>
          ))}
        </div>
        {err("model")}
      </fieldset>

      {/* Honeypot — hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-ink px-6 py-4 text-lg font-bold text-cream transition hover:bg-ink-2 active:scale-[.98] disabled:opacity-60"
      >
        {status === "sending" ? "Saving your spot…" : "Join the waitlist"}
      </button>

      {status === "error" && (
        <p role="alert" className="text-center text-sm text-red-600">{message}</p>
      )}

      <p className="text-center text-xs leading-relaxed text-ink/65">
        Free to join · 1-year money-back or free replacement. We&apos;ll only contact you about Ganak.{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy</Link>
      </p>
    </form>
  );
}

function Success({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <div className="py-6 text-center" role="status">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-violet text-3xl text-cream">✓</div>
      <h3 className="mt-5 text-2xl font-bold">
        You&apos;re on the list{name ? `, ${name}` : ""}.
      </h3>
      <p className="mx-auto mt-2 max-w-sm text-ink/70">We&apos;ll email you when orders open.</p>
      <button onClick={onReset} className="mt-6 text-sm text-ink/65 underline underline-offset-2 hover:text-ink">
        Add another person
      </button>
    </div>
  );
}
