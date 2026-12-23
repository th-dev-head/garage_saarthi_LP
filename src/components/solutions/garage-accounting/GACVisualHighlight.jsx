import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import financeImg from "../../../assets/optimized/home/finance-billing-ca.webp";

export default function GACVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Audit-Ready Books"
      title="Keep Workshop Accounts Clean & Ready for Your CA"
      description="Automatically sync sales invoices, vendor purchases, daily expenses, and tax summaries—give your chartered accountant organized exports without chasing paper bills."
      image={financeImg}
      alt="Garage accounting software preparing GST ledgers and CA-ready financial reports"
      highlights={[
        "Consolidated GST sales & purchase ledgers",
        "Daily expense categorization & receipts",
        "Pending customer dues & vendor payables",
        "One-click exports for tax filing & audits",
      ]}
      ctaLabel="Explore CA Access Features"
      ctaHref="/features/ca-access/"
    />
  );
}
