import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import crmPipelineImg from "@/src/assets/optimized/crm/crm-lead-pipeline.webp";

export default function GCRMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Pipeline & Retention"
      title="Turn Lost Workshop Enquiries into Loyal Repeat Customers"
      description="Stop losing high-value repair leads to forgotten callbacks and paper diaries. GarageSaarthi keeps every enquiry, quote follow-up, and next-service reminder inside one connected customer dashboard."
      image={crmPipelineImg}
      alt="Garage CRM lead tracking pipeline connecting customer enquiries, scheduled follow-ups, and automated service retention reminders"
      highlights={[
        "Zero missed callbacks on repair quotes",
        "Unified customer & multi-vehicle profiles",
        "Automated service due alerts on WhatsApp",
        "Track lead-to-job-card conversion rates",
      ]}
      ctaLabel="See CRM Feature Capabilities"
      ctaHref="/features/crm/"
      bgClass={bgClass}
    />
  );
}
