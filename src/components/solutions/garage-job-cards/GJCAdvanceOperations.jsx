import React from "react";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaMobileAlt,
  FaClipboardList,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const businessOutcomes = [
  {
    icon: FaShieldAlt,
    title: "Zero Pre-Existing Damage Disputes",
    desc: "Mark dents, scratches, and intake conditions on an interactive vehicle diagram at check-in so customers never blame your workshop for prior body marks.",
  },
  {
    icon: FaMobileAlt,
    title: "Faster Estimate Approvals Without Phone Tag",
    desc: "Send a public approval link to the vehicle owner—customers review itemized costs and approve repair work or supplementary additions directly from their phone.",
  },
  {
    icon: FaClipboardList,
    title: "No Missed Extra-Work Billing",
    desc: "When mechanics discover worn brake pads or extra parts mid-job, raise a Supplementary Work Request for customer approval before fitting parts.",
  },
  {
    icon: FaCheckCircle,
    title: "Quality Check (QC) Before Delivery",
    desc: "Enforce a structured QC sign-off before marking any vehicle Ready for Delivery—cutting repeat comeback jobs and protecting your workshop reputation.",
  },
];

export default function GJCAdvanceOperations({ bgClass = "bg-slate-50" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Zero-Dispute Workshop Control
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Advance Job Card Control for <GradientUnderline>Higher Workshop Profits</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Busy Indian garages lose money when extra repairs go unapproved, customers dispute old scratches, or cars leave without final inspection. GarageSaarthi&apos;s Advance Job Card workflow protects your margin on every vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {businessOutcomes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 md:p-7 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base md:text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
