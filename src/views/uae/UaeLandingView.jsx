"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Users, Building2, ArrowRight } from "lucide-react";
import fireIcon from "@/src/assets/pricing/fire.svg";
import ellipseIcon from "@/src/assets/pricing/ellipse.svg";
import {
  FaArrowRight,
  FaCar,
  FaClipboardList,
  FaCubes,
  FaFileInvoiceDollar,
  FaCalendarCheck,
  FaUsersCog,
  FaChartLine,
  FaCodeBranch,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";
import PageLayout from "@/src/components/common/PageLayout";
import GradientUnderline from "@/src/components/common/GradientUnderline";
import AccordionFAQ from "@/src/components/common/AccordionFAQ";
import PromoCTA from "@/src/components/common/PromoCTA";
import PlayStoreBadge from "@/src/components/common/PlayStoreBadge";
import AppStoreBadge from "@/src/components/common/AppStoreBadge";
import UaeDemoForm from "@/src/components/uae/UaeDemoForm";
import UaeVisualHighlight from "@/src/components/uae/UaeVisualHighlight";
import { UAE_LANDING_FAQS, UAE_MARKET_CONFIG, UAE_PLANS } from "@/src/data/uaePlans";
import { subscriptionApi } from "@/src/api/subscription";
import { FRONTEND_URL } from "@/src/config/env";
import { trackUaeEvent } from "@/src/utils/pixel";

const coreCapabilities = [
  {
    icon: FaCar,
    title: "Customer, Vehicle & Policy Records",
    desc: "Store owner contacts, plate numbers, odometer logs, insurance policy details, and complete vehicle service history searchable in seconds.",
  },
  {
    icon: FaClipboardList,
    title: "Digital Job Cards & Inspections",
    desc: "Capture complaints, optional inline inspection reports with damage photos, Free Text line items, versioned estimates, and customer approval links.",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "AED Invoicing, TRN & IBAN PDFs",
    desc: "Generate clean AED invoices where you can add your TRN, IBAN & SWIFT/BIC bank details, use the Auto Round-Off ON/OFF toggle, and download Bulk ZIP exports.",
  },
  {
    icon: FaCubes,
    title: "Multi-Godown Parts & AI Finder",
    desc: "Track shop and godown stock levels, flexible job card stock fetch modes, optional fast-add fields, 1-click duplicate items, and AI photo part lookup.",
  },
  {
    icon: FaCalendarCheck,
    title: "Appointments & WhatsApp Updates",
    desc: "Schedule service appointments, share PDF estimates and bills via WhatsApp, and send automated follow-ups for periodic maintenance.",
  },
  {
    icon: FaUsersCog,
    title: "Staff Roles, Report Studio & AI",
    desc: "Control advisor and technician permissions, explore 8 built-in reports with multi-sheet Excel exports, and ask AI Copilot for live KPI charts.",
  },
];

const workflowSteps = [
  { step: "01", title: "Set Up Your Workshop", desc: "Configure your garage profile, staff roles, and service catalog." },
  { step: "02", title: "Add Customers & Vehicles", desc: "Register vehicle details, odometer logs, and customer contacts." },
  { step: "03", title: "Create Digital Job Cards", desc: "Record complaints, intake condition, and inspection photos." },
  { step: "04", title: "Track Parts & Labour", desc: "Issue spare parts from inventory and assign tasks to technicians." },
  { step: "05", title: "Prepare Estimate & Invoice", desc: "Share itemized AED estimates and convert completed jobs to invoices." },
  { step: "06", title: "Review History & Reports", desc: "Access lifetime vehicle history and daily workshop activity reports." },
];

const workshopSegments = [
  "Independent Mechanical Garages",
  "Multi-Service Workshops",
  "Premium & Specialist Workshops",
  "Tyre & Quick-Service Centres",
  "Body & Paint Shops",
  "Detailing & PPF Centres",
  "Fleet Maintenance Workshops",
];

export default function UaeLandingView() {
  const [plans, setPlans] = useState(UAE_PLANS);
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState("professional");

  useEffect(() => {
    let active = true;
    subscriptionApi.getPublicPricing("AE").then((resp) => {
      if (!active || !resp?.success || !Array.isArray(resp.data?.plans) || resp.data.plans.length === 0) {
        return;
      }
      const PLAN_ORDER = { starter: 0, professional: 1, business: 2, enterprise: 3 };
      const mapped = resp.data.plans
        .map((p, idx) => {
          const key = (p.planKey || p.name || "").toLowerCase();
          const fallback =
            UAE_PLANS.find(
              (u) => u.id === key || u.name.toLowerCase() === (p.name || "").toLowerCase()
            ) || {};
          return {
            ...fallback,
            id: p.planKey || fallback.id || String(p._id || idx),
            name: p.name || fallback.name,
            tagline: p.description || fallback.tagline,
            monthlyPrice: p.isEnterprise ? null : (p.monthlyPrice ?? fallback.monthlyPrice),
            annualPrice: p.isEnterprise ? null : (p.annualPrice ?? fallback.annualPrice),
            customPriceLabel: p.isEnterprise ? "Custom" : fallback.customPriceLabel,
            staffLimit: p.maxStaffLabel || fallback.staffLimit,
            branchLimit: p.maxBranchLabel || fallback.branchLimit,
            highlights:
              Array.isArray(p.features) && p.features.length > 0
                ? p.features
                : fallback.highlights || [],
            popular: Boolean(p.isPopular || fallback.popular),
          };
        })
        .sort(
          (a, b) =>
            (PLAN_ORDER[(a.id || "").toLowerCase()] ?? 99) -
            (PLAN_ORDER[(b.id || "").toLowerCase()] ?? 99)
        );
      setPlans(mapped);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleTrialClick = () => {
    trackUaeEvent("start_trial_click", {
      cta_location: "uae_hero",
      page_type: "uae_landing",
    });
    window.open(`${FRONTEND_URL}/register`, "_blank");
  };

  const activeIndex = Math.max(
    0,
    plans.findIndex((p) => (p.id || "").toLowerCase() === selectedPlanId)
  );
  const displayPlans =
    plans.length >= 3
      ? [
          plans[(activeIndex - 1 + plans.length) % plans.length],
          plans[activeIndex],
          plans[(activeIndex + 1) % plans.length],
        ]
      : plans;

  return (
    <PageLayout>
      {/* 1. Hero */}
      <section className="relative pt-48 pb-24 md:pt-52 md:pb-32 px-4 lg:px-15 2xl:px-50 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white overflow-hidden flex justify-center">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-full lg:max-w-5xl w-full relative z-10 text-center flex flex-col items-center space-y-6">
          <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3.5 py-1.5 rounded-full border border-orange-500/20 font-semibold inline-block">
            United Arab Emirates • AED Pricing
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl">
            Garage Management Software for{" "}
            <GradientUnderline>Automotive Workshops in the UAE</GradientUnderline>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
            GarageSaarthi helps automotive workshops across Dubai, Abu Dhabi, Sharjah, and the Emirates manage customers, vehicles, digital job cards, estimates, inventory, and AED invoicing in one connected system.
          </p>

          <div className="flex flex-wrap gap-4 justify-center items-center pt-2">
            <button
              type="button"
              onClick={handleTrialClick}
              className="rounded-full px-7 py-3.5 text-sm md:text-base font-bold text-white shadow-lg bg-[linear-gradient(92.52deg,#B22F0E_2.1%,#D73D17_105.99%)] hover:opacity-95 active:scale-[0.98] cursor-pointer inline-flex items-center gap-2"
            >
              Start 7-Day Free Trial
              <FaArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#uae-demo-form"
              className="rounded-full px-7 py-3.5 text-sm md:text-base font-semibold border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              Book a Free Demo
            </a>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <PlayStoreBadge />
            <AppStoreBadge />
          </div>
        </div>
      </section>

      {/* 2. Workshop Operations in One System */}
      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Connected Workshop Operations
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark leading-tight">
              Replace Paper Registers &amp;{" "}
              <GradientUnderline>Scattered Spreadsheets</GradientUnderline>
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Many independent garages still track vehicle intake on paper pads, repair notes in chat threads, spare parts in spreadsheets, and bills in separate folders. When a customer asks for past service history or job status, teams lose valuable floor time searching.
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              GarageSaarthi connects every customer, vehicle, job card, part, estimate, invoice, and follow-up record inside one organized system accessible on desktop and mobile.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Built for Multi-Segment UAE Workshops
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm">
              {workshopSegments.map((seg, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center gap-2.5 font-semibold text-slate-800"
                >
                  <FaCheckCircle className="text-primary w-4 h-4 shrink-0" />
                  <span>{seg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Capabilities */}
      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Core Capabilities
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
              Everything Needed to Run Your{" "}
              <GradientUnderline>UAE Garage Daily</GradientUnderline>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreCapabilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5 UAE Visual Showcase */}
      <UaeVisualHighlight bgClass="bg-white" />

      {/* 4. How It Works */}
      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Workshop Workflow
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
              How GarageSaarthi Works From <GradientUnderline>Intake to Invoice</GradientUnderline>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((st, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#EFE9E7] text-primary font-extrabold text-xs">
                  {st.step}
                </span>
                <h3 className="text-base md:text-lg font-bold text-slate-900">{st.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AED Pricing Summary */}
      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Transparent UAE Plans ({UAE_MARKET_CONFIG.priceNote})
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
              Simple <GradientUnderline>AED Pricing</GradientUnderline> for Every Workshop Size
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Start with a {UAE_MARKET_CONFIG.trialDays}-day free trial. {UAE_MARKET_CONFIG.annualOfferLabel} on annual billing.
            </p>

            {/* Monthly / Annual Toggle */}
            <div className="flex justify-center pt-2">
              <div className="inline-flex items-center bg-white p-1 rounded-full border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setBillingPeriod("monthly")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    billingPeriod === "monthly"
                      ? "bg-[#B02E0C] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingPeriod("annual")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    billingPeriod === "annual"
                      ? "bg-[#B02E0C] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Annual (2 Months Free)
                </button>
              </div>
            </div>

            {/* Plan Selector Tabs */}
            <div className="flex justify-center pt-1">
              <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white p-1.5 rounded-full border border-slate-200 shadow-xs">
                {plans.map((plan) => {
                  const isActive =
                    (plan.id || "").toLowerCase() ===
                    (plans[activeIndex]?.id || "").toLowerCase();
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlanId((plan.id || "").toLowerCase())}
                      className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#B02E0C] text-white shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {plan.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3-Card Carousel Layout (Matched to India PricingCard) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            {displayPlans.map((plan) => {
              const price =
                billingPeriod === "annual" ? plan.annualPrice : plan.monthlyPrice;
              const isEnterprise = !price;
              const isTarget =
                (plan.id || "").toLowerCase() ===
                (plans[activeIndex]?.id || "").toLowerCase();

              return (
                <div
                  key={plan.id}
                  onClick={() => {
                    if (!isTarget) setSelectedPlanId((plan.id || "").toLowerCase());
                  }}
                  className={`relative transition-all duration-500 ease-in-out w-full border rounded-[28px] overflow-hidden flex flex-col h-full ${
                    isTarget
                      ? "lg:scale-105 z-10 shadow-2xl"
                      : "lg:scale-95 lg:opacity-85 shadow-sm cursor-pointer"
                  }`}
                  style={{ borderColor: isTarget ? "#FFCFC3" : "#F6F6F6" }}
                >
                  {isTarget && (
                    <img
                      src={ellipseIcon}
                      alt="ellipse background"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
                    />
                  )}

                  <div className="relative z-10 h-full w-full bg-white p-4 flex flex-col">
                    <div
                      className="relative p-5 space-y-4 rounded-[28px] mb-2"
                      style={{
                        backgroundColor: isTarget ? "#F0E6E2" : "#F6F6F6",
                      }}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 left-6 bg-[#B02E0C] text-white px-3 py-0.5 rounded-b-lg text-[11px] tracking-widest font-normal">
                          Most Popular
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                          {plan.name}
                        </h3>
                        {!isEnterprise && (
                          <div className="flex items-center gap-1 py-1 px-3 bg-white rounded-full border border-white/20 text-[11px] font-semibold text-slate-800 shrink-0 shadow-2xs">
                            {billingPeriod === "annual" ? (
                              <>
                                <img src={fireIcon} className="h-3 w-3" alt="fire icon" /> 2 Months Free
                              </>
                            ) : (
                              "7-Day Trial"
                            )}
                          </div>
                        )}
                      </div>

                      {isEnterprise ? (
                        <div className="space-y-1">
                          <div className="text-3xl font-semibold text-slate-900">
                            {plan.customPriceLabel || "Custom"}
                          </div>
                          <p className="text-[13px] text-[#626366] font-normal">
                            {plan.tagline || "More than 5 branches & custom SLAs"}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`whitespace-nowrap text-slate-900 ${
                                isTarget
                                  ? "font-semibold text-3xl sm:text-4xl"
                                  : "font-medium text-2xl sm:text-3xl"
                              }`}
                            >
                              AED {Number(price).toLocaleString("en-AE")}
                            </span>
                            <div className="bg-white px-2.5 py-[2px] rounded-full border border-white/20 shadow-sm whitespace-nowrap">
                              <span className="text-slate-800 text-[12px]">
                                /{billingPeriod === "annual" ? "year" : "month"}
                              </span>
                            </div>
                          </div>
                          <p className="text-[13px] text-[#626366] font-normal">
                            {billingPeriod === "annual"
                              ? UAE_MARKET_CONFIG.annualOfferLabel
                              : plan.tagline || "Best Value for your workshop"}
                          </p>
                        </div>
                      )}

                      <div className="pt-1">
                        <Link
                          href="/uae/pricing/"
                          onClick={(e) => e.stopPropagation()}
                          className={`w-full py-2.5 px-4 rounded-full font-bold text-[13px] transition-all flex items-center justify-center gap-1.5 ${
                            isEnterprise
                              ? "text-[#B02E0C] border border-[#B02E0C] bg-white hover:bg-orange-50"
                              : isTarget
                              ? "bg-[#B02E0C] text-white hover:bg-[#B83520]"
                              : "border border-[#0F172A] text-[#0F172A] bg-white hover:bg-slate-50"
                          }`}
                        >
                          {isEnterprise ? (
                            <>
                              View Full Plan Details <ArrowRight className="h-4 w-4" />
                            </>
                          ) : (
                            "View Full Plan Details"
                          )}
                        </Link>
                      </div>
                    </div>

                    <div className="p-4 flex-grow">
                      <p className="text-[15px] font-bold text-[#080B23] mb-2">Features</p>
                      {!isEnterprise && (
                        <div className="flex items-center gap-2 text-xs text-slate-600 mb-3 pb-2 border-b border-[#EFEFEF]/60">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <Users className="h-3.5 w-3.5 text-[#B02E0C] shrink-0" />
                            {plan.staffLimit
                              .replace("Up to ", "")
                              .replace(" internal staff users", " Staff")}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 font-medium">
                            <Building2 className="h-3.5 w-3.5 text-[#B02E0C] shrink-0" />
                            {plan.branchLimit}
                          </span>
                        </div>
                      )}
                      <div className="space-y-0">
                        {(plan.highlights || []).map((h, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 border-b border-[#EFEFEF]/60 py-2.5 last:border-0"
                          >
                            <div className="w-5 h-5 rounded-full bg-[#B02E0C]/10 flex items-center justify-center flex-shrink-0">
                              <Check className="h-3 w-3 text-[#B02E0C] stroke-[4px]" />
                            </div>
                            <span className="text-[13px] font-normal text-[#080B23]">
                              {h}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. UAE Availability & Remote Onboarding */}
      <section className="py-12 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-5xl w-full bg-white rounded-2xl p-6 md:p-8 border border-slate-200/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center shrink-0">
              <FaGlobe className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                Available Across the UAE with Remote Onboarding
              </h3>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                {UAE_MARKET_CONFIG.onboardingNote} Available for workshops in Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, and across all Emirates.
              </p>
            </div>
          </div>
          <Link
            href="/uae/pricing/"
            className="shrink-0 rounded-full px-5 py-2.5 text-xs font-bold bg-primary text-white hover:bg-primary-hover transition-colors inline-flex items-center gap-1.5"
          >
            Compare AED Plans <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* 7. Demo Form */}
      <UaeDemoForm bgClass="bg-white" />

      {/* 8. Visible UAE FAQs */}
      <AccordionFAQ
        title="GarageSaarthi UAE"
        titleHighlight="FAQs"
        subtitle="Clear answers about workflows, AED pricing, remote onboarding, and current capabilities for UAE workshops."
        faqs={UAE_LANDING_FAQS}
        className="bg-slate-50"
      />

      {/* 9. Final CTA */}
      <PromoCTA
        title="Ready to Organize Your UAE Workshop in One System?"
        subtitle="Start your 7-day free trial or book a remote demo with our onboarding team."
        bgClass="bg-slate-50"
      />
    </PageLayout>
  );
}
