"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaRobot, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { FRONTEND_URL } from "@/src/config/env";
import PlayStoreBadge from "../../common/PlayStoreBadge";
import AppStoreBadge from "../../common/AppStoreBadge";
import { trackEvent } from "@/src/utils/pixel";
import aiCopilotImg from "../../../assets/optimized/ai/ai-copilot-hero.webp";

const sampleQueries = [
  {
    prompt: "How much payment is outstanding right now?",
    module: "Finance & Dues",
    answer: "Reads live unpaid job card & counter-sale balances for your garage only.",
  },
  {
    prompt: "Which spare parts are below reorder level?",
    module: "Inventory Alerts",
    answer: "Checks real stock quantities against minimum reorder thresholds.",
  },
  {
    prompt: "Show job card summary for this week.",
    module: "Job Cards",
    answer: "Summarizes open, in-progress, and completed jobs in IST date boundaries.",
  },
];

export default function AiHero() {
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);

  const handleTrialClick = () => {
    trackEvent("ai_cta_click", {
      page_path: "/features/ai/",
      cta_location: "hero",
      cta_label: "Start 7-Day Free Trial",
      destination: `${FRONTEND_URL}/register`,
    });
    window.open(`${FRONTEND_URL}/register`, "_blank");
  };

  return (
    <section className="relative pt-48 pb-24 md:pt-45 md:pb-32 px-4 lg:px-15 2xl:px-50 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white overflow-hidden flex justify-center">
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3 py-1.5 rounded-full border border-orange-500/20 font-semibold mb-2 inline-block">
              Garage AI Copilot
            </span>
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
              Ask Your Workshop.{" "}
              <span className="relative inline-block">
                Understand Your Business.
                <span className="absolute -bottom-2 left-0 w-full h-[4px] rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]" />
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
              GarageSaarthi&apos;s built-in AI Assistant lets authorized workshop users ask natural-language questions over their live job cards, revenue, pending dues, spare parts stock, customers, appointments, and staff attendance—with strict garage-level data isolation.
            </p>

            <div className="flex flex-wrap gap-4 items-center pt-4">
              <button
                onClick={handleTrialClick}
                className="rounded-full px-6 py-3 text-base font-bold text-white shadow-lg bg-[linear-gradient(92.52deg,#B22F0E_2.1%,#D73D17_105.99%)] hover:opacity-95 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
              >
                Start 7-Day Free Trial
                <FaArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact/"
                onClick={() =>
                  trackEvent("ai_demo_request", {
                    page_path: "/features/ai/",
                    cta_location: "hero",
                  })
                }
                className="rounded-full px-6 py-3 text-sm font-bold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                Book a Demo
              </Link>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <PlayStoreBadge />
              <AppStoreBadge />
            </div>
          </div>

          {/* Right Concept / Capability Preview Card */}
          <div className="flex justify-center md:justify-end w-full">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 md:p-6 shadow-2xl w-full max-w-md lg:max-w-lg space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500" />
                  </span>
                  <FaRobot className="text-amber-400 w-4 h-4" /> Interactive Copilot Preview
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-semibold inline-flex items-center gap-1">
                  <FaShieldAlt className="w-2.5 h-2.5" /> Read-Only Scoped
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/60">
                <img
                  src={typeof aiCopilotImg === "object" ? aiCopilotImg.src : aiCopilotImg}
                  alt="GarageSaarthi AI Workshop Copilot live dashboard and chat interface"
                  width={960}
                  height={540}
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>

              <div className="space-y-2.5">
                {sampleQueries.map((item, idx) => {
                  const isSelected = selectedQueryIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedQueryIdx(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer space-y-1 ${
                        isSelected
                          ? "bg-white/15 border-orange-400/50 shadow-sm"
                          : "bg-white/5 border-white/5 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-wider text-orange-300 font-semibold block">
                        {item.module}
                      </span>
                      <p className="text-xs font-bold text-white">&ldquo;{item.prompt}&rdquo;</p>
                      {isSelected && (
                        <p className="text-[11px] text-slate-200 flex items-start gap-1.5 pt-1">
                          <FaCheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item.answer}</span>
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
