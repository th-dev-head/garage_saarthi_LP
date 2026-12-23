import React from "react";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import vendorPoImg from "@/src/assets/optimized/vendor/vendor-purchase-orders.webp";

export default function VMVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      badge="Procurement & PO Sync"
      title="Connect Supplier Deliveries, Purchase Orders & Inventory Automatically"
      description="Track every incoming spare parts shipment from purchase order creation to warehouse shelf inwarding. Vendor ledgers, GST tax slabs, and running balances update automatically the moment stock arrives."
      image={vendorPoImg}
      alt="3D illustration of automotive garage vendor management linking spare parts delivery, purchase order documents, and stocked inventory shelves"
      highlights={[
        "Auto-update stock counts on purchase bill inward",
        "Debit/credit running balance ledger per supplier",
        "One-click PDF & Excel vendor statements",
      ]}
      ctaLabel="Explore Inventory Management"
      ctaHref="/features/inventory/"
      bgClass={bgClass}
    />
  );
}
