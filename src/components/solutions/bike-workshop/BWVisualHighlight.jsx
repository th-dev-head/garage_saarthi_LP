import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import bikeWorkshopImg from "@/src/assets/optimized/bike-workshop/bike-workshop-bay.webp";

export default function BWVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Two-Wheeler Bay Control"
      title="Speed Up High-Volume Bike & Scooter Servicing"
      description="Create quick digital job cards for periodic bike services, oil changes, chain-sprocket replacements, and puncture jobs. Track fast-moving spare parts and share instant WhatsApp bills."
      image={bikeWorkshopImg}
      alt="3D illustration of a two-wheeler bike workshop lift ramp with digital job card, motor oil, and spare parts tracking"
      highlights={[
        "Fast 2-wheeler job cards with odometer & service notes",
        "Auto-track engine oil, filters, brake shoes & chain kits",
        "Automated WhatsApp service due reminders for repeat visits",
      ]}
      ctaLabel="Explore Job Card Features"
      ctaHref="/features/job-card-management/"
      bgClass={bgClass}
    />
  );
}
