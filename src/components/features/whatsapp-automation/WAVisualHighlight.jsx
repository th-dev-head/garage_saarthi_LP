import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import automationImg from "../../../assets/optimized/automation/whatsapp-workflow-automation.webp";

export default function WAVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="Automated Workshop Triggers"
      title="Automate Job Card Alerts, PDF Bills & Reminders on WhatsApp"
      description="Connect every repair milestone directly to customer WhatsApp—send intake receipts, ready-to-deliver alerts, UPI payment links, and periodic service reminders hands-free."
      image={automationImg}
      alt="Garage WhatsApp automation connecting job cards, invoices, and customer alerts"
      highlights={[
        "Auto intake, approval & delivery alerts",
        "Instant GST invoice PDF & UPI link sharing",
        "Service, insurance & PUC renewal reminders",
      ]}
    />
  );
}
