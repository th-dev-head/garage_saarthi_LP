import React from "react";
import { FaLock, FaServer, FaCheckDouble, FaCoins } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const steps = [
  {
    step: "01",
    icon: FaLock,
    title: "Authenticated Garage Scope",
    desc: "Every prompt is authenticated server-side and strictly isolated to your garage's company and branch context.",
  },
  {
    step: "02",
    icon: FaServer,
    title: "Allowlisted Read-Only Tools",
    desc: "The assistant never runs arbitrary SQL or modifies records—it calls typed, read-only functions for job cards, revenue, inventory, and staff.",
  },
  {
    step: "03",
    icon: FaCheckDouble,
    title: "Deterministic Metrics",
    desc: "Totals, pending dues, and stock counts come directly from database queries in IST date ranges before being summarized.",
  },
  {
    step: "04",
    icon: FaCoins,
    title: "AI Credits & Conversation History",
    desc: "Save past conversations, rename or manage threads, and track AI credit usage transparently inside your workshop wallet.",
  },
];

export default function AiHowItWorks() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Privacy &amp; Architecture
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Grounded in Your Data,{" "}
            <GradientUnderline>Protected by Design</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Built as a controlled, read-only workshop copilot—so your operational records stay safe and isolated per garage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-extrabold text-slate-300 font-mono">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
