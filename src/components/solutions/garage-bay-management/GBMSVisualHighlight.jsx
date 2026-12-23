import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import bayLiveBoardImg from "../../../assets/optimized/bay-management/bay-live-board.webp";

export default function GBMSVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Higher Bay Utilization"
      title="Service More Vehicles Every Day Without Expanding Space"
      description="Spot idle hydraulic lifts and stalled jobs waiting for parts in real time. Better bay scheduling increases daily vehicle throughput and workshop revenue."
      image={bayLiveBoardImg}
      alt="Garage bay management software helping workshops boost daily lift utilization"
      highlights={[
        "Cut vehicle wait times between repair stages",
        "Track occupied, free & parts-pending bays live",
        "Assign the right mechanic to every open bay",
      ]}
      ctaLabel="Explore Bay UI & Statuses"
      ctaHref="/features/bay-management/"
    />
  );
}
