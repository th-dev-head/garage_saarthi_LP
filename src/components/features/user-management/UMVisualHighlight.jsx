import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import securityImg from "../../../assets/optimized/security/audit-logs-rbac.webp";

export default function UMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Role-Based Access Control"
      title="Control Exactly What Each Mechanic, Cashier & Manager Can See"
      description="Assign custom permissions by role so admins keep full visibility while billing clerks, storekeepers, and technicians only access the modules they need."
      image={securityImg}
      alt="Role-based access control and user permissions security for garage workshops"
      highlights={[
        "Separate roles for Admin, Manager, Cashier & Mechanic",
        "Protect sensitive financial & profit reports",
        "Add or revoke staff logins in one click",
      ]}
    />
  );
}
