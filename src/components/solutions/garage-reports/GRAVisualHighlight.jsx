import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import aiReportsImg from "../../../assets/optimized/ai/ai-reports-builder.webp";

export default function GRAVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="AI-Powered Workshop BI"
      title="Make Faster Workshop Decisions With Live Analytics"
      description="Replace manual spreadsheets with live revenue, profit, inventory turnover, and mechanic productivity reports—export custom PDF/Excel dossiers in one click."
      image={aiReportsImg}
      alt="Garage reports and analytics software generating AI business intelligence charts"
      highlights={[
        "Live revenue, expense & profit trend charts",
        "Track top customers & fast-moving spare parts",
        "1-click PDF & Excel export via AI Reports",
      ]}
      ctaLabel="Explore AI Reports"
      ctaHref="/features/ai/"
    />
  );
}
