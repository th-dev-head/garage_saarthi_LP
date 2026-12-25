"use client";

import React from "react";
import { FaArrowRight, FaCheckCircle, FaFilePdf, FaMapMarkerAlt, FaShieldAlt } from "react-icons/fa";
import { FRONTEND_URL } from "@/src/config/env";
import PlayStoreBadge from "../../common/PlayStoreBadge";
import AppStoreBadge from "../../common/AppStoreBadge";
import { trackEvent } from "@/src/utils/pixel";

export default function CPHero() {
  const handleTrialClick = () => {
    trackEvent("customer_portal_feature_trial_cta_click", {
      page_path: "/features/customer-portal/",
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

      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3 py-1.5 rounded-full border border-orange-500/20 font-semibold mb-2 inline-block">
              Self-Service Customer Portal
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              Garage Customer Portal for{" "}
              <span className="relative inline-block">
                OTP Booking &amp; Live Tracking
                <span className="absolute -bottom-2 left-0 w-full h-[4px] rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]" />
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
              Give vehicle owners a dedicated self-service customer portal inside GarageSaarthi. Customers sign in with a passwordless OTP, manage vehicles and expiring documents, discover nearby workshops, book pickup or walk-in slots, track job progress, and download PDF invoices—while internal workshop data stays strictly protected.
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

          {/* Right Preview Card */}
          <div className="flex justify-center md:justify-end w-full">
            <div className="bg-white/10 border border-white/15 rounded-2xl p-6 shadow-2xl w-full max-w-[360px] lg:max-w-md space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div>
                  <span className="text-xs font-bold text-white block">My Garage Portal</span>
                  <span className="text-[11px] text-slate-300">OTP Verified • 2 Linked Workshops</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-1 rounded-full font-semibold">
                  <FaShieldAlt className="w-2.5 h-2.5" /> Isolated
                </span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">MH-12-CD-5678</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-semibold">
                    PUC due in 18d
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">RC, Insurance &amp; Warranty synced in Document Vault</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-orange-300">
                    <FaMapMarkerAlt className="w-3 h-3" /> Pickup &amp; Drop Booked
                  </span>
                  <p className="text-xs font-bold text-white">Out for Pickup • 10:30 AM Slot</p>
                  <p className="text-[11px] text-slate-300">4-digit Pickup OTP verified on arrival</p>
                </div>
                <FaCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 block">Latest Invoice</span>
                  <span className="text-xs font-bold text-white">Paid • PDF Ready to Download</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white bg-[#B02E0C] px-2.5 py-1.5 rounded-lg">
                  <FaFilePdf className="w-3 h-3" /> PDF
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
