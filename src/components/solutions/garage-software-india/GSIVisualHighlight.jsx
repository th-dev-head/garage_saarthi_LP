import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import dashboardImg from "@/src/assets/optimized/dashboard/workshop-dashboard-overview.webp";

export default function GSIVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      badge="India's Cloud Workshop Hub"
      title="One Dashboard for Job Cards, GST Billing & Spare Parts"
      description="Built for multi-brand car workshops, bike garages, and service centres across India. Track active vehicles, WhatsApp approvals, GST invoices, and staff productivity from one simple screen."
      image={dashboardImg}
      alt="Garage management software India dashboard displaying live workshop KPIs, GST collections, and mobile bay tracking"
      highlights={[
        "Digital job cards with photos & WhatsApp approvals",
        "GST-ready billing, UPI tracking & CA exports",
        "Desktop + Android/iOS mobile access with Hindi support",
      ]}
      ctaLabel="View India Pricing Plans"
      ctaHref="/pricing/"
      bgClass={bgClass}
    />
  );
}
