import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import financeImg from "../../../assets/optimized/home/finance-billing-ca.webp";

export default function GFMVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Full Cash Flow Visibility"
      title="Know Your Workshop's Real Profit Every Single Day"
      description="Track daily collections, parts costs, staff payouts, and pending credit balances in one place so you always know exactly where every rupee goes."
      image={financeImg}
      alt="Garage finance management software tracking cash flow, expenses, and workshop profit"
      highlights={[
        "Monitor daily collections across cash, UPI & card",
        "Track credit advances, loans & pending dues",
        "Instant visibility into net workshop profit",
      ]}
      ctaLabel="See Finance UI Features"
      ctaHref="/features/finance/"
    />
  );
}
