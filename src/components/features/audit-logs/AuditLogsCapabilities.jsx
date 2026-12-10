import React from "react";
import {
  FaHistory,
  FaUserCheck,
  FaExchangeAlt,
  FaMapMarkerAlt,
  FaFilter,
  FaDownload,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const capabilities = [
  {
    icon: FaHistory,
    title: "Create, Update & Delete Tracking",
    desc: "Every create, update, and delete operation across your workshop modules is logged chronologically with clear action summaries.",
  },
  {
    icon: FaExchangeAlt,
    title: "Before & After Field Inspection",
    desc: "Open any log entry to inspect exact field-level changes showing the previous value and updated value side by side.",
  },
  {
    icon: FaUserCheck,
    title: "Staff & Role Attribution",
    desc: "Identify the exact team member behind every change with user name, email, and assigned workshop role.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "IP Address & Location Metadata",
    desc: "Review request origin details including IP address, location, HTTP method, and endpoint for stronger security oversight.",
  },
  {
    icon: FaFilter,
    title: "Entity, Action & Date Range Filters",
    desc: "Quickly narrow down logs by keyword search, action type, module entity, and custom start-to-end date ranges.",
  },
  {
    icon: FaDownload,
    title: "One-Click Audit Log Export",
    desc: "Export filtered workshop audit trails whenever you need internal compliance reviews or management sign-offs.",
  },
];

export default function AuditLogsCapabilities() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Core Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Built for <GradientUnderline>Accountability &amp; Control</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Give workshop owners complete visibility over every critical record change across teams and branches.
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
