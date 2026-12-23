import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import bayLiveBoardImg from "../../../assets/optimized/bay-management/bay-live-board.webp";

export default function BayVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Live Bay Status Board"
      title="See Every Lift, Bay Status & Assigned Mechanic Instantly"
      description="Replace whiteboards with a live bay board showing which bays are free, occupied, or waiting for parts—so vehicles move through your workshop faster."
      image={bayLiveBoardImg}
      alt="Live garage service bay management board showing available, occupied, and waiting lifts"
      highlights={[
        "Color-coded bay statuses (Free, Occupied, Waiting)",
        "Direct link to active job cards & mechanics",
        "Zero double-booking or bay bottlenecks",
        "Real-time updates across web & mobile",
      ]}
    />
  );
}
