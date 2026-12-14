import React from "react";
import AccordionFAQ from "../../common/AccordionFAQ";

export default function BayFAQ() {
  const faqs = [
    {
      question: "What is GarageSaarthi Bay Manager?",
      answer:
        "Bay Manager is GarageSaarthi's live workshop floor and service bay allocation tool. It lets you configure your garage bays, assign job cards and mechanics to specific bays, and track real-time bay occupancy.",
    },
    {
      question: "Can I create different types of bays like Mechanical, Washing, or Bodyshop?",
      answer:
        "Yes. You can configure custom bay names and categories—such as Mechanical Lift, Express Service, Wheel Alignment, AC/Electrical, EV Bay, Bodyshop, Paint Booth, and Washing Bay.",
    },
    {
      question: "Can a vehicle be moved from one bay to another on the same job card?",
      answer:
        "Yes. As a vehicle progresses from mechanical repair to alignment or washing, you can transfer the job card to the next available bay in one click while keeping the full timeline intact.",
    },
    {
      question: "Does Bay Manager work across multiple garage branches?",
      answer:
        "Yes. Each branch maintains its own bay layout and live occupancy board, and admins can monitor bay utilization across all branches from one dashboard.",
    },
    {
      question: "How does Bay Manager integrate with Mechanic Clocking and Job Cards?",
      answer:
        "Bay Manager links directly with GarageSaarthi Job Cards and Mechanic Clocking, so you can see which mechanic is working in which bay and how long each job has occupied that bay.",
    },
  ];

  return (
    <AccordionFAQ
      title="Workshop Bay Manager"
      titleHighlight="FAQs"
      subtitle="Common questions about service bay allocation, live occupancy tracking, and floor scheduling in GarageSaarthi."
      faqs={faqs}
      className="bg-white"
    />
  );
}
