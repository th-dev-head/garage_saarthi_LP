import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import aiPartsFinderImg from "../../../assets/optimized/ai/ai-parts-finder.webp";

export default function IVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="Smart Parts & Stock Control"
      title="Real-Time Inventory + AI Spare Parts Lookup"
      description="Manage Multi-Godown stock with flexible Job Card fetch modes (shop only, shop then godown, or manual select), add items fast with Optional Fields or 1-Click Duplicate Item, and protect supplier rates with staff permissions."
      image={aiPartsFinderImg}
      alt="Multi-godown spare parts inventory with AI photo lookup, quick duplicate item, and staff permission controls"
      highlights={[
        "Multi-Godown Master & Job Card stock fetch modes",
        "Optional fields toggle & 1-click Copy / Duplicate Item",
        "Hide Supplier Details & Min 4 Item Images staff toggles",
      ]}
      ctaLabel="Try AI Parts Finder"
      ctaHref="/features/ai/"
    />
  );
}
