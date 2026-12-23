import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import multiBranchImg from "../../../assets/optimized/home/multi-branch-sync.webp";

export default function MBVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Connected Workshops"
      title="One Command Center for Every Garage Branch"
      description="Sync spare parts stock, monitor active job cards, and compare branch-wise revenue across all your locations without juggling separate spreadsheets."
      image={multiBranchImg}
      alt="Multi-branch garage management command center syncing stock and reports across branches"
      highlights={[
        "Instant inter-branch spare parts stock transfers",
        "Branch-wise revenue, expenses & staff overview",
        "Role-based access for branch managers & admins",
      ]}
    />
  );
}
