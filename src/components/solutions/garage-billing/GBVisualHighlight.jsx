import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import billingInvoiceImg from "../../../assets/optimized/billing/garage-billing-invoice.webp";

export default function GBVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Zero Billing Errors"
      title="Speed Up Checkout & Stop Unbilled Spare Parts"
      description="Convert completed job cards and Regular or Insurance quotations into GST-compliant bills in one click, share instant PDF invoices on WhatsApp, and track UPI, card, and cash settlements cleanly."
      image={billingInvoiceImg}
      alt="Garage GST billing software converting job cards and quotations to invoices with UPI tracking"
      highlights={[
        "Regular & Insurance quotations with 1-click convert to invoice",
        "Auto-apply HSN/SAC codes & GST tax splits",
        "Track paid, partial & overdue customer balances",
      ]}
      ctaLabel="See Billing UI Features"
      ctaHref="/features/billing/"
    />
  );
}
