import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import inspectionImg from "../../../assets/optimized/vehicle-inspection/vehicle-inspection-checklist.webp";

export default function VIVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Multi-Point Checklists"
      title="Photo-Backed Vehicle Inspections Built for Trust"
      description="Capture dents, scratches, tire wear, lights, brakes, and engine notes on a tablet or phone during intake—attach timestamped photos to eliminate delivery disputes."
      image={inspectionImg}
      alt="Digital multi-point vehicle inspection checklist with photo capture for garages"
      highlights={[
        "Multi-point checklists for cars, bikes & EVs",
        "Timestamped photo & damage notes at intake",
        "Instant WhatsApp inspection summary approval",
      ]}
    />
  );
}
