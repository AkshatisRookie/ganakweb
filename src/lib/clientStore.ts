"use client";

import { useSyncExternalStore } from "react";

/*
 * Tiny browser-only stores read via useSyncExternalStore.
 * Server render gets `null`, so prerendered HTML is stable and hydration never mismatches.
 */

// ── "Already on the waitlist" memory (localStorage) ──
const KEY = "ganak_waitlisted";
const EVT = "ganak:storage";

function subscribeStored(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVT, cb);
  };
}
function readStored() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
export function useWaitlistedName() {
  return useSyncExternalStore(subscribeStored, readStored, () => null);
}
export function setWaitlistedName(name: string | null) {
  try {
    if (name === null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, name);
  } catch {}
  window.dispatchEvent(new Event(EVT));
}
