"use client";

import React from "react";
import { FaArrowRight, FaThLarge } from "react-icons/fa";
import { FRONTEND_URL } from "@/src/config/env";
import PlayStoreBadge from "../../common/PlayStoreBadge";
import AppStoreBadge from "../../common/AppStoreBadge";
import { trackEvent } from "@/src/utils/pixel";

const bayHeroEntries = [
  {
    label: "BAY #01 • MECHANICAL LIFT (OCCUPIED)",
    title: "MH12AB4821 • Job Card #JC-2084 • Mechanic: Vikram S.",
    titleClass: "text-xs font-bold text-amber-400 block",
  },
  {
    label: "BAY #02 • EXPRESS SERVICE (FREE)",
    title: "Ready for Next Vehicle • Avg Turnaround: 42 mins",
    titleClass: "text-xs font-bold text-emerald-400 block",
  },
  {
    label: "BAY #03 • BODYSHOP / PAINT BOOTH (IN PROGRESS)",
    title: "DL08CX1902 • Estimated Release: Today 5:30 PM",
    titleClass: "text-xs text-blue-400 font-semibold block",
  },
];

export default function BayHero() {
  const handleTrialClick = () => {
    trackEvent("bay_management_feature_trial_cta_click", {
      page_path: "/features/bay-management/",
      cta_location: "hero",
      cta_label: "Start 7-Day Free Trial",
      destination: `${FRONTEND_URL}/register`,
    });
    window.open(`${FRONTEND_URL}/register`, "_blank");
  };

  return (
    <section className="relative pt-48 pb-24 md:pt-45 md:pb-32 px-4 lg:px-15 2xl:px-50 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white overflow-hidden flex justify-center">
      {/* Decorative Blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Hero Left Info */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3 py-1.5 rounded-full border border-orange-500/20 font-semibold mb-2 inline-block">
              Workshop Floor &amp; Bay Control
            </span>
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
              Smart Workshop{" "}
              <span className="relative inline-block">
                Bay Manager &amp; Allocation
                <span className="absolute -bottom-2 left-0 w-full h-[4px] rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]" />
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
              See every service bay in real time. Assign vehicles and job cards to specific mechanical, electrical, detailing, or washing bays, track bay occupancy duration, and eliminate workshop floor bottlenecks.
            </p>

            <div className="flex flex-wrap gap-4 items-center pt-4">
              <button
                onClick={handleTrialClick}
                className="rounded-full px-6 py-3 text-base font-bold text-white shadow-lg bg-[linear-gradient(92.52deg,#B22F0E_2.1%,#D73D17_105.99%)] hover:opacity-95 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
              >
                Start 7-Day Free Trial
                <FaArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-4">
                <PlayStoreBadge />
                <AppStoreBadge />
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="flex justify-center md:justify-end w-full">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl w-full max-w-[340px] lg:max-w-md">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <FaThLarge className="text-amber-400 w-4 h-4" /> Live Bay Board
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-semibold">
                  Real-Time Status
                </span>
              </div>
              <div className="space-y-4">
                {bayHeroEntries.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1"
                  >
                    <span className="text-[10px] text-slate-400 font-semibold block">
                      {block.label}
                    </span>
                    <span className={block.titleClass}>{block.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
