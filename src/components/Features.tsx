import { FeatureBlock } from "./FeatureBlock";
import { ScanVisual } from "./visuals/ScanVisual";
import { GraphVisual } from "./visuals/GraphVisual";
import { StepsVisual } from "./visuals/ScreenVisuals";

export function Features() {
  return (
    <section id="calculator" aria-label="The calculator" className="bg-cream">
      <div className="container-x pt-6 md:pt-10">
        <FeatureBlock
          numeral="I"
          eyebrow="Autofocus camera"
          line1="Point at the page."
          line2="All of it."
          visual={<ScanVisual />}
        >
          Its autofocus camera reads every question on the page from about 30 cm away, in one shot. Nothing to type.
        </FeatureBlock>

        <FeatureBlock
          numeral="II"
          eyebrow="The steps"
          line1="Pick a number."
          line2="See every step."
          visual={<StepsVisual />}
          reverse
        >
          Choose the question you&apos;re stuck on. Ganak solves it one line at a time, so you learn the
          method, not just the answer.
        </FeatureBlock>

        <FeatureBlock
          numeral="III"
          eyebrow="The screen"
          line1="Graphs and integrals."
          line2="Right there."
          visual={<GraphVisual />}
        >
          Curves, shaded areas and answers, drawn on the calculator itself.
        </FeatureBlock>
      </div>
    </section>
  );
}
