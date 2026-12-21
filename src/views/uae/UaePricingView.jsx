"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Users, Building2, ArrowRight } from "lucide-react";
import fireIcon from "@/src/assets/pricing/fire.svg";
import ellipseIcon from "@/src/assets/pricing/ellipse.svg";
import PageLayout from "@/src/components/common/PageLayout";
import AccordionFAQ from "@/src/components/common/AccordionFAQ";
import PromoCTA from "@/src/components/common/PromoCTA";
import { UAE_MARKET_CONFIG, UAE_PLANS, UAE_PRICING_FAQS } from "@/src/data/uaePlans";
import { subscriptionApi } from "@/src/api/subscription";
import { FRONTEND_URL } from "@/src/config/env";
import { trackUaeEvent } from "@/src/utils/pixel";

export default function UaePricingView() {
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [plans, setPlans] = useState(UAE_PLANS);
  const [selectedPlanId, setSelectedPlanId] = useState("professional");

  useEffect(() => {
    trackUaeEvent("view_pricing", {
      page_type: "uae_pricing",
    });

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

  const handlePlanSelect = (plan) => {
    trackUaeEvent("select_plan", {
      plan_name: plan.id,
      billing_period: billingPeriod,
      page_type: "uae_pricing",
    });
    if (plan.id === "enterprise") {
      window.location.href = "/uae/#uae-demo-form";
      return;
    }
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
    <PageLayout className="bg-white">
      {/* 1. Light Pricing Section (Matched to /pricing/ InternationalPricingSection UI) */}
      <section className="max-w-6xl mx-auto px-4 pt-36 pb-14 space-y-12">
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B02E0C] bg-[#B02E0C]/10 px-3.5 py-1 rounded-full">
            7-Day Free Trial · Unlimited Job Cards, Customers &amp; Vehicles
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            GarageSaarthi UAE Plans &amp; AED Pricing
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            Manage customers, vehicles, job cards, inventory, staff and workshop operations in one place. {UAE_MARKET_CONFIG.priceNote}.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            {/* Monthly / Annual Toggle */}
            <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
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
                      <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                        {plan.name}
                      </h2>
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
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlanSelect(plan);
                        }}
                        className={`w-full py-2.5 px-4 rounded-full font-bold text-[13px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isEnterprise
                            ? "text-[#B02E0C] border border-[#B02E0C] bg-white hover:bg-orange-50"
                            : isTarget
                            ? "bg-[#B02E0C] text-white hover:bg-[#B83520]"
                            : "border border-[#0F172A] text-[#0F172A] bg-white hover:bg-slate-50"
                        }`}
                      >
                        {isEnterprise ? (
                          <>
                            Contact Sales <ArrowRight className="h-4 w-4" />
                          </>
                        ) : (
                          "Start 7-Day Free Trial"
                        )}
                      </button>
                      {!isEnterprise && (
                        <span className="text-[11px] font-normal block text-center text-slate-500 mt-2">
                          *No payment details needed
                        </span>
                      )}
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
                      {plan.highlights.map((h, i) => (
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

        {/* Disclosure */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800">
            7-Day Free Trial &amp; Billing Policy (AED)
          </p>
          <p>
            • Start with a 7-day free trial. Post-trial renewal rate (AED 199–AED 999/month) applies only with confirmation.
          </p>
          <p>
            • Job cards, customers, and vehicles are unlimited across all plans.{" "}
            <Link href="/uae/" className="text-[#B02E0C] font-semibold hover:underline">
              Back to UAE Overview
            </Link>
          </p>
        </div>
      </section>

      {/* 3. Plan Limits Comparison Table */}
      <section className="py-16 md:py-20 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-5xl w-full space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
              UAE Plan Limits at a Glance
            </h2>
            <p className="text-sm text-slate-600">
              All paid plans include unlimited job cards, customers, and vehicle records.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Plan</th>
                  <th className="p-4 font-bold">Monthly (AED)</th>
                  <th className="p-4 font-bold">Annual (AED)</th>
                  <th className="p-4 font-bold">Internal Staff Users</th>
                  <th className="p-4 font-bold">Branches</th>
                  <th className="p-4 font-bold">Job Cards &amp; Vehicles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {plans.map((plan) => (
                  <tr key={plan.id} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-900">{plan.name}</td>
                    <td className="p-4 text-slate-700">
                      {plan.monthlyPrice ? `AED ${plan.monthlyPrice}` : "Custom"}
                    </td>
                    <td className="p-4 text-slate-700">
                      {plan.annualPrice ? `AED ${plan.annualPrice.toLocaleString("en-AE")}` : "Custom"}
                    </td>
                    <td className="p-4 text-slate-700">{plan.staffLimit}</td>
                    <td className="p-4 text-slate-700">{plan.branchLimit}</td>
                    <td className="p-4 font-semibold text-emerald-700">Unlimited</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Pricing FAQs */}
      <AccordionFAQ
        title="UAE Pricing"
        titleHighlight="FAQs"
        subtitle="Questions about AED billing, annual discounts, staff limits, and your 7-day free trial."
        faqs={UAE_PRICING_FAQS}
        className="bg-white"
      />

      {/* 5. CTA */}
      <PromoCTA
        title="Start Your 7-Day Free Trial in the UAE"
        subtitle="Test GarageSaarthi with your own workshop data before selecting a monthly or annual AED plan."
        bgClass="bg-slate-50"
      />
    </PageLayout>
  );
}
