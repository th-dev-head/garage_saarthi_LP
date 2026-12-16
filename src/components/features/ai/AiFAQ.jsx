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
    {
      question: "How does the AI Parts Finder identify spare parts from a photo?",
      answer:
        "Upload a photo of any spare part or search by Make, Model, Year, and Variant. GarageSaarthi AI identifies the part name, category, estimated INR price range, and matches available options from your workshop inventory.",
    },
    {
      question: "Can I build custom workshop reports and export them to PDF or Excel with AI?",
      answer:
        "Yes. In the AI Reports tab you can select sections like Revenue & Expenses, Profit Analysis, Job Card Summary, Top Customers, Inventory Summary, and Employee Performance, preview the report, and export it to PDF or Excel in one click.",
    },
  ];

  return (
    <AccordionFAQ
      title="AI Garage Management"
      titleHighlight="FAQs"
      subtitle="Clear answers about how GarageSaarthi's read-only AI Assistant works, what data it accesses, and how your workshop stays protected."
      faqs={faqs}
      className="bg-white"
    />
  );
}
