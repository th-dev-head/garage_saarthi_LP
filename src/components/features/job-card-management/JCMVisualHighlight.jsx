import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import jobCardImg from "../../../assets/optimized/job-card/job-card-workflow.webp";

export default function JCMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Full Workshop Lifecycle"
      title="Check-In to Delivery, Versioned Estimates & Billing Bridge"
      description="Run the complete Workshop Operations flow alongside Regular & Insurance Job Cards: Check-in, clickable damage-marker inspections, versioned Estimates with customer approval links, Work Orders, QC, CNG Dual Fuel meters, Free Text line items, and 1-click billing."
      image={jobCardImg}
      alt="Digital garage job card and workshop operations lifecycle from check-in to billing bridge"
      highlights={[
        "Optional Inspection Report toggle, Job Card Title & Free Text line items",
        "Versioned Estimates with customer approval web links & Work Orders",
        "CNG Dual Fuel meter tracking & 1-click Billing Bridge to invoices",
      ]}
    />
  );
}
