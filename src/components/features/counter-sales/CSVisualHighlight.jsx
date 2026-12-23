import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import counterSalesImg from "../../../assets/optimized/counter-sales/counter-sales-pos.webp";

export default function CSVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="Fast Parts POS Billing"
      title="Sell Spare Parts Over the Counter in Seconds"
      description="Scan barcodes, apply GST automatically, accept UPI/card/cash payments, and auto-deduct sold spare parts from your live workshop inventory without opening a job card."
      image={counterSalesImg}
      alt="Garage counter sales POS billing spare parts with barcode scanner and UPI payments"
      highlights={[
        "Barcode-ready quick GST invoicing",
        "Auto stock deduction from live inventory",
        "UPI, card, cash & credit ledger tracking",
      ]}
    />
  );
}
