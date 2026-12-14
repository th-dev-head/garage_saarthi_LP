import React from "react";
import GradientUnderline from "../../common/GradientUnderline";

const bayPillars = [
  {
    title: "Visual Bay Occupancy Board",
    titleClass: "text-primary font-bold block mb-1",
    desc: "View free, occupied, and maintenance-blocked bays across your entire workshop floor at a glance.",
  },
  {
    title: "Job Card & Bay Linking",
    titleClass: "text-orange-600 font-bold block mb-1",
    desc: "Assign active job cards directly to specific bays and move vehicles between bays as work progresses.",
  },
  {
    title: "Bay Specialization & Types",
    titleClass: "text-emerald-600 font-bold block mb-1",
    desc: "Categorize bays by Mechanical, AC/Electrical, Washing, Alignment, EV, or Bodyshop/Paint Booth.",
  },
  {
    title: "Turnaround & Utilization Metrics",
    titleClass: "text-amber-600 font-bold block mb-1",
    desc: "Measure how long each vehicle stays in a bay and spot idle capacity or overdue jobs early.",
  },
];

export default function BayDefinition() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
              Floor Capacity Optimization
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
              Maximize Every <GradientUnderline>Service Bay</GradientUnderline> &amp; Lift
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
              Without structured bay management, vehicles sit idle waiting for parts, lifts get double-booked, and service advisors lose track of which car is on which bay. GarageSaarthi&apos;s <strong>Bay Manager</strong> brings live floor control to your workshop.
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Configure your workshop bays once, assign job cards and mechanics in one click, and keep vehicles moving smoothly from check-in to final delivery.
            </p>
          </div>

          <div className="bg-slate-50 p-6 md:p-8 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              What GarageSaarthi Bay Manager Delivers:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm">
              {bayPillars.map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className={item.titleClass}>{item.title}</span>
                  <span className="text-slate-600">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
