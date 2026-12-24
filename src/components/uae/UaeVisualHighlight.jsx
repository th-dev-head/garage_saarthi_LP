import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import uaeWorkshopImg from "@/src/assets/optimized/uae/uae-workshop-hub.webp";

export default function UaeVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="Built for Modern UAE Bays"
      title="One Cloud Workspace for Job Cards, Parts & AED Invoicing"
      description="Run independent mechanical garages, detailing centres, and multi-bay UAE workshops from one dashboard. Manage customer vehicles, inspection photos, supplier stock, and clean AED invoices with IBAN/SWIFT details and TRN fields."
      image={uaeWorkshopImg}
      alt="3D illustration of a modern UAE multi-bay auto workshop managing luxury SUV job cards, spare parts shelves, and AED invoicing in GarageSaarthi"
      highlights={[
        "AED billing with Auto Round-Off ON/OFF & exact decimals",
        "Add your TRN, IBAN & SWIFT/BIC details on invoice PDFs",
        "Live multi-location spare parts & WhatsApp customer updates",
      ]}
      ctaLabel="View AED Pricing Plans"
      ctaHref="/uae/pricing/"
      bgClass={bgClass}
    />
  );
}
