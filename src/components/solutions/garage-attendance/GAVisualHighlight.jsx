import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import staffImg from "../../../assets/optimized/home/staff-attendance-payroll.webp";

export default function GAVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Zero-Proxy Attendance"
      title="Accurate Selfie Punch-In Synced Directly With Payroll"
      description="Track mechanic arrivals, late marks, overtime, and leave balances across shifts—automatically feeding verified working days into monthly salary sheets."
      image={staffImg}
      alt="Garage staff attendance software with selfie verification synced to payroll"
      highlights={[
        "Live camera selfie punch-in/out logs",
        "Automatic leave & overtime tracking",
        "Direct sync into monthly payroll calculation",
      ]}
    />
  );
}
