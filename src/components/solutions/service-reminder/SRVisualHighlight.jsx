import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import retentionImg from "../../../assets/optimized/home/customer-retention-whatsapp.webp";

export default function SRVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Repeat Workshop Bookings"
      title="Turn One-Time Repairs Into Loyal Repeat Customers"
      description="Automate oil change alerts, periodic service follow-ups, and insurance/PUC renewal reminders on WhatsApp so customers return to your garage right on schedule."
      image={retentionImg}
      alt="Service reminder software bringing repeat workshop bookings via automated WhatsApp alerts"
      highlights={[
        "Increase repeat service visits automatically",
        "Zero missed insurance or PUC renewal dates",
        "Complete sent reminder log for every vehicle",
      ]}
      ctaLabel="See Service Reminder Features"
      ctaHref="/features/service-reminders/"
    />
  );
}
