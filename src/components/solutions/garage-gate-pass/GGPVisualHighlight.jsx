import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import gatePassImg from "../../../assets/optimized/gate-pass/digital-gate-pass-qr.webp";

export default function GGPVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-left"
      bgClass={bgClass}
      badge="Stop Revenue Leakage"
      title="Ensure Every Vehicle Exits Only After Full Payment Clearance"
      description="Close the biggest security gap in busy workshops. Automated QR gate passes verify paid invoices at the exit gate in seconds so zero vehicles slip out unpaid."
      image={gatePassImg}
      alt="Workshop gate pass software stopping unpaid vehicle exits with QR clearance"
      highlights={[
        "Blocks unpaid vehicle release automatically",
        "2-second guard QR scan with zero login needed",
        "Timestamped exit history for owner audits",
      ]}
      ctaLabel="See Gate Pass Features"
      ctaHref="/features/gate-pass/"
    />
  );
}
