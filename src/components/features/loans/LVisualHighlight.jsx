import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import financeImg from "@/src/assets/optimized/home/finance-billing-ca.webp";

export default function LVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Loan & Capital Ledger"
      title="Track Equipment Loans, EMIs & Workshop Capital in One Place"
      description="Keep lift equipment loans, expansion financing, and owner capital entries linked directly to your cash and bank accounts. Never miss an EMI due date or lose track of repayments."
      image={financeImg}
      alt="Workshop loan and EMI tracker synced with garage cash and bank finance ledgers"
      highlights={[
        "Track active loans, principal & monthly EMI schedules",
        "Auto-credit cash or bank balance accounts cleanly",
        "Full payment history & balance transaction reversals",
        "Consolidated financial clarity for workshop owners",
      ]}
      ctaLabel="Explore Finance Management"
      ctaHref="/features/finance/"
      bgClass={bgClass}
    />
  );
}
