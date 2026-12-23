import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const comparisonRows = [
  {
    aspect: "Checking Free Bays",
    manual: "Walk onto the shop floor or shout to ask mechanics",
    digital: "Instant live color-coded bay board on desktop & mobile",
  },
  {
    aspect: "Job Card Tracking",
    manual: "Paper job cards clipped on windshields or lost at reception",
    digital: "Every active job card directly linked to its current bay",
  },
  {
    aspect: "Bay-to-Bay Movement",
    manual: "Advisors lose track when a car moves from lift to washing",
    digital: "1-click bay transfer with full stage-by-stage timestamps",
  },
  {
    aspect: "Idle & Bottleneck Alerts",
    manual: "Cars sit on lifts for hours waiting for parts unnoticed",
    digital: "Live bay timer + Parts Hold status highlights delays early",
  },
  {
    aspect: "Utilization Analytics",
    manual: "No record of daily bay hours or revenue per lift",
    digital: "Daily & monthly bay occupancy and throughput reports",
  },
];

const connectedModules = [
  {
    title: "Job Card Management",
    desc: "Assign any newly opened job card directly to an available bay and view bay history inside the job card timeline.",
    href: "/features/job-card-management/",
  },
  {
    title: "Mechanic Clocking",
    desc: "Pair bay occupancy with technician clock-in/clock-out timers to measure both bay time and actual wrench time.",
    href: "/features/mechanic-clocking/",
  },
  {
    title: "Appointments & Pickup-Drop",
    desc: "Pre-plan bay capacity for incoming booked appointments so scheduled customers never wait for a lift.",
    href: "/features/appointments/",
  },
  {
    title: "Multi-Branch Management",
    desc: "Compare bay occupancy and daily throughput across all your garage branches from one admin login.",
    href: "/features/branches/",
  },
];

export default function BayComparisonAndIntegrations() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full space-y-16">
        {/* Comparison Table */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Whiteboard vs Digital Floor Control
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
              Why Workshops Replace Whiteboards with{" "}
              <GradientUnderline>Bay Manager</GradientUnderline>
            </h2>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-900 border-b border-slate-200 text-xs md:text-sm">
                  <th className="p-4 font-bold">Workshop Operation</th>
                  <th className="p-4 font-bold text-slate-500">Manual Whiteboard / Registers</th>
                  <th className="p-4 font-bold text-[#B02E0C]">GarageSaarthi Bay Manager</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs md:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    <td className="p-4 font-bold text-slate-900">{row.aspect}</td>
                    <td className="p-4 text-slate-600">{row.manual}</td>
                    <td className="p-4 text-slate-800 font-medium">{row.digital}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Connected Modules */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <h3 className="text-xl md:text-3xl font-bold text-text-dark">
              Connected Across Your Entire Workshop Workflow
            </h3>
            <p className="text-slate-600 text-sm md:text-base">
              Bay Manager works natively with the rest of GarageSaarthi—no separate spreadsheets or third-party tools needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {connectedModules.map((mod, idx) => (
              <Link
                key={idx}
                href={mod.href}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-primary/30 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-slate-900">{mod.title}</h4>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  Explore Module <FaArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
