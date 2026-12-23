import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import crmPipelineImg from "@/src/assets/optimized/crm/crm-lead-pipeline.webp";

export default function CRMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      badge="Visual Lead Pipeline"
      title="Track Every Workshop Inquiry from First Call to Repeat Visit"
      description="Organize incoming phone calls, walk-ins, and WhatsApp repair inquiries inside a visual CRM pipeline. See follow-up dates, conversion stages, and linked customer vehicle history at a glance."
      image={crmPipelineImg}
      alt="3D illustration of GarageSaarthi CRM lead pipeline connecting customer inquiries, follow-up alerts, and repeat workshop visits"
      highlights={[
        "Kanban-style lead stages from inquiry to converted job card",
        "Automated WhatsApp follow-up reminders for pending quotes",
        "Instant customer lookup by phone number or vehicle plate",
      ]}
      ctaLabel="Explore Garage CRM Solutions"
      ctaHref="/solutions/garage-crm-software/"
      bgClass={bgClass}
    />
  );
}
