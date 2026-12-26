import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import automationImg from "../../../assets/optimized/automation/whatsapp-workflow-automation.webp";

export default function GAutoVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Streamlined Operations"
      title="Run Your Entire Workshop Workflow on Autopilot"
      description="Stop chasing mechanics for updates and manually calling customers. Automated job-card triggers, WhatsApp alerts, and smart stock reminders keep every bay moving."
      image={automationImg}
      alt="Garage automation software connecting appointments, job cards, billing, and WhatsApp alerts"
      highlights={[
        "Save hours of daily manual follow-up calls",
        "Zero missed service due or reorder alerts",
        "Pair with AI Garage Copilot for instant insights",
      ]}
      ctaLabel="Explore AI Garage Copilot"
      ctaHref="/features/ai/"
    />
  );
}
