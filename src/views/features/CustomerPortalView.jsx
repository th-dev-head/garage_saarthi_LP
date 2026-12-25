import React from "react";
import PageLayout from "@/src/components/common/PageLayout";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import CloudAccessCommon from "@/src/components/common/CloudAccessCommon";
import TestimonialsGrid from "@/src/components/common/TestimonialsGrid";
import PromoCTA from "@/src/components/common/PromoCTA";
import customerPortalImg from "@/src/assets/optimized/customer-portal/customer-portal-overview.webp";
import serviceTimelineImg from "@/src/assets/optimized/service-history/vehicle-service-timeline.webp";

import CPHero from "@/src/components/features/customer-portal/CPHero";
import CPCoreModules from "@/src/components/features/customer-portal/CPCoreModules";
import CPGarageControls from "@/src/components/features/customer-portal/CPGarageControls";
import CPWorkflow from "@/src/components/features/customer-portal/CPWorkflow";
import CPFAQ from "@/src/components/features/customer-portal/CPFAQ";

export default function CustomerPortalView() {
  return (
    <PageLayout>
      <CPHero />
      <CPCoreModules bgClass="bg-white" />
      <FeatureVisualShowcase
        variant="split-right"
        badge="Online Booking & Lifecycle"
        title="Pickup-to-Delivery Tracking That Syncs With Your Bay Floor"
        description="Customers reserve live time slots for doorstep pickup/drop or walk-in service. Your team confirms requests, assigns pickup staff, verifies the optional 4-digit Pickup OTP with odometer and photo logs, and converts approved bookings directly into Job Cards."
        image={customerPortalImg}
        alt="GarageSaarthi Customer Portal with OTP login, document vault, online booking, and PDF invoice download"
        highlights={[
          "Requested → Confirmed → Staff Assigned → Picked Up → Delivered",
          "Auto-cancellation lock once vehicle is picked up",
          "Post-delivery 1–5 star customer ratings & reviews",
        ]}
        ctaLabel="Explore Appointments"
        ctaHref="/features/appointments/"
        bgClass="bg-slate-50"
      />
      <CPGarageControls bgClass="bg-white" />
      <FeatureVisualShowcase
        variant="split-left"
        badge="Multi-Garage History"
        title="Combined Service History & Expiring Document Alerts"
        description="Every visit across linked GarageSaarthi workshops merges into one clean timeline per vehicle registration number—paired with RC, Insurance, PUC, and Warranty files inside the customer's Document Vault."
        image={serviceTimelineImg}
        alt="Customer Portal combined vehicle service history timeline across linked garages"
        highlights={[
          "Deduplicated automatically by registration number",
          "30-day expiry reminders for RC, Insurance & PUC",
          "Ownership-verified PDF invoice downloads",
        ]}
        ctaLabel="Explore Service History"
        ctaHref="/features/service-history/"
        bgClass="bg-slate-50"
      />
      <CPWorkflow bgClass="bg-white" />
      <CloudAccessCommon bgClass="bg-slate-50" />
      <TestimonialsGrid bgClass="bg-white" />
      <CPFAQ className="bg-slate-50" />
      <PromoCTA
        badge="Launch Ready"
        title="Turn Every Service Visit Into a Transparent Digital Experience"
        subtitle="Give vehicle owners OTP booking, document reminders, and PDF invoices while keeping full control of your workshop data."
      />
    </PageLayout>
  );
}
