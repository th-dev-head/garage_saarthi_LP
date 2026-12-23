import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import serviceTimelineImg from "@/src/assets/optimized/service-history/vehicle-service-timeline.webp";

export default function HistVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      badge="Chronological Timeline"
      title="Every Past Repair, Oil Change & Part Replaced in One Timeline"
      description="Pull up a vehicle's complete digital service history in 2 seconds using its registration plate or owner phone number. Review odometer readings, replaced parts, technician notes, and PDF invoices chronologically."
      image={serviceTimelineImg}
      alt="3D illustration of a vehicle service history timeline showing past oil changes, repairs, and maintenance milestone records"
      highlights={[
        "Search instantly by registration number or mobile",
        "Chronological odometer, parts & labour records",
        "One-click PDF service history sharing on WhatsApp",
      ]}
      ctaLabel="Explore Service History Solutions"
      ctaHref="/solutions/vehicle-service-history-software/"
      bgClass={bgClass}
    />
  );
}
