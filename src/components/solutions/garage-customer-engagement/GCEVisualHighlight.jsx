import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import retentionImg from "@/src/assets/optimized/home/customer-retention-whatsapp.webp";

export default function GCEVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Repeat Visits on Autopilot"
      title="Keep Customers Coming Back With Timely WhatsApp Updates"
      description="Send live repair status updates, photo-backed estimates, and automated service-due reminders so vehicle owners trust your workshop and return for every periodic maintenance cycle."
      image={retentionImg}
      alt="Garage customer engagement workflow sending WhatsApp repair updates and automated service reminders"
      highlights={[
        "Live WhatsApp job updates & digital PDF estimates",
        "Automated periodic service & follow-up reminders",
        "Higher trust, fewer billing calls & more repeat visits",
      ]}
      ctaLabel="Explore Service Reminders"
      ctaHref="/features/service-reminders/"
      bgClass={bgClass}
    />
  );
}
