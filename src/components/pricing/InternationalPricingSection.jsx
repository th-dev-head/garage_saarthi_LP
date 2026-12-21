'use client';

import React, { useState, useEffect } from "react";
import { Check, Globe, Building2, Users, ArrowRight } from "lucide-react";
import fireIcon from "../../assets/pricing/fire.svg";
import ellipseIcon from "../../assets/pricing/ellipse.svg";

const MARKET_OPTIONS = [
  { code: "AE", label: "United Arab Emirates (AED)" },
  { code: "US", label: "International (USD)" },
  { code: "IN", label: "India (INR)" },
];

function trackPricingEvent(eventName, payload = {}) {
  try {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...payload });
    }
  } catch {
    // ignore analytics errors
  }
}

export default function InternationalPricingSection({
  pricingData,
  selectedCountry,
  onCountryChange,
  onOpenEnterpriseModal,
}) {
  const [billingInterval, setBillingInterval] = useState("monthly");
  const currency = pricingData?.currency === "AED" ? "AED" : "USD";
  const PLAN_ORDER = { starter: 0, professional: 1, business: 2, enterprise: 3 };
  const plans = [...(pricingData?.plans || [])].sort((a, b) => {
    const ka = (a.planKey || a.name || "").toLowerCase();
    const kb = (b.planKey || b.name || "").toLowerCase();
    return (PLAN_ORDER[ka] ?? 99) - (PLAN_ORDER[kb] ?? 99);
  });

  const getPlanKey = (plan) =>
    (plan?.planKey || plan?.name || plan?._id || "").toLowerCase();

  const popularPlan = plans.find((p) => p.isPopular) || plans[1] || plans[0];
  const [selectedPlanKey, setSelectedPlanKey] = useState(() =>
    getPlanKey(popularPlan)
  );

  useEffect(() => {
    if (plans.length > 0 && !plans.some((p) => getPlanKey(p) === selectedPlanKey)) {
      setSelectedPlanKey(getPlanKey(popularPlan));
    }
  }, [plans, selectedPlanKey, popularPlan]);

  const activeIndex = Math.max(
    0,
    plans.findIndex((p) => getPlanKey(p) === selectedPlanKey)
  );
  const displayPlans =
    plans.length >= 3
      ? [
          plans[(activeIndex - 1 + plans.length) % plans.length],
          plans[activeIndex],
          plans[(activeIndex + 1) % plans.length],
        ]
      : plans;

  useEffect(() => {
    trackPricingEvent("pricing_page_view", {
      market: pricingData?.market,
      countryCode: pricingData?.countryCode,
      currency,
    });
  }, [pricingData?.market, pricingData?.countryCode, currency]);

  const formatPrice = (amount) =>
    `${currency} ${Number(amount || 0).toLocaleString("en-US")}`;

  const handleIntervalChange = (interval) => {
    setBillingInterval(interval);
    trackPricingEvent("pricing_interval_selected", {
      market: pricingData?.market,
      currency,
      billingInterval: interval,
    });
  };

  const handleSelectPlan = (plan) => {
    if (plan.isEnterprise) {
      onOpenEnterpriseModal?.();
      return;
    }
    trackPricingEvent("plan_selected", {
      market: pricingData?.market,
      countryCode: pricingData?.countryCode,
      currency,
      planId: plan.planKey || plan._id,
      billingInterval,
      advertisedAmount:
        billingInterval === "annual" ? plan.annualPrice : plan.monthlyPrice,
    });
    window.location.href = `https://platform.garagesaarthi.com/pricing`;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-36 md:pt-44 pb-14 space-y-12">
      <div className="text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B02E0C] bg-[#B02E0C]/10 px-3.5 py-1 rounded-full">
          7-Day Free Trial · Unlimited Job Cards, Customers & Vehicles
        </span>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
          Simple, transparent pricing for your workshop
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
          Manage customers, vehicles, job cards, inventory, staff and workshop finances in one place.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          {/* Compact Country / Region Selector */}
          <div className="inline-flex items-center gap-2 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
            <Globe className="h-4 w-4 text-slate-600" />
            <label htmlFor="lp-country-select" className="text-xs font-medium text-slate-600">
              Country / Region:
            </label>
            <select
              id="lp-country-select"
              value={selectedCountry === "AE" ? "AE" : selectedCountry === "IN" ? "IN" : "US"}
              onChange={(e) => {
                trackPricingEvent("pricing_country_selected", {
                  countryCode: e.target.value,
                });
                onCountryChange(e.target.value);
              }}
              className="bg-transparent text-xs font-semibold text-slate-900 focus:outline-none cursor-pointer"
            >
              {MARKET_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
            <button
              type="button"
              onClick={() => handleIntervalChange("monthly")}
              className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                billingInterval === "monthly"
                  ? "bg-[#B02E0C] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => handleIntervalChange("annual")}
              className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                billingInterval === "annual"
                  ? "bg-[#B02E0C] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual (2 Months Free)
            </button>
          </div>
        </div>

        {/* Plan Selector Tabs (Starter / Professional / Business / Enterprise) */}
        {plans.length > 0 && (
          <div className="flex justify-center pt-2">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white p-1.5 rounded-full border border-slate-200 shadow-xs">
              {plans.map((plan) => {
                const key = getPlanKey(plan);
                const isActive = key === getPlanKey(plans[activeIndex]);
                return (
                  <button
                    key={plan._id || key}
                    type="button"
                    onClick={() => setSelectedPlanKey(key)}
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
        )}
      </div>

      {/* 3-Card Carousel Layout (Matched to India PricingCard) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
        {displayPlans.map((plan) => {
          const displayedPrice =
            billingInterval === "annual" ? plan.annualPrice : plan.monthlyPrice;
          const isTarget = getPlanKey(plan) === getPlanKey(plans[activeIndex]);

          return (
            <div
              key={plan._id || plan.planKey}
              onClick={() => {
                if (!isTarget) setSelectedPlanKey(getPlanKey(plan));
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
                  {plan.isPopular && (
                    <div className="absolute top-0 left-6 bg-[#B02E0C] text-white px-3 py-0.5 rounded-b-lg text-[11px] tracking-widest font-normal">
                      Most Popular
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-2">
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                      {plan.name}
                    </h3>
                    {!plan.isEnterprise && (
                      <div className="flex items-center gap-1 py-1 px-3 bg-white rounded-full border border-white/20 text-[11px] font-semibold text-slate-800 shrink-0 shadow-2xs">
                        {billingInterval === "annual" ? (
                          <>
                            <img src={fireIcon} className="h-3 w-3" alt="fire icon" /> 2 Months Free
                          </>
                        ) : (
                          "7-Day Trial"
                        )}
                      </div>
                    )}
                  </div>

                  {plan.isEnterprise ? (
                    <div className="space-y-1">
                      <div className="text-3xl font-semibold text-slate-900">Custom</div>
                      <p className="text-[13px] text-[#626366] font-normal">
                        {plan.description || "More than 5 branches & custom SLAs"}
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
                          {formatPrice(displayedPrice)}
                        </span>
                        <div className="bg-white px-2.5 py-[2px] rounded-full border border-white/20 shadow-sm whitespace-nowrap">
                          <span className="text-slate-800 text-[12px]">
                            /{billingInterval === "annual" ? "year" : "month"}
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-[#626366] font-normal">
                        {billingInterval === "annual"
                          ? "Pay for 10 months, get 12 months"
                          : plan.description || "Best Value for your workshop"}
                      </p>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlan(plan);
                      }}
                      className={`w-full py-2.5 px-4 rounded-full font-bold text-[13px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        plan.isEnterprise
                          ? "text-[#B02E0C] border border-[#B02E0C] bg-white hover:bg-orange-50"
                          : isTarget
                          ? "bg-[#B02E0C] text-white hover:bg-[#B83520]"
                          : "border border-[#0F172A] text-[#0F172A] bg-white hover:bg-slate-50"
                      }`}
                    >
                      {plan.isEnterprise ? (
                        <>
                          Contact Sales <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        "Start 7-Day Free Trial"
                      )}
                    </button>
                    {!plan.isEnterprise && (
                      <span className="text-[11px] font-normal block text-center text-slate-500 mt-2">
                        *No payment details needed
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 flex-grow">
                  <p className="text-[15px] font-bold text-[#080B23] mb-2">Features</p>
                  {!plan.isEnterprise && (
                    <div className="flex items-center gap-2 text-xs text-slate-600 mb-3 pb-2 border-b border-[#EFEFEF]/60">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Users className="h-3.5 w-3.5 text-[#B02E0C]" />
                        {plan.userLimit === null ? "Unlimited Users" : `${plan.userLimit} Staff`}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Building2 className="h-3.5 w-3.5 text-[#B02E0C]" />
                        {plan.branchLimit === 1
                          ? "1 Branch"
                          : `Up to ${plan.branchLimit} Branches`}
                      </span>
                    </div>
                  )}
                  <div className="space-y-0">
                    {(plan.features || []).map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 border-b border-[#EFEFEF]/60 py-2.5 last:border-0"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#B02E0C]/10 flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3 text-[#B02E0C] stroke-[4px]" />
                        </div>
                        <span className="text-[13px] font-normal text-[#080B23]">
                          {feat}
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
          7-Day Free Trial & Billing Policy ({currency})
        </p>
        <p>
          • Start with a 7-day free trial. Post-trial renewal rate ({formatPrice(plans[0]?.monthlyPrice)}–{formatPrice(plans[2]?.monthlyPrice)}/month) applies only with confirmation.
        </p>
        <p>
          • Job cards, customers, and vehicles are unlimited across all plans. Customer portal accounts never consume internal staff seats.
        </p>
      </div>
    </section>
  );
}
