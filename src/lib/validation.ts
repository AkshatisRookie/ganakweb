/** Shared (client + server) waitlist validation. No dependencies, to keep the bundle tiny. */

export const MODEL_CHOICES = ["ganak", "ganak-pro"] as const;
export type ModelChoice = (typeof MODEL_CHOICES)[number];

export type WaitlistInput = {
  name?: string;
  email?: string;
  phone?: string;
  model?: string;
  source?: string;
};

export type WaitlistEntry = {
  name: string;
  email: string;
  phone: string;
  model: ModelChoice | "";
  source: "form" | "footer";
};

export type FieldErrors = Partial<Record<keyof WaitlistInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts "98765 43210", "+91-9876543210", "09876543210" → "9876543210" */
export function normalizeIndianPhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validateWaitlist(
  input: WaitlistInput,
): { ok: true; data: WaitlistEntry } | { ok: false; errors: FieldErrors } {
  const source = input.source === "footer" ? "footer" : "form";
  const errors: FieldErrors = {};
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const email = s(input.email).toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Please enter a valid email.";

  if (source === "footer") {
    return Object.keys(errors).length
      ? { ok: false, errors }
      : { ok: true, data: { name: "", email, phone: "", model: "", source } };
  }

  const name = s(input.name);
  if (name.length < 2 || name.length > 80) errors.name = "Please enter your name.";

  const phone = normalizeIndianPhone(s(input.phone));
  if (!phone) errors.phone = "Enter a 10-digit Indian mobile number.";


  const model = s(input.model) as ModelChoice;
  if (!MODEL_CHOICES.includes(model)) errors.model = "Pick a model.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, phone: phone!, model, source } };
}
