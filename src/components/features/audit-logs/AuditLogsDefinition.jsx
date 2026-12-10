import React from "react";
import GradientUnderline from "../../common/GradientUnderline";

const auditPillars = [
  {
    title: "Create, Update & Delete Trail",
    titleClass: "text-primary font-bold block mb-1",
    desc: "Automatically logs every record creation, edit, and deletion across workshop modules.",
  },
  {
    title: "Field-Level Before & After",
    titleClass: "text-orange-600 font-bold block mb-1",
    desc: "Inspect exact field changes side by side so nothing gets modified silently.",
  },
  {
    title: "User, Role & IP Context",
    titleClass: "text-emerald-600 font-bold block mb-1",
    desc: "See which user performed the action along with their role, email, IP address, and location.",
  },
  {
    title: "Fast Filtering & Export",
    titleClass: "text-amber-600 font-bold block mb-1",
    desc: "Filter logs by search term, action type, entity, or date range and export records anytime.",
  },
];

export default function AuditLogsDefinition() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
              Full Operational Transparency
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
              Know Exactly <GradientUnderline>Who Changed What</GradientUnderline> &amp; When
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
              In busy multi-staff workshops, price edits, deleted entries, or status changes can create confusion. GarageSaarthi&apos;s <strong>Audit Logs</strong> keep a tamper-evident activity record for workshop admins.
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Review every modification with clear summaries, user attribution, timestamps, IP/location metadata, and exact before-and-after field values in one place.
            </p>
          </div>

          <div className="bg-slate-50 p-6 md:p-8 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              What GarageSaarthi Audit Logs Capture:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm">
              {auditPillars.map((item, idx) => (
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
