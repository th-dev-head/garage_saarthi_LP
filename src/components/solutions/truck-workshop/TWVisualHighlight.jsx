import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import truckWorkshopImg from "@/src/assets/optimized/truck-workshop/truck-workshop-bay.webp";

export default function TWVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="Heavy-Duty Bay Control"
      title="Manage Commercial Truck Repairs, Tyres & Parts Without Delays"
      description="Track heavy vehicle job cards, brake/engine overhauls, bulk tyre and lubricant requisitions, and fleet account billing inside one organized workshop platform."
      image={truckWorkshopImg}
      alt="3D illustration of a commercial truck workshop bay with digital work-order tracking, heavy tyres, and brake drums"
      highlights={[
        "Itemized heavy-duty job cards & mechanic assignments",
        "Bulk spare parts, oil drum & tyre stock tracking",
        "Split credit ledgers & automated maintenance alerts",
      ]}
      ctaLabel="Explore Fleet Workshop Software"
      ctaHref="/solutions/fleet-workshop-software/"
      bgClass={bgClass}
    />
  );
}
