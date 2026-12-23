import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import staffImg from "../../../assets/optimized/home/staff-attendance-payroll.webp";

export default function GPVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Automated Salary Payouts"
      title="Calculate Mechanic Wages, Commissions & Advances Error-Free"
      description="Turn attendance logs, paid leaves, salary advances, and labor commissions into accurate monthly payslips with full transparency for every technician."
      image={staffImg}
      alt="Garage payroll software calculating mechanic salaries, advances, and wage slips"
      highlights={[
        "Auto-calculated wages from attendance logs",
        "Track staff advances, deductions & bonuses",
        "Instant downloadable monthly wage slips",
      ]}
    />
  );
}
