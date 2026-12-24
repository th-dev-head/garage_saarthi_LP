import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import inspectionImg from "@/src/assets/optimized/vehicle-inspection/vehicle-inspection-checklist.webp";

export default function MGVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      badge="Central Photo Vault"
      title="Organize Every Intake, Damage & Completion Photo by Job Card"
      description="Stop hunting through WhatsApp chats or staff phone galleries for car condition proof. Every uploaded vehicle photo stays permanently linked to its job card, inspection report, and invoice."
      image={inspectionImg}
      alt="GarageSaarthi workshop media gallery storing timestamped vehicle inspection and damage proof photos"
      highlights={[
        "Minimum photo rules enforced before job close",
        "Before/after damage proof linked to vehicle history",
        "Fast search by job card number or registration plate",
      ]}
      ctaLabel="Explore Vehicle Inspection"
      ctaHref="/features/vehicle-inspection/"
      bgClass={bgClass}
    />
  );
}
