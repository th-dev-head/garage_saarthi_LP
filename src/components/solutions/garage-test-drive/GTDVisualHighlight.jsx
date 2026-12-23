import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import testDriveImg from "@/src/assets/optimized/test-drive/test-drive-logs.webp";

export default function GTDVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Safe Road Testing"
      title="Eliminate Unlogged Road Tests & Customer Mileage Disputes"
      description="Give vehicle owners peace of mind with digital test drive records. Every km driven during diagnostics or post-repair checks is logged with timestamps, fuel notes, and driver details."
      image={testDriveImg}
      alt="Digital garage test drive software tracking car route, odometer readings, and inspection verification"
      highlights={[
        "Zero disputes over extra kilometers driven",
        "Instant link between road test & job card",
        "Post-repair quality check notes saved",
        "Audit-ready driver accountability trail",
      ]}
      ctaLabel="See Test Drive Feature"
      ctaHref="/features/test-drive/"
      bgClass={bgClass}
    />
  );
}
