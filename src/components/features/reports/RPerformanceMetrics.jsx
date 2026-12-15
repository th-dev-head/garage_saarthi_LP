import React from "react";
import {
  FaChartLine,
  FaMoneyBillWave,
  FaUsersCog,
  FaExpandArrowsAlt,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const performanceAreas = [
  {
    icon: FaMoneyBillWave,
    title: "Cash Flow & Collections",
    desc: "Monitor Collections Over Time, Expenses Paid, Collections vs Expenses, Net Cash Flow, and Collections by Payment Mode (Cash, UPI, Card, Bank Transfer).",
  },
  {
    icon: FaChartLine,
    title: "Revenue, Profit & Job Value",
    desc: "Compare Billed Revenue vs Expenses, track Net Profit Over Time, Paid vs Pending balances, and Average Job Card Value across any date range.",
  },
  {
    icon: FaUsersCog,
    title: "Job Cards & Staff Workload",
    desc: "Analyze Job Cards Over Time, Paid/Billed Jobs, Workload by Staff, Job Cards by Status, Payment Status, and Top Customers by Revenue.",
  },
  {
    icon: FaExpandArrowsAlt,
    title: "Expandable Charts & Date Presets",
    desc: "Filter workshop performance with quick date presets or custom start/end dates, and click any chart to expand into a full-screen detail view.",
  },
];

export default function RPerformanceMetrics({ bgClass = "bg-white" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Live Workshop Performance
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Interactive <GradientUnderline>Performance Charts</GradientUnderline> Across Every Metric
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Go beyond static tables with GarageSaarthi&apos;s dedicated Performance dashboard—track cash flow, net profit, staff workload, expense categories, and top customers in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {performanceAreas.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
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
