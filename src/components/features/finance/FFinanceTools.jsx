import React from "react";
import { FaFileInvoice, FaCoins, FaHandHoldingUsd, FaFileContract } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const fFinanceTools = [
  {
    icon: FaCoins,
    title: "Cashbook & Bank Book Sync",
    desc: "Separate cash register tracking from bank settlements to prevent discrepancies during audit."
  },
  {
    icon: FaHandHoldingUsd,
    title: "Vendor Credit & Outstanding Dues",
    desc: "Track pending balances owed to parts distributors and set due payment alerts."
  },
  {
    icon: FaFileInvoice,
    title: "Customer Credit (Udhar) Records",
    desc: "Log partial payments and customer pending balances with WhatsApp reminder links."
  },
  {
    icon: FaFileContract,
    title: "CA Export & GST Audit Reports",
    desc: "Export Excel & PDF reports formatted for GSTR-1, GSTR-3B, and Income Tax filing."
  }
];

const fLedgerSummary = [
  { label: "Total Billing Revenue", value: "₹1,24,500.00", valClass: "font-bold text-emerald-700", labelClass: "text-slate-600", hasBorder: true },
  { label: "Spare Parts Expense", value: "₹52,000.00", valClass: "font-bold text-rose-600", labelClass: "text-slate-600", hasBorder: true },
  { label: "Mechanic Commissions", value: "₹14,500.00", valClass: "font-bold text-rose-600", labelClass: "text-slate-600", hasBorder: true },
  { label: "Net Workshop Profit", value: "₹58,000.00 (46.5%)", valClass: "font-bold text-emerald-700 text-sm", labelClass: "font-bold text-slate-900", hasBorder: false }
];

export default function FFinanceTools() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side Features */}
        <div>
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
            Financial Modules
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
            Built for Real Workshop <GradientUnderline>Accounting Needs</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8">
            Simple accounting designed specifically for automotive garages without requiring complex Tally expertise.
          </p>

          <div className="space-y-6">
            {fFinanceTools.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-primary shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">{tool.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{tool.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side Visual Financial Ledger Card Mockup */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 text-slate-900 space-y-4 max-w-md mx-auto w-full">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold text-xs">
                P&L
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Daily Financial Ledger</h4>
                <p className="text-[10px] text-slate-500">July 2026 Summary</p>
              </div>
            </div>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">Audited</span>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3 text-xs border border-slate-200/80 font-sans">
            {fLedgerSummary.map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between items-center ${
                  item.hasBorder ? "pb-2 border-b border-slate-200" : "pt-1"
                }`}
              >
                <span className={item.labelClass}>{item.label}</span>
                <span className={item.valClass}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
