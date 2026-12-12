import React from "react";
import AccordionFAQ from "../../common/AccordionFAQ";

export default function AiFAQ() {
  const faqs = [
    {
      question: "What can I ask the GarageSaarthi AI Assistant?",
      answer:
        "You can ask questions about your workshop's job card counts and statuses, revenue and collections, pending customer dues, low-stock inventory alerts, customer and vehicle lookups, upcoming appointments, service alerts, and staff attendance summaries.",
    },
    {
      question: "Can the AI Assistant modify records or send customer messages automatically?",
      answer:
        "No. The current GarageSaarthi AI Assistant operates strictly in read-only mode over allowlisted workshop queries. It does not execute arbitrary SQL, alter invoices, or send automated external messages on its own.",
    },
    {
      question: "How does GarageSaarthi protect access to my workshop data?",
      answer:
        "Every request is authenticated server-side and scoped strictly to your own garage's company and branch context. One workshop can never query or view another workshop's records.",
    },
    {
      question: "How are AI queries billed or managed?",
      answer:
        "Workshops use an integrated AI Credits Wallet inside GarageSaarthi, where owners can view their credit balance, review past AI conversations, and top up credit plans when needed.",
    },
    {
      question: "Can I use the AI Assistant on mobile browsers?",
      answer:
        "Yes. The AI Assistant works inside the authenticated GarageSaarthi web application across desktop, tablet, and mobile screens.",
    },
  ];

  return (
    <AccordionFAQ
      title="AI Garage Management"
      titleHighlight="FAQs"
      subtitle="Clear answers about how GarageSaarthi's read-only AI Assistant works, what data it accesses, and how your workshop stays protected."
      faqs={faqs}
      className="bg-slate-50"
    />
  );
}
