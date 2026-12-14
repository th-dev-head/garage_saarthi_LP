import React from "react";
import GradientUnderline from "../../common/GradientUnderline";

const workflowSteps = [
  {
    step: "01",
    title: "Check-In & Job Card Creation",
    desc: "Vehicle arrives at the reception gate. Service advisor creates a digital job card with customer complaints and promised delivery time.",
  },
  {
    step: "02",
    title: "Allocate Available Service Bay",
    desc: "Check the live bay board for an open Mechanical, Express, or Alignment bay and assign the job card plus mechanic in one click.",
  },
  {
    step: "03",
    title: "Track Progress & Transfer Stages",
    desc: "Monitor live bay duration. Once mechanical work ends, transfer the vehicle to Washing, Detailing, or Final QC bay seamlessly.",
  },
  {
    step: "04",
    title: "Release Bay for Next Vehicle",
    desc: "Mark bay work complete so the lift instantly shows Free for the next waiting customer, keeping floor utilization high all day.",
  },
];

export default function GBMSWorkflow() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            End-to-End Floor Workflow
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            How Bay Scheduling Works in <GradientUnderline>4 Simple Steps</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Built for fast-moving Indian auto repair shops where reception, mechanics, and floor supervisors need to stay synced in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EFE9E7] text-primary font-extrabold text-sm">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
