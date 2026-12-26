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
      description="Connect key repair milestones directly to customer WhatsApp—send intake receipts, ready-to-deliver updates, PDF invoices, and periodic service reminders."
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
