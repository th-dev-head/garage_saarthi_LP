import React from "react";
import { FaUserTie, FaUserCog, FaHeadset, FaBoxes } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const roles = [
  {
    icon: FaUserTie,
    role: "Workshop Owners",
    summary: "Get instant clarity on daily collections, pending customer dues, and monthly revenue trends without waiting for end-of-day manual tallies.",
    highlights: ["Today vs. last month revenue checks", "Outstanding dues visibility", "Multi-metric overview in seconds"],
  },
  {
    icon: FaUserCog,
    role: "Garage Managers",
    summary: "Monitor active job cards, completed work volume, and daily staff attendance from one conversational thread while on the shop floor.",
    highlights: ["Open & in-progress job counts", "Daily attendance & team overview", "Saved conversation history"],
  },
  {
    icon: FaHeadset,
    role: "Service Advisors",
    summary: "Look up customer records, vehicle counts, upcoming appointments, and due service alerts in seconds when speaking with car owners.",
    highlights: ["Fast customer lookup by name/phone", "Upcoming appointment checks", "Service alert summaries"],
  },
  {
    icon: FaBoxes,
    role: "Parts & Store Staff",
    summary: "Identify out-of-stock items and spare parts running below reorder levels before a bay gets delayed waiting for parts.",
    highlights: ["Low-stock spare part alerts", "Zero-stock item checks", "Faster reorder planning"],
  },
];

export default function AiRoleBenefits() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Built for Every Team Role
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Who Benefits from{" "}
            <GradientUnderline>GarageSaarthi AI Copilot</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Whether you run a single-bay service center or a busy multi-staff workshop, every team member gets faster answers within your garage&apos;s authenticated scope.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.role}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.summary}</p>
                </div>
                <ul className="space-y-1.5 border-t border-slate-200/80 pt-3">
                  {item.highlights.map((pt) => (
                    <li key={pt} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
