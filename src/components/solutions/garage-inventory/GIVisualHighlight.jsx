import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import aiPartsFinderImg from "../../../assets/optimized/ai/ai-parts-finder.webp";

export default function GIVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="Cut Dead Stock & Delays"
      title="Find the Right Spare Part Faster & Stop Stockouts"
      description="Combine godown-to-shop stock control with AI Spare Parts Lookup by photo or vehicle Make/Model so technicians never wait on missing or misidentified parts."
      image={aiPartsFinderImg}
      alt="Garage inventory software with AI spare parts finder preventing stockouts and delays"
      highlights={[
        "Prevent emergency parts runs & lost jobs",
        "Automatic reorder alerts before stock hits zero",
        "Instant AI lookup by part photo or Make/Model",
      ]}
      ctaLabel="Explore AI Parts Finder"
      ctaHref="/features/ai/"
    />
  );
}
