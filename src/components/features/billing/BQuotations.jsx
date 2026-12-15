import React from "react";
import {
  FaFileInvoice,
  FaShieldAlt,
  FaExchangeAlt,
  FaFilePdf,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const quotationFeatures = [
  {
    icon: FaFileInvoice,
    title: "Regular & Insurance Quotations",
    desc: "Create standard customer estimates or insurance claim quotations with insurer details, HSN codes, GST rates, discounts, and depreciation splits.",
  },
  {
    icon: FaExchangeAlt,
    title: "1-Click Convert to Invoice",
    desc: "Once the customer or surveyor approves, convert any accepted quotation directly into a GST invoice without re-entering spare parts or labor items.",
  },
  {
    icon: FaShieldAlt,
    title: "Clear Quotation Status Tracking",
    desc: "Track every quote across Draft, Sent, Accepted, Converted, and Cancelled stages with validity dates and live summary stats.",
  },
  {
    icon: FaFilePdf,
    title: "Instant Branded PDF Download",
    desc: "Download clean, itemized quotation PDFs with your workshop branding, parts/service/outsourced breakdown, and tax totals in one click.",
  },
];

export default function BQuotations({ bgClass = "bg-slate-50" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Pre-Billing Estimates &amp; Quotes
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Send <GradientUnderline>Regular &amp; Insurance Quotations</GradientUnderline> Before You Bill
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Share itemized repair quotes with customers or insurance companies, track approvals from Draft to Accepted, and convert approved quotations into GST invoices in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quotationFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
