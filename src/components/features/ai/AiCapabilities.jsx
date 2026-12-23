import React from "react";
import {
  FaClipboardList,
  FaRupeeSign,
  FaExclamationCircle,
  FaBoxes,
  FaUsers,
  FaCar,
  FaCalendarCheck,
  FaUserClock,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const capabilities = [
  {
    icon: FaClipboardList,
    title: "Job Card Summaries",
    desc: "Ask for open, in-progress, or completed job cards across Today, Yesterday, This Week, This Month, or custom date ranges.",
  },
  {
    icon: FaRupeeSign,
    title: "Revenue & Collections",
    desc: "Review job card billing, counter sales, extra income, and workshop expenses calculated from your live database records.",
  },
  {
    icon: FaExclamationCircle,
    title: "Pending Customer Dues",
    desc: "Quickly list unpaid balances and outstanding customer invoices without manually opening multiple reports.",
  },
  {
    icon: FaBoxes,
    title: "Low-Stock Inventory Alerts",
    desc: "Check which spare parts are out of stock or below their reorder level so your parts team can restock on time.",
  },
  {
    icon: FaUsers,
    title: "Customer Lookups & Stats",
    desc: "Search customer records by name or phone number and get total customer counts scoped to your workshop.",
  },
  {
    icon: FaCar,
    title: "Vehicle Records & Stats",
    desc: "Check registered vehicle counts and look up vehicle details linked to your garage's service records.",
  },
  {
    icon: FaCalendarCheck,
    title: "Appointments & Service Alerts",
    desc: "Ask about upcoming bookings and scheduled service reminders due for follow-up.",
  },
  {
    icon: FaUserClock,
    title: "Staff & Attendance Overview",
    desc: "View staff counts and daily attendance summaries directly inside the authenticated assistant.",
  },
];

export default function AiCapabilities() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Live Read-Only Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            What You Can Ask{" "}
            <GradientUnderline>GarageSaarthi AI</GradientUnderline> Today
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Instead of guessing answers, the assistant queries allowlisted, read-only tools over your garage&apos;s own structured records.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:border-primary/30 hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
