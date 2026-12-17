import React from "react";
import {
  FaCarSide,
  FaClipboardCheck,
  FaFileSignature,
  FaTools,
  FaTasks,
  FaCheckDouble,
  FaHistory,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const lifecycleStages = [
  {
    step: "01",
    icon: FaCarSide,
    title: "Structured Check-In & Vehicle Diagram",
    desc: "Record customer details, intake condition, complaints, and mark pre-existing scratches or dents directly on an interactive SVG vehicle diagram.",
  },
  {
    step: "02",
    icon: FaClipboardCheck,
    title: "Digital Vehicle Inspection",
    desc: "Move vehicles from Inspection Pending to Inspection Completed with structured checkpoints before preparing repair estimates.",
  },
  {
    step: "03",
    icon: FaFileSignature,
    title: "Public Estimate Approval & Supplementary Work",
    desc: "Share a secure customer approval link where vehicle owners review and select line items online—plus send Supplementary Work Requests for mid-repair additions.",
  },
  {
    step: "04",
    icon: FaTools,
    title: "Work Orders & Service Tasks",
    desc: "Convert approved estimates into workshop work orders, break down individual mechanic tasks, and track live execution progress.",
  },
  {
    step: "05",
    icon: FaTasks,
    title: "Quality Check (QC) & Delivery Record",
    desc: "Complete final QC sign-off before releasing the vehicle through Ready for Delivery, Delivered, and Closed statuses with a formal delivery record.",
  },
  {
    step: "06",
    icon: FaHistory,
    title: "Full Job Timeline & Notes",
    desc: "Every status transition—from Checked In to Closed—is logged chronologically with notes so advisors and owners have full audit visibility.",
  },
];

export default function JCMWorkshopOperations({ bgClass = "bg-white" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Advance Job Card Lifecycle
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            End-to-End <GradientUnderline>Workshop Operations</GradientUnderline> From Check-In to QC
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            For multi-stage workshops that need stricter process control, GarageSaarthi&apos;s Advance Job Card tracks every vehicle across Check-in, Inspection, Public Customer Estimate Approval, Work Orders, Quality Check, and Final Delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lifecycleStages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold text-primary bg-[#EFE9E7] px-2.5 py-1 rounded-full">
                    Stage {item.step}
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
