import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import mechanicClockImg from "../../../assets/optimized/mechanic-clocking/mechanic-time-clock.webp";

export default function MCVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Labour Efficiency Tracking"
      title="Measure Exact Repair Hours for Every Mechanic & Job Card"
      description="Track live start/stop task timers per technician, spot bottlenecks on complex jobs, and improve workshop billable efficiency without manual timesheets."
      image={mechanicClockImg}
      alt="Mechanic time clocking timer dashboard measuring repair hours and technician efficiency"
      highlights={[
        "Live start, pause & complete timers per task",
        "Compare estimated vs actual repair hours",
        "Technician-wise productivity & workload insights",
      ]}
    />
  );
}
