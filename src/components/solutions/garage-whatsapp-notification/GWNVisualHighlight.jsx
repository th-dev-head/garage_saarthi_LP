import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import automationImg from "../../../assets/optimized/automation/whatsapp-workflow-automation.webp";

export default function GWNVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Instant Customer Updates"
      title="Keep Customers Informed Automatically Without Phone Calls"
      description="Send booking confirmations, job card estimates, delivery-ready pings, and GST invoice PDFs with UPI links directly on WhatsApp from one connected workflow."
      image={automationImg}
      alt="Garage WhatsApp notification software automating booking, estimate, and invoice alerts"
      highlights={[
        "Instant job card & estimate links",
        "PDF GST invoices with UPI payment QR",
        "Automated ready-for-delivery alerts",
        "Birthday & festival greeting offers",
      ]}
      ctaLabel="See WhatsApp Automation"
      ctaHref="/features/automation/"
    />
  );
}
