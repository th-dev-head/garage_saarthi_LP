import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import retentionImg from "@/src/assets/optimized/home/customer-retention-whatsapp.webp";

export default function GMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      badge="Targeted Garage Campaigns"
      title="Re-Engage Inactive Customers With Seasonal Offers & Coupons"
      description="Turn your past customer database into predictable monthly revenue. Share personalized service reminders, AC checkup offers, and discount coupons directly via WhatsApp."
      image={retentionImg}
      alt="Garage marketing software using WhatsApp campaigns, seasonal offers, and service reminders for customer retention"
      highlights={[
        "Segment inactive customers due for periodic service",
        "Share discount vouchers & festival offers on WhatsApp",
        "Collect post-service 5-star Google reviews",
        "Unified CRM records linked to vehicle history",
      ]}
      ctaLabel="Explore Garage CRM"
      ctaHref="/features/crm/"
      bgClass={bgClass}
    />
  );
}
