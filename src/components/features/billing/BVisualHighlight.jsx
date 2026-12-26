import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import billingInvoiceImg from "../../../assets/optimized/billing/garage-billing-invoice.webp";

export default function BVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Global & GST-Ready Billing"
      title="Faster Invoicing, Exact Decimal Control & Bulk Exports"
      description="Convert job cards and quotations into country-aware invoices (GSTIN, VAT/TRN, EIN, ABN, BN & IBAN/SWIFT/IFSC) with Auto Round-Off ON/OFF control, 8 invoice themes, Bulk Invoice ZIP downloads, and 3-decimal currency support (OMR, BHD, KWD)."
      image={billingInvoiceImg}
      alt="Garage GST and international billing software with auto round-off toggle, bulk invoice ZIP download, and country-wise PDF formats"
      highlights={[
        "Auto Round-Off ON/OFF toggle & exact decimal totals",
        "8 invoice themes & Bulk Invoice ZIP (month-wise folders)",
        "Country-wise bank & tax PDFs (GST, VAT/TRN, IBAN, SWIFT)",
        "Show Default Terms & Conditions ON/OFF toggle",
      ]}
    />
  );
}
