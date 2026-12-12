"use client";

import React, { useState } from "react";
import { IndianRupee, MessageSquare, Sparkles } from "lucide-react";

export default function PricingWalletTopup({
  creditPlans = [],
  aiCreditPlans = [],
  handleBuyNow,
}) {
  const hasWhatsapp = creditPlans && creditPlans.length > 0;
  const hasAi = aiCreditPlans && aiCreditPlans.length > 0;
  const [activeTab, setActiveTab] = useState(hasWhatsapp ? "whatsapp" : "ai");

  if (!hasWhatsapp && !hasAi) return null;

  const currentTab =
    activeTab === "ai" && hasAi ? "ai" : hasWhatsapp ? "whatsapp" : "ai";
  const visiblePlans = currentTab === "ai" ? aiCreditPlans : creditPlans;

  return (
    <div className="pt-6 pb-16 px-4 container mx-auto">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">
          Add-on{" "}
          <span className="relative inline-block">
            Packs
            <div className="absolute -bottom-1 left-0 w-full h-[4px] bg-gradient-to-r from-orange-500 to-red-600 rounded-full" />
          </span>
        </h2>
        <p className="text-slate-500">
          For Garages & Workshops, we've got pricing that grows with you.
        </p>

        {hasWhatsapp && hasAi && (
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F0EBE9] mt-3">
            <button
              type="button"
              onClick={() => setActiveTab("whatsapp")}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                currentTab === "whatsapp"
                  ? "bg-[#B02E0C] text-white shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp Credits
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ai")}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                currentTab === "ai"
                  ? "bg-[#B02E0C] text-white shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              AI Assistant Credits
            </button>
          </div>
        )}
      </div>
      <div className="bg-[#F0EBE9] p-5 rounded-[24px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visiblePlans.map((cp) => (
            <button
              key={cp._id}
              onClick={handleBuyNow}
              className="group relative bg-white p-5 rounded-[24px] border border-[#FFCFC3] hover:border-[#B02E0C]/20 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden min-h-[90px]"
            >
              {cp.isPopular && (
                <div className="absolute top-4 right-4 bg-[#B02E0C] text-white text-[9px] font-black px-3 py-1 rounded-full tracking-widest shadow-sm z-10">
                  Popular
                </div>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-[16px] bg-[#F0EBE9] flex-shrink-0 flex items-center justify-center text-[#B02E0C] group-hover:bg-[#B02E0C] group-hover:text-white transition-colors">
                    <IndianRupee className="h-6 w-6" />
                  </div>
                  <div className="space-y-0 text-left">
                    <p className="text-sm text-slate-500 font-medium">
                      {cp.credits}{" "}
                      {currentTab === "ai" ? "AI Credits" : "Credits"}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-900">
                        ₹{cp.price}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col lg:items-end items-start justify-center gap-2 lg:text-right text-left">
                  {currentTab === "ai" ? (
                    <>
                      <div className="text-xs font-medium">
                        <span className="text-xs text-slate-500">Billing </span>
                        <span>Token-based</span>
                      </div>
                      <div className="text-xs text-slate-900 font-medium">
                        <span className="text-xs text-slate-500">
                          Languages{" "}
                        </span>
                        <span>EN / GU / HI</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-xs font-medium">
                        <span className="text-xs text-slate-500">
                          WhatsApp Message{" "}
                        </span>
                        <span>0.50 Credits</span>
                      </div>
                      <div className="text-xs text-slate-900 font-medium">
                        <span className="text-xs text-slate-500">
                          Promotions{" "}
                        </span>
                        <span>1.50 Credits</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
