import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import financeImg from "@/src/assets/optimized/home/finance-billing-ca.webp";

export default function CAVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Accountant-Ready Books"
      title="Give Your CA Clean, Read-Only Access Without Sharing Passwords"
      description="Invite your accountant to export sales ledgers, purchase bills, GST summaries, and multi-sheet Excel reports directly—while keeping workshop settings and billing records safely protected."
      image={financeImg}
      alt="GarageSaarthi CA access portal showing read-only financial ledgers, GST billing exports, and accounting summaries"
      highlights={[
        "Dedicated read-only CA login with zero edit risk",
        "1-click Excel (.xlsx), CSV & Bulk Invoice ZIP exports",
        "Separate cash, bank & vendor purchase ledgers",
      ]}
      ctaLabel="Explore Finance & Reports"
      ctaHref="/features/reports/"
      bgClass={bgClass}
    />
  );
}
