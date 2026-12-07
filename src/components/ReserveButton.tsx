"use client";

import type { ReactNode } from "react";
import { selectModel } from "@/lib/modelEvent";
import type { ModelChoice } from "@/lib/validation";

/** Scrolls to the waitlist (plain anchor, works without JS) and pre-selects the model. */
export function ReserveButton({ model, className, children }: { model: ModelChoice; className: string; children: ReactNode }) {
  return (
    <a href="#waitlist" onClick={() => selectModel(model)} className={className}>
      {children}
    </a>
  );
}
