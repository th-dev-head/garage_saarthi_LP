import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import insuranceImg from "../../../assets/optimized/insurance/insurance-claim-workflow.webp";

export default function GICVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Faster Claim Settlements"
      title="Eliminate Delayed Payouts & Missing Insurance Paperwork"
      description="Submit cleaner, photo-backed estimates to surveyors and keep insurer receivables transparent so cashless jobs never stall your workshop cash flow."
      image={insuranceImg}
      alt="Garage insurance claim software speeding up cashless settlements and approvals"
      highlights={[
        "Zero lost claim photos or surveyor notes",
        "Clear tracking of pending insurer payouts",
        "Faster approval turnaround for bodyshops",
      ]}
      ctaLabel="See Insurance Claim Features"
      ctaHref="/features/insurance-management/"
    />
  );
}
