import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import securityImg from "../../../assets/optimized/security/audit-logs-rbac.webp";

export default function AuditLogsVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Tamper-Proof Accountability"
      title="Track Every Edit, Delete & Permission Change Across Your Garage"
      description="Monitor who modified an invoice, edited stock counts, or updated customer records with timestamped before-and-after field diffs and user IP logs."
      image={securityImg}
      alt="Garage audit logs and role-based access security tracking every workshop change"
      highlights={[
        "Before-and-after field diffs on edits",
        "Timestamp, user name & IP tracking",
        "Granular role permissions for staff",
        "Protects financial & stock integrity",
      ]}
    />
  );
}
