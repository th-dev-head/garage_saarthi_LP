import React from "react";
import { FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const painPoints = [
  {
    problem: "Vehicles Waiting Outside While Lifts Sit Idle",
    impact:
      "Service advisors cannot see which bay just cleared up, costing 2–3 lost vehicle turnarounds every week.",
  },
  {
    problem: "Double-Booked Lifts & Floor Confusion",
    impact:
      "Mechanics argue over bay priority and waste 15–20 minutes shifting cars around the workshop floor.",
  },
  {
    problem: "No Visibility Into Bay Bottlenecks",
    impact:
      "A car waiting for spare parts blocks a high-revenue mechanical lift for hours without anyone noticing.",
  },
  {
    problem: "Zero Data on Revenue Per Bay",
    impact:
      "Garage owners cannot tell which service bays generate profit and which bay types need more capacity.",
  },
];

const roiOutcomes = [
  "Higher daily vehicle throughput without adding new lifts or floor space",
  "Instant floor visibility for service advisors, floor supervisors, and owners",
  "Clear separation between active repair bays and parts-hold parking",
  "Accurate bay-level turnaround benchmarks across single or multi-branch garages",
];

export default function GBMSProblemROI() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Why Indian Workshops Lose Floor Revenue
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Stop Losing Daily Jobs to <GradientUnderline>Unorganized Bays</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Every unutilized hour on a hydraulic lift or alignment rack directly cuts your workshop&apos;s monthly billing. Replace whiteboard guesswork with structured bay scheduling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200/80 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FaExclamationTriangle className="text-amber-600 w-5 h-5" />
              Common Workshop Floor Bottlenecks
            </h3>
            <div className="space-y-4">
              {painPoints.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-1"
                >
                  <p className="font-bold text-slate-900 text-sm">{item.problem}</p>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                    {item.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-orange-400 font-semibold">
                The GarageSaarthi Advantage
              </span>
              <h3 className="text-xl md:text-2xl font-bold leading-snug">
                Turn Existing Workshop Bays Into a Predictable Revenue Engine
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Whether you run a 4-bay neighborhood car garage or a 25-bay multi-city service center, GarageSaarthi aligns your bay capacity with incoming job cards and mechanic availability.
              </p>
              <ul className="space-y-3 pt-2">
                {roiOutcomes.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <FaCheckCircle className="text-emerald-400 w-4 h-4 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
              <div>
                <p className="text-xl md:text-2xl font-extrabold text-orange-400">0</p>
                <p className="text-[11px] text-slate-300">Double-Booked Bays</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-extrabold text-emerald-400">1-Click</p>
                <p className="text-[11px] text-slate-300">Bay Transfer</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-extrabold text-blue-400">Live</p>
                <p className="text-[11px] text-slate-300">Floor Visibility</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
