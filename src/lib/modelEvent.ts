import type { ModelChoice } from "./validation";

/** Lets the pricing cards pre-select a model in the waitlist form. */
export const MODEL_EVENT = "ganak:select-model";

export function selectModel(model: ModelChoice) {
  window.dispatchEvent(new CustomEvent<ModelChoice>(MODEL_EVENT, { detail: model }));
}
