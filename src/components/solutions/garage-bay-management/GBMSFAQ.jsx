import React from "react";
import AccordionFAQ from "../../common/AccordionFAQ";

export default function GBMSFAQ() {
  const faqs = [
    {
      question: "How does bay management software increase workshop revenue?",
      answer:
        "By eliminating idle gaps between jobs and flagging vehicles waiting on parts, bay management software helps your existing lifts handle more vehicles per day without expanding floor space.",
    },
    {
      question: "Is Bay Management suitable for small 3-to-5 bay garages in India?",
      answer:
        "Yes. Even small workshops benefit immediately because service advisors and mechanics stop losing time figuring out which lift is free or which car is blocking a bay.",
    },
    {
      question: "Can I use GarageSaarthi Bay Software on mobile phones and tablets?",
      answer:
        "Yes. GarageSaarthi runs on desktop browsers as well as Android and iOS devices, so floor supervisors can update bay status right beside the vehicle.",
    },
    {
      question: "Is there an extra charge for adding more service bays?",
      answer:
        "Bay management is included inside GarageSaarthi plans. You can configure your workshop bays according to your branch setup and start with a 7-day free trial.",
    },
    {
      question: "How quickly can a workshop switch from whiteboards to digital bay tracking?",
      answer:
        "Most workshops set up their bay names and categories in under 10 minutes and start assigning live job cards the very same day.",
    },
  ];

  return (
    <AccordionFAQ
      title="Garage Bay Management Software"
      titleHighlight="FAQs"
      subtitle="Answers about ROI, workshop size suitability, mobile access, and onboarding for GarageSaarthi Bay Management Software."
      faqs={faqs}
      className="bg-white"
    />
  );
}
