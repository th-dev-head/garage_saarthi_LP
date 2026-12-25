import React from "react";
import GradientUnderline from "../../common/GradientUnderline";

const steps = [
  {
    step: "01",
    title: "OTP Sign-In",
    desc: "Customer enters mobile number or email on the Customer Login (OTP) tab. Matching records across opted-in workshops link automatically.",
  },
  {
    step: "02",
    title: "Sync or Claim Vehicles",
    desc: "Vehicles deduplicate by plate number, documents upload to the Expiry Vault, and mismatched phone records can be claimed via masked OTP.",
  },
  {
    step: "03",
    title: "Book & Track Service",
    desc: "Pick the nearest workshop, reserve a live Pickup/Drop or Walk-in slot, verify Pickup OTP, and follow every status stage to Delivered.",
  },
  {
    step: "04",
    title: "Download PDF & Review",
    desc: "Access customer-safe Job Cards, download ownership-verified PDF invoices, and leave a 1–5 star service rating after delivery.",
  },
];

export default function CPWorkflow({ bgClass = "bg-white" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full">
            How It Works
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark mt-4 mb-4 leading-tight">
            From OTP Login to Delivered Vehicle{" "}
            <GradientUnderline>in 4 Simple Steps</GradientUnderline>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col gap-3"
            >
              <span className="inline-flex w-10 h-10 rounded-xl bg-[#EFE9E7] text-primary text-sm font-bold items-center justify-center">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
