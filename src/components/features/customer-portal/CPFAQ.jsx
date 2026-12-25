import React from "react";
import AccordionFAQ from "../../common/AccordionFAQ";
import { customerPortalFaqs } from "./customerPortalFaqs";

export default function CPFAQ({ className = "bg-slate-50" }) {
  return (
    <AccordionFAQ
      title="Customer Portal"
      titleHighlight="FAQs"
      subtitle="Answers about OTP login, Document Vault, online booking controls, and strict data isolation."
      faqs={customerPortalFaqs}
      className={className}
    />
  );
}
