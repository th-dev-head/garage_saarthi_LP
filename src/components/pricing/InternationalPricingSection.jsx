'use client';

import React, { useState, useEffect } from "react";
import { Check, Globe, Building2, Users, Sparkles } from "lucide-react";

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
  const plans = pricingData?.plans || [];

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
    <section className="max-w-6xl mx-auto px-4 py-14 space-y-12">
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
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                billingInterval === "monthly"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => handleIntervalChange("annual")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                billingInterval === "annual"
                  ? "bg-[#B02E0C] text-white shadow-xs"
                  : "text-slate-600"
              }`}
            >
              Annual (2 Months Free)
            </button>
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {plans.map((plan) => {
          const displayedPrice =
            billingInterval === "annual" ? plan.annualPrice : plan.monthlyPrice;

          return (
            <div
              key={plan._id || plan.planKey}
              className={`relative rounded-3xl border bg-white p-6 flex flex-col justify-between ${
                plan.isPopular
                  ? "border-[#B02E0C] ring-2 ring-[#B02E0C]/20 shadow-lg"
                  : "border-slate-200 shadow-xs"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-6 bg-[#B02E0C] text-white text-[11px] font-semibold px-3 py-0.5 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 min-h-[32px]">
                    {plan.description}
                  </p>
                </div>

                {plan.isEnterprise ? (
                  <div className="py-2">
                    <div className="text-3xl font-black text-slate-900">Custom</div>
                    <p className="text-xs text-slate-500 mt-1">
                      More than 5 branches & custom SLAs
                    </p>
                  </div>
                ) : (
                  <div className="py-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-slate-900">
                        {formatPrice(displayedPrice)}
                      </span>
                      <span className="text-xs text-slate-500">
                        /{billingInterval === "annual" ? "year" : "month"}
                      </span>
                    </div>
                    {billingInterval === "annual" && (
                      <p className="text-[11px] text-emerald-700 font-medium mt-1">
                        Pay for 10 months, get 12 months
                      </p>
                    )}
                  </div>
                )}

                {!plan.isEnterprise && (
                  <div className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Users className="h-3.5 w-3.5 text-[#B02E0C]" />
                      {plan.userLimit === null ? "Unlimited Users" : `${plan.userLimit} Users`}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Building2 className="h-3.5 w-3.5 text-[#B02E0C]" />
                      {plan.branchLimit === 1
                        ? "1 Branch"
                        : `Up to ${plan.branchLimit} Branches`}
                    </span>
                  </div>
                )}

                <ul className="space-y-2 pt-2">
                  {(plan.features || []).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="h-4 w-4 text-[#B02E0C] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-2.5 px-4 rounded-full text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    plan.isEnterprise
                      ? "border border-slate-300 text-slate-800 hover:bg-slate-50"
                      : "bg-[#B02E0C] hover:bg-[#932509] text-white"
                  }`}
                >
                  {!plan.isEnterprise && <Sparkles className="h-3.5 w-3.5" />}
                  {plan.isEnterprise ? "Contact Sales" : "Start 7-Day Free Trial"}
                </button>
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
