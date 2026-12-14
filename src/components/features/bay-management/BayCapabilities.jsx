import React from "react";
import {
  FaThLarge,
  FaCar,
  FaUserCog,
  FaClock,
  FaExchangeAlt,
  FaChartBar,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const capabilities = [
  {
    icon: FaThLarge,
    title: "Live Bay Status Board",
    desc: "Monitor every bay's live state—Available, Occupied, Waiting for Parts, or Under Maintenance—from desktop or mobile.",
  },
  {
    icon: FaCar,
    title: "Direct Job Card Assignment",
    desc: "Link any vehicle job card to a specific bay so advisors and floor supervisors always know where the vehicle is parked.",
  },
  {
    icon: FaUserCog,
    title: "Mechanic & Technician Mapping",
    desc: "Assign primary and helper mechanics to each bay and track active work alongside mechanic clocking timers.",
  },
  {
    icon: FaClock,
    title: "Bay Occupancy & Delay Alerts",
    desc: "Track exact time spent per bay and highlight vehicles exceeding estimated bay turnaround time.",
  },
  {
    icon: FaExchangeAlt,
    title: "Seamless Bay-to-Bay Transfer",
    desc: "Move a job card from a Mechanical Bay to Wheel Alignment, Detailing, or Washing Bay without losing history.",
  },
  {
    icon: FaChartBar,
    title: "Bay Utilization & Throughput Reports",
    desc: "Analyze daily bay occupancy rates, revenue per bay, and peak-hour bottlenecks across single or multi-branch garages.",
  },
];

export default function BayCapabilities() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Core Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Built for <GradientUnderline>High-Throughput Workshops</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Turn chaotic shop floors into organized, predictable repair bays that handle more vehicles every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
