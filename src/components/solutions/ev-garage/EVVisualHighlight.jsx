import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import evGarageImg from "../../../assets/optimized/ev-garage/ev-service-workshop.webp";

export default function EVVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="EV-Ready Workshops"
      title="Built for High-Voltage Battery Checks & EV Service Logs"
      description="Manage EV battery diagnostics, charging bay schedules, specialized EV spare parts, and complete digital service histories from one cloud workshop platform."
      image={evGarageImg}
      alt="EV garage management software for electric vehicle battery diagnostics and service bays"
      highlights={[
        "EV battery health & inspection checklists",
        "Dedicated EV bay & charger slot tracking",
        "Specialized EV parts inventory alerts",
        "Automated service reminders via WhatsApp",
      ]}
    />
  );
}
