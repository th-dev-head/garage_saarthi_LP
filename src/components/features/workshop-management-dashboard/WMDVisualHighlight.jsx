import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import dashboardImg from "@/src/assets/optimized/dashboard/workshop-dashboard-overview.webp";

export default function WMDVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Live Workshop Command Centre"
      title="See Revenue, Active Bays & Pending Dues in Real Time"
      description="Stop switching between registers, spreadsheets, and chat groups. GarageSaarthi brings live job cards, daily collections, low-stock alerts, and bay status together on desktop and mobile."
      image={dashboardImg}
      alt="3D illustration of GarageSaarthi workshop management dashboard on laptop and mobile showing live KPI cards, revenue charts, and bay status"
      highlights={[
        "Live revenue, pending dues & active job counts at a glance",
        "Seamless desktop + mobile sync for owners & advisors",
        "Instant drill-down to reports, inventory & AI Copilot",
      ]}
      ctaLabel="Explore AI Garage Copilot"
      ctaHref="/features/ai/"
      bgClass={bgClass}
    />
  );
}
