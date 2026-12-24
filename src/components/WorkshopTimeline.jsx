import React from "react";
import Link from "next/link";
import {
  FaCar,
  FaClipboardList,
  FaCubes,
  FaFileInvoiceDollar,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import GradientUnderline from "./common/GradientUnderline";

const steps = [
  {
    num: "01",
    icon: FaCar,
    title: "Vehicle Check-In & Inspection",
    desc: "Capture plate number, odometer, fuel level, customer complaints, and timestamped condition photos on mobile or desktop in under a minute.",
    href: "/features/vehicle-inspection/",
    linkLabel: "Digital Inspection",
  },
  {
    num: "02",
    icon: FaClipboardList,
    title: "Digital Job Card & Approval",
    desc: "Assign bays and mechanics, add Free Text or catalog line items, and share clear itemized estimates on WhatsApp for quick approval.",
    href: "/features/job-card-management/",
    linkLabel: "Job Card Features",
  },
  {
    num: "03",
    icon: FaCubes,
    title: "Parts & Bay Progress Tracking",
    desc: "Issue spare parts from shop or godown stock automatically and monitor active, waiting, and completed jobs live without floor chasing.",
    href: "/features/bay-management/",
    linkLabel: "Bay Management",
  },
  {
    num: "04",
    icon: FaFileInvoiceDollar,
    title: "Clean Billing & Gate Pass Exit",
    desc: "Convert completed job cards into GST or international invoices in one click, track UPI/card/cash payments, and authorize exit via QR gate pass.",
    href: "/features/billing/",
    linkLabel: "Billing & Invoicing",
  },
  {
    num: "05",
    icon: FaWhatsapp,
    title: "Automated Service Reminders",
    desc: "Keep your bays full with automated next-service reminders, feedback collection, and lifetime vehicle history tied to every customer.",
    href: "/features/service-reminders/",
    linkLabel: "Service Reminders",
  },
];

export default function WorkshopTimeline({ bgClass = "bg-slate-50" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16 space-y-3">
          <span className="inline-block rounded-full bg-[#EFE9E7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
            How It Works
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#111827] leading-tight">
            From Vehicle Check-In to{" "}
            <GradientUnderline>Step-by-Step Growth</GradientUnderline>
          </h2>
          <p className="text-sm md:text-base text-[#6B7280] leading-relaxed">
            A clear, repeatable workflow that replaces paper registers, missed parts, and endless status calls.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-slate-200 pointer-events-none"
            aria-hidden="true"
          />

          <div className="space-y-4 md:space-y-2">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isRight = idx % 2 === 0;

              return (
                <div
                  key={step.num}
                  className={`relative grid grid-cols-1 md:grid-cols-2 items-center gap-3 md:gap-8 ${
                    idx > 0 ? "md:-mt-4" : ""
                  }`}
                >
                  {/* Node Dot */}
                  <span
                    className="absolute left-4 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-3 h-3 rounded-full bg-[#B02E0C] ring-4 ring-[#EFE9E7] z-10"
                    aria-hidden="true"
                  />

                  {/* Card Positioning */}
                  <div
                    className={`pl-10 md:pl-0 ${
                      isRight ? "md:col-start-2" : "md:col-start-1"
                    }`}
                  >
                    <div className="group bg-white rounded-xl border border-slate-200/80 px-4 py-3.5 md:px-5 md:py-4 shadow-xs hover:shadow-md hover:border-[#B02E0C]/30 transition-all duration-200 text-left">
                      <div className="flex items-start gap-3.5">
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#B02E0C] text-white flex items-center justify-center shrink-0 group-hover:bg-[#B83520] transition-colors mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <h3 className="text-sm md:text-base font-bold text-[#111827] leading-snug">
                            <span className="text-[#B02E0C] mr-1.5">{step.num}.</span>
                            {step.title}
                          </h3>
                          <p className="text-xs text-[#6B7280] leading-relaxed">
                            {step.desc}
                          </p>
                          <Link
                            href={step.href}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B02E0C] hover:underline pt-0.5"
                          >
                            <span>{step.linkLabel}</span>
                            <FaArrowRight className="w-2.5 h-2.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
