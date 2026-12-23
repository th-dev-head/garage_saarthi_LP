import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import aiReportsImg from "../../../assets/optimized/ai/ai-reports-builder.webp";

export default function RVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="Report Catalogue & AI Analytics"
      title="Global Report Catalogue, Multi-Sheet Excel & AI Exports"
      description="Access 8 built-in business reports including Jobcard Category & Subcategory analysis, Stock & Jobs Outsourced Profit Margins, and 20 interactive Performance charts—with genuine multi-sheet Excel (.xlsx), CSV, and AI PDF exports."
      image={aiReportsImg}
      alt="Garage report catalogue with multi-sheet Excel export, outsourced work margins, and AI analytics charts"
      highlights={[
        "Global Report Catalogue (8 reports) & Category/Subcategory 6-sheet .xlsx",
        "Outsourced work profit margin & 20 interactive Performance charts",
        "1-click AI Report Studio PDF & formula-safe Excel/CSV export",
      ]}
      ctaLabel="Explore AI Reports"
      ctaHref="/features/ai/"
    />
  );
}
