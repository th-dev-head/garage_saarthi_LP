import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import insuranceImg from "../../../assets/optimized/insurance/insurance-claim-workflow.webp";

export default function IMVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Cashless Claim & Policy Tracking"
      title="Track Every Policy, Surveyor Approval & Claim Payout"
      description="Save Insurance Company Name, Current & Previous Policy Numbers on every vehicle profile. Manage damage photos, insurance quotations, surveyor estimates, and split customer-vs-insurer billing inside one workflow."
      image={insuranceImg}
      alt="Garage insurance claim tracking workflow with policy numbers, damage photos, and surveyor approval documents"
      highlights={[
        "Insurance Company, Current & Previous Policy No. on vehicles",
        "Insurance Quotations with 1-click convert to invoice",
        "Split insurer vs customer billing & damage photo vault",
        "Complete cashless settlement & Bulk ZIP invoice export",
      ]}
    />
  );
}
