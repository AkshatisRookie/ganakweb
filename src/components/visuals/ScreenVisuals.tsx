import { Lcd, PhotoFront } from "../Photo";

/** Feature II: the solution shown on the calculator's screen. */
export function StepsVisual() {
  return (
    <PhotoFront
      className="mx-auto w-[62%] max-w-[18rem]"
      screen={<Lcd top="Q3 · STEP 3/3" main="y = c₁eˣ + c₂e²ˣ" />}
    />
  );
}
