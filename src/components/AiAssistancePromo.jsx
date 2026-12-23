"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaRobot,
  FaSearch,
  FaChartBar,
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";
import aiCopilotImg from "../assets/optimized/ai/ai-copilot-hero.webp";
import aiPartsFinderImg from "../assets/optimized/ai/ai-parts-finder.webp";
import aiReportsImg from "../assets/optimized/ai/ai-reports-builder.webp";

const AI_MODES = [
  {
    id: "copilot",
    tabLabel: "AI Workshop Copilot",
    icon: FaRobot,
    image: aiCopilotImg,
    alt: "GarageSaarthi AI Workshop Copilot answering live job card, revenue, and stock questions",
    badge: "Live Workshop Q&A",
    title: "Ask Questions Over Your Live Workshop Data",
    description:
      "Check today's job cards, pending customer dues, low-stock alerts, and staff attendance in plain language—scoped strictly to your own garage.",
    samplePrompt: "How much payment is pending from completed job cards this week?",
    sampleReply:
      "Read-only AI scans your garage's unpaid invoices and returns customer-wise dues in seconds.",
    bullets: [
      "Instant answers on job cards, revenue & collections",
      "Strict garage-level isolation (read-only & secure)",
      "Works across desktop web and Android/iOS apps",
    ],
  },
  {
    id: "parts",
    tabLabel: "AI Parts Finder",
    icon: FaSearch,
    image: aiPartsFinderImg,
    alt: "GarageSaarthi AI Spare Parts Finder identifying car brake disc and oil filter from photo",
    badge: "Photo & Make/Model ID",
    title: "Identify Spare Parts by Photo or Vehicle Model",
    description:
      "Upload a photo of any damaged part or search by Make, Model, Year, and Variant to get part names, estimated INR price ranges, and stock matches.",
    samplePrompt: "Identify this front brake pad & check matching stock in inventory",
    sampleReply:
      "Matches part category, estimated OEM/OES INR pricing, and available workshop stock.",
    bullets: [
      "Upload part photo for instant AI identification",
      "Search by Make, Model, Year & Variant",
      "Compare OEM, OES & in-house inventory options",
    ],
  },
  {
    id: "reports",
    tabLabel: "AI Custom Reports",
    icon: FaChartBar,
    image: aiReportsImg,
    alt: "GarageSaarthi AI Workshop Reports and Analytics with PDF and Excel export",
    badge: "1-Click PDF & Excel",
    title: "Build Visual Business Reports in Seconds",
    description:
      "Track 3-to-12 month revenue, expense, and profit trends with interactive charts, then export custom workshop reports to PDF or Excel.",
    samplePrompt: "Generate monthly profit, top customers & inventory summary report",
    sampleReply:
      "Compiles interactive bar/pie charts and exports a formatted PDF or Excel sheet in 1 click.",
    bullets: [
      "Revenue, expense & net profit trend charts",
      "Include Job Cards, Top Customers & Staff KPIs",
      "Instant PDF and Excel download for owners & CAs",
    ],
  },
];

export default function AiAssistancePromo({ bgClass = "bg-slate-50" }) {
  const [activeId, setActiveId] = useState("copilot");
  const activeMode = AI_MODES.find((m) => m.id === activeId) || AI_MODES[0];

  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EFE9E7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
            <FaRobot className="w-3.5 h-3.5" />
            Built-In Garage AI Copilot
          </span>
          <h2 className="mt-3 text-2xl md:text-4xl font-bold text-[#111827] leading-tight">
            Meet Your Smart{" "}
            <span className="relative inline-block">
              AI Workshop Assistant
              <span className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]" />
            </span>
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#6B7280] leading-relaxed">
            Save hours of manual checking. Ask questions over live job cards, identify spare parts by photo, and export custom PDF/Excel reports from one AI workspace.
          </p>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
          role="tablist"
          aria-label="Explore GarageSaarthi AI capabilities"
        >
          {AI_MODES.map((mode) => {
            const Icon = mode.icon;
            const isActive = mode.id === activeMode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(mode.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#B02E0C] text-white border-[#B02E0C] shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-[#B02E0C]/40 hover:text-[#B02E0C]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Showcase Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Visual */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 shadow-xs">
                <img
                  src={typeof activeMode.image === "object" ? activeMode.image.src : activeMode.image}
                  alt={activeMode.alt}
                  loading="lazy"
                  width={960}
                  height={540}
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>
            </div>

            {/* Right Interactive Details */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B02E0C] bg-[#EFE9E7] px-3 py-1 rounded-full">
                  {activeMode.badge}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                  <FaShieldAlt className="w-3 h-3" />
                  Garage-Isolated Data
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-[#111827]">
                {activeMode.title}
              </h3>

              <p className="text-sm md:text-base text-[#6B7280] leading-relaxed">
                {activeMode.description}
              </p>

              {/* Sample Prompt Preview */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                <p className="text-[11px] uppercase tracking-wider text-[#B02E0C] font-bold">
                  Example Query
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#111827]">
                  &ldquo;{activeMode.samplePrompt}&rdquo;
                </p>
                <p className="text-xs text-[#6B7280] pt-2 border-t border-slate-200/80">
                  {activeMode.sampleReply}
                </p>
              </div>

              <ul className="space-y-2">
                {activeMode.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <FaCheckCircle className="w-4 h-4 text-[#B02E0C] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/features/ai/"
                  className="rounded-full bg-[linear-gradient(92.52deg,#B22F0E_2.1%,#D73D17_105.99%)] hover:opacity-95 text-white px-6 py-2.5 text-sm font-bold transition-all inline-flex items-center gap-2 shadow-sm"
                >
                  Explore AI Garage Copilot
                  <FaArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact/"
                  className="text-sm font-bold text-[#B02E0C] hover:underline inline-flex items-center gap-1"
                >
                  Book Free AI Demo
                  <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
