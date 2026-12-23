import React from "react";
import AccordionFAQ from "../../common/AccordionFAQ";

export default function AuditLogsFAQ({ className = "bg-white" }) {
  const faqs = [
    {
      question: "What actions are recorded in GarageSaarthi Audit Logs?",
      answer:
        "Audit Logs record create, update, and delete actions across workshop records, including a readable summary and timestamp for each event.",
    },
    {
      question: "Can I see the exact before-and-after values when a record is edited?",
      answer:
        "Yes. Clicking an update log opens a detailed change modal showing every modified field with its exact Before and After values.",
    },
    {
      question: "Who can view workshop Audit Logs?",
      answer:
        "Audit Logs are restricted to Admin users so workshop owners can monitor staff activity securely without exposing sensitive logs to standard roles.",
    },
    {
      question: "Can I filter and export Audit Logs?",
      answer:
        "Yes. You can filter logs by search query, action type (create, update, delete), entity/module, and date range, and export the logs in one click.",
    },
    {
      question: "Does each audit entry record user and network details?",
      answer:
        "Yes. Each entry captures the user's name, email, role, IP address, location, and timestamp where available.",
    },
  ];

  return (
    <AccordionFAQ
      title="Workshop Audit Logs"
      titleHighlight="FAQs"
      subtitle="Common questions about activity tracking, field-level change history, and security in GarageSaarthi."
      faqs={faqs}
      className={className}
    />
  );
}
