import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import retentionImg from "../../../assets/optimized/home/customer-retention-whatsapp.webp";

export default function SRVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Automated Follow-Ups"
      title="Bring Customers Back Automatically on WhatsApp"
      description="Send timely oil change alerts, periodic service reminders, and insurance/PUC renewal messages directly to customer WhatsApp with complete delivery logs."
      image={retentionImg}
      alt="Automated WhatsApp vehicle service reminders and customer follow-up alerts"
      highlights={[
        "Automated service due & oil change WhatsApp alerts",
        "Insurance & PUC expiry renewal follow-up tracker",
        "Full sent reminder history for every vehicle",
      ]}
    />
  );
}
