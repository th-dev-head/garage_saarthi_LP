import React from "react";
import PromoCTA from "../../common/PromoCTA";

export default function JCMFinalCTA({ bgClass = "bg-slate-50" }) {
  return (
    <PromoCTA
      title="Ready to Switch to Digital Job Card Management?"
      subtitle="Join 1,200+ auto workshops, car service centers, and bike garages across India. Start your 7-day free trial today."
      bgClass={bgClass}
    />
  );
}
