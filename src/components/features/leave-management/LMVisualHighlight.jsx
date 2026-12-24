import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import staffImg from "@/src/assets/optimized/home/staff-attendance-payroll.webp";

export default function LMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="Synced With Payroll"
      title="Approve Staff Leave Requests Without Losing Bay Coverage"
      description="Track paid, sick, and unpaid leave requests right next to daily mechanic attendance. Approved leaves sync automatically with monthly payroll calculations so salary payouts stay accurate."
      image={staffImg}
      alt="Workshop staff leave management synced with daily mechanic attendance and payroll calculations"
      highlights={[
        "Simple mobile leave request & manager approval flow",
        "Real-time visibility of present vs on-leave technicians",
        "Automatic unpaid leave deduction in monthly payroll",
      ]}
      ctaLabel="Explore Staff Payroll"
      ctaHref="/features/payroll/"
      bgClass={bgClass}
    />
  );
}
