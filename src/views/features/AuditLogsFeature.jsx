import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import AuditLogsHero from "../../components/features/audit-logs/AuditLogsHero";
import AuditLogsDefinition from "../../components/features/audit-logs/AuditLogsDefinition";
import AuditLogsCapabilities from "../../components/features/audit-logs/AuditLogsCapabilities";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import AuditLogsFAQ from "../../components/features/audit-logs/AuditLogsFAQ";
import AuditLogsFinalCTA from "../../components/features/audit-logs/AuditLogsFinalCTA";

export default function AuditLogsFeature() {
  return (
    <PageLayout>
      <AuditLogsHero />
      <AuditLogsDefinition />
      <AuditLogsCapabilities />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <AuditLogsFAQ />
      <AuditLogsFinalCTA />
    </PageLayout>
  );
}
