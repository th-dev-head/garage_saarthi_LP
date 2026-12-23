import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import serviceTimelineImg from "@/src/assets/optimized/service-history/vehicle-service-timeline.webp";

export default function VSHVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="Trusted Workshop Records"
      title="Build Instant Customer Trust with Digital Service Records"
      description="Eliminate disputes over previous repairs and repeat complaints. GarageSaarthi automatically attaches every closed job card, invoice, and replaced spare part to the vehicle's permanent cloud timeline."
      image={serviceTimelineImg}
      alt="Digital vehicle service history timeline connecting a car to verified workshop repair and maintenance logs"
      highlights={[
        "Automatic history logging from every closed job card",
        "Transparent repair proof for warranty & insurance claims",
        "Boost resale value with verified workshop service logs",
      ]}
      ctaLabel="See Service History Feature"
      ctaHref="/features/service-history/"
      bgClass={bgClass}
    />
  );
}
