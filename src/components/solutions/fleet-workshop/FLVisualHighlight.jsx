import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import fleetImg from "@/src/assets/optimized/fleet-workshop/fleet-workshop-yard.webp";

export default function FLVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Multi-Vehicle Fleet Control"
      title="Keep Every Fleet Van, Sedan & Utility Truck Road-Ready"
      description="Track preventive maintenance schedules, repair histories, spare parts consumption, and per-vehicle cost analytics across entire corporate, logistics, or taxi fleets from one cloud dashboard."
      image={fleetImg}
      alt="3D illustration of a fleet maintenance workshop depot linking delivery vans, sedans, and trucks to live schedule and KPI tracking"
      highlights={[
        "Preventive service & odometer due alerts",
        "Complete repair cost history per fleet vehicle",
        "Centralized billing & credit statements per client",
        "Multi-branch depot visibility from one login",
      ]}
      ctaLabel="Explore Service History"
      ctaHref="/features/service-history/"
      bgClass={bgClass}
    />
  );
}
