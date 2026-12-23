"use client";

import React from "react";
import Link from "next/link";
import {
  FaShieldAlt,
  FaQrcode,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";
import Button from "../../common/Button";
import { FRONTEND_URL } from "@/src/config/env";
import { trackEvent } from "@/src/utils/pixel";

export default function GPHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1a1c23] via-[#12141a] to-[#0d0e12] text-white pt-40 pb-20 md:pt-48 md:pb-28 px-4 lg:px-15 2xl:px-50 flex justify-center">
      {/* Background glow & grid accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(176,46,12,0.18),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,100,60,0.12),transparent_40%)] pointer-events-none" />

      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full relative z-10 space-y-12">
        {/* Top Announcement Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-primary-light text-xs md:text-sm font-semibold backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <FaShieldAlt className="text-primary w-3.5 h-3.5" />
            <span>QR-Enabled Vehicle Exit Security &amp; Clearance Engine</span>
          </div>
        </div>

        {/* Hero Title & Subheading */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15]">
            Smart Digital <GradientUnderline>Gate Pass &amp; Vehicle Release</GradientUnderline> Software
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg lg:text-xl font-normal max-w-3xl mx-auto leading-relaxed">
            Eliminate unauthorized vehicle drive-aways, unpaid customer exits, and lost paper gate slips. Generate cryptographic QR gate passes in 1-click, verify payment clearance in 2 seconds on any smartphone, and maintain an immutable exit audit ledger.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              variant="hero"
              className="w-full sm:w-auto text-sm md:text-base px-8 py-3.5 !rounded-full shadow-lg hover:shadow-primary/30 font-bold"
              onClick={() => {
                trackEvent("Lead");
                window.open(`${FRONTEND_URL}/signup`, "_blank");
              }}
            >
              Generate Free QR Gate Pass
              <FaArrowRight className="w-3.5 h-3.5 ml-2 inline-block" />
            </Button>
            <Link
              href="#interactive-demo"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/20 transition-all text-center backdrop-blur-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <FaQrcode className="text-primary-light" />
              Watch Live QR Scan Demo
            </Link>
          </div>

          {/* Micro Value Badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300 pt-2 font-medium">
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400 w-3.5 h-3.5" /> Zero Guard App Login Required
            </span>
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400 w-3.5 h-3.5" /> Thermal 2-Inch/3-Inch &amp; A4 Print
            </span>
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400 w-3.5 h-3.5" /> Unpaid Bill Exit Blocking
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
