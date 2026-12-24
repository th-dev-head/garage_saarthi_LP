import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import detailingImg from "@/src/assets/optimized/car-detailing/car-detailing-bay.webp";

export default function CDVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      badge="Detailing & PPF Studio Flow"
      title="Deliver Spotless Ceramic Coating, PPF & Detailing Jobs on Schedule"
      description="Capture before-and-after inspection photos, manage multi-day detailing packages, track coating consumables, and share automated WhatsApp maintenance reminders for repeat annual top-ups."
      image={detailingImg}
      alt="3D illustration of a car detailing and PPF studio bay with ceramic coating protection waves, polisher, and digital checklist"
      highlights={[
        "Before/after photo proof & package job cards",
        "Consumables & coating stock tracking per bay",
        "Automated warranty & annual top-up reminders",
      ]}
      ctaLabel="Explore Vehicle Inspection"
      ctaHref="/features/vehicle-inspection/"
      bgClass={bgClass}
    />
  );
}
