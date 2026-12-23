import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import gatePassImg from "../../../assets/optimized/gate-pass/digital-gate-pass-qr.webp";

export default function GPVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="banner"
      bgClass={bgClass}
      badge="QR Exit Verification"
      title="Zero Unauthorized Vehicle Exits & Unpaid Drive-Aways"
      description="Generate instant QR-code gate passes once payment is cleared. Guards scan in 2 seconds from any mobile camera with zero login required—every exit stays logged."
      image={gatePassImg}
      alt="QR-code digital garage gate pass verification for secure workshop vehicle release"
      highlights={[
        "2-second mobile QR scan at exit gate",
        "Payment-locked release verification",
        "Thermal slip printing & exit ledger",
      ]}
    />
  );
}
