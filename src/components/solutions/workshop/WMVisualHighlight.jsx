import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import dashboardImg from "@/src/assets/optimized/dashboard/workshop-dashboard-overview.webp";

export default function WMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="End-to-End Visibility"
      title="Control Daily Workshop Operations Without Floor Chaos"
      description="Monitor every job card, spare part issue, technician assignment, and customer invoice live—whether you manage a single 3-bay garage or multiple workshop branches."
      image={dashboardImg}
      alt="Workshop management software laptop and phone dashboard displaying real-time operations, KPIs, and job status"
      highlights={[
        "Live KPI overview across jobs, stock & billing",
        "Role-based access for advisors, mechanics & managers",
        "Multi-branch reporting from one owner login",
      ]}
      ctaLabel="Explore All Features"
      ctaHref="/features/"
      bgClass={bgClass}
    />
  );
}
