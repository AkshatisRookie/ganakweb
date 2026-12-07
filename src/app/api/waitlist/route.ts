import { validateWaitlist, type WaitlistEntry } from "@/lib/validation";

/*
 * POST /api/waitlist
 * Validates the entry on the server, then forwards it to a Google Apps Script
 * web app that appends a row to your Google Sheet.
 *
 * Secrets live ONLY in environment variables (Vercel → Project → Settings → Environment Variables):
 *   GOOGLE_SCRIPT_URL   – the Apps Script "Web app" URL
 *   WAITLIST_SECRET     – any long random string; the same value goes in the Apps Script
 * See docs/WAITLIST_SETUP.md.
 */

// Stop spreadsheet formula injection (cells starting with = + - @ are executed by Sheets).
const safeCell = (v: string) => (/^[=+\-@\t\r]/.test(v) ? `'${v}` : v);

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Spam traps: hidden "website" field filled, or form sent impossibly fast.
  // Pretend success so bots learn nothing.
  const elapsed = Number(body.t);
  if (body.website || (Number.isFinite(elapsed) && elapsed < 1500)) {
    return json({ ok: true });
  }

  const result = validateWaitlist(body);
  if (!result.ok) return json({ ok: false, errors: result.errors }, 422);

  const url = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.WAITLIST_SECRET;

  if (!url || !secret) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[waitlist] (dev, not saved — env vars missing)", result.data);
      return json({ ok: true, dev: true });
    }
    console.error("[waitlist] GOOGLE_SCRIPT_URL / WAITLIST_SECRET not configured");
    return json({ ok: false, error: "Waitlist is temporarily unavailable. Please try again later." }, 503);
  }

  const row: WaitlistEntry = {
    ...result.data,
    name: safeCell(result.data.name),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, ...row }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !out?.ok) throw new Error(out?.error || `Apps Script responded ${res.status}`);
    return json({ ok: true });
  } catch (err) {
    console.error("[waitlist] save failed:", err);
    return json({ ok: false, error: "Couldn't save right now. Please try again in a minute." }, 502);
  }
}
