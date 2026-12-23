import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import financeImg from "../../../assets/optimized/home/finance-billing-ca.webp";

export default function FVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Cash Flow & Audit Control"
      title="Track Every Rupee of Income, Expenses & Pending Dues"
      description="Replace scattered cashbooks with live income/expense ledgers, vendor bill tracking, payment mode splits, and audit-ready summaries for your CA."
      image={financeImg}
      alt="Garage finance management dashboard tracking income, expenses, and CA-ready reports"
      highlights={[
        "Daily cash, UPI & card settlement logs",
        "Categorized workshop expense tracking",
        "Customer dues & vendor payables ledger",
        "Exportable reports ready for your CA",
      ]}
    />
  );
}
