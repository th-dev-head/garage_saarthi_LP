import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import dashboardImg from "@/src/assets/optimized/dashboard/workshop-dashboard-overview.webp";

export default function CGVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Live Car Garage Control"
      title="Track Every Bay, Mechanic & Customer Bill From One Screen"
      description="Replace paper clipboards and WhatsApp chasing with a unified dashboard built for busy car garages. Know which cars are in repair, waiting for parts, or ready for delivery in seconds."
      image={dashboardImg}
      alt="Car garage software overview showing laptop and mobile dashboard for bay status, revenue, and vehicle tracking"
      highlights={[
        "Real-time car intake to delivery tracking",
        "Instant past service history by plate number",
        "Clear daily collections & pending dues summary",
        "Automated next-service reminders on WhatsApp",
      ]}
      ctaLabel="See Dashboard Features"
      ctaHref="/features/workshop-management-dashboard/"
      bgClass={bgClass}
    />
  );
}
