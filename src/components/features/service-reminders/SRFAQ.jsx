import React from "react";
import Link from "next/link";
import AccordionFAQ from "../../common/AccordionFAQ";

export default function SRFAQ() {
  const faqs = [
    {
      question: "How does GarageSaarthi calculate service due dates?",
      answer: "Set a Next Service Date (such as 3 or 6 months) with the due KM recorded inside any Job Card. GarageSaarthi can send a WhatsApp reminder automatically on the service due date, and staff can also send one in 1 click. Requires WhatsApp templates to be enabled and sufficient wallet credits."
    },
    {
      question: "How does the Insurance & PUC Expiry Follow-up tracker work?",
      answer: "GarageSaarthi monitors insurance policies and PUC certificate expiry countdowns in a unified dashboard. Service advisors can log call discussion notes, select customer interest status (Interested, Call Back, Renewed), schedule callback dates, view discussion history, and trigger 1-click WhatsApp alerts."
    },
    {
      question: "Can I customize the WhatsApp message sent to customers?",
      answer: "Yes! You can customize message text templates, include vehicle and due details, and attach your garage contact information before sending in one click."
    },
    {
      question: "Can workshops send WhatsApp service reminder messages for both cars and two-wheelers?",
      answer: (
        <>
          Yes. GarageSaarthi supports both automatic due-date WhatsApp reminders and 1-click staff reminders for car and bike workshops (requires WhatsApp templates to be enabled and sufficient wallet credits). Explore{" "}
          <Link href="/solutions/service-reminder-software/" className="text-primary font-semibold hover:underline">
            Service Reminder Software
          </Link>{" "}
          for the full workshop overview.
        </>
      )
    },
    {
      question: "Can service advisors manually log call back notes?",
      answer: "Absolutely. Service advisors can view due reminder lists daily, update customer call responses, mark calls as 'Rescheduled', or log specific customer preferences."
    },
    {
      question: "Does it support insurance and PUC renewal reminders?",
      answer: "Yes, you can log insurance policy expiry and PUC validation dates during vehicle intake to trigger timely renewal alerts."
    },
    {
      question: "Is WhatsApp messaging included in the free trial?",
      answer: "Yes! During your 7-day free trial, you can test service reminder workflows and send test WhatsApp notifications."
    }
  ];

  return (
    <AccordionFAQ
      title="Service Reminders"
      titleHighlight="FAQs"
      subtitle="Everything you need to know about GarageSaarthi automated service reminders."
      faqs={faqs}
      className="bg-white"
    />
  );
}

