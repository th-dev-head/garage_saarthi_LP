import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import aiCopilotImg from "../../../assets/optimized/ai/ai-copilot-hero.webp";

export default function GEVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="ERP + AI Garage Copilot"
      title="Unified Workshop ERP Backed by Instant AI Insights"
      description="Connect job cards, spare parts, GST billing, staff payroll, and multi-branch operations—then query live business KPIs in plain language using GarageSaarthi AI."
      image={aiCopilotImg}
      alt="Garage ERP software with built-in AI Garage Copilot for live workshop analytics"
      highlights={[
        "All workshop departments on one database",
        "Ask live questions on dues, jobs & stock",
        "Built for single & multi-branch garages",
      ]}
      ctaLabel="Explore AI Garage Copilot"
      ctaHref="/features/ai/"
    />
  );
}
