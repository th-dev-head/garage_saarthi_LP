import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import testDriveImg from "@/src/assets/optimized/test-drive/test-drive-logs.webp";

export default function TDVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Odometer & GPS Logs"
      title="Track Every Workshop Test Drive with Full Accountability"
      description="Log out-time, return time, driver assignment, odometer readings, and road-test notes directly on the linked job card. Prevent unauthorized vehicle joyrides and verify every repair before delivery."
      image={testDriveImg}
      alt="3D illustration of garage vehicle test drive tracking with GPS route pins, odometer gauge, and fuel level verification card"
      highlights={[
        "Record start & return odometer readings per job card",
        "Assign mechanic or advisor responsible for the road test",
        "Timestamped exit/return logs synced to audit history",
      ]}
      ctaLabel="Explore Test Drive Solutions"
      ctaHref="/solutions/garage-test-drive-software/"
      bgClass={bgClass}
    />
  );
}
