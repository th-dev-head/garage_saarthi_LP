import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import jobCardImg from "../../../assets/optimized/job-card/job-card-workflow.webp";

export default function GJCVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Faster Floor Turnaround"
      title="Eliminate Paper Job Card Delays & Lost Work Orders"
      description="Give service advisors and mechanics a single digital work order from vehicle intake to billing—reduce repair turnaround time and stop unbilled parts leakage."
      image={jobCardImg}
      alt="Garage job card software workflow eliminating paper delays and lost work orders"
      highlights={[
        "Zero lost or torn paper job sheets",
        "Clear mechanic ownership & bay status",
        "Every spare part auto-linked to the bill",
        "Ready-to-deliver alerts via WhatsApp",
      ]}
      ctaLabel="See Job Card UI Features"
      ctaHref="/features/job-card-management/"
    />
  );
}
