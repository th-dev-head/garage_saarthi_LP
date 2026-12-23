import React from "react";
import { FaPaperPlane, FaReceipt, FaTools, FaCheckCircle, FaGift, FaShieldAlt, FaClipboardCheck, FaCalendarCheck } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const waMessagingTypes = [
  {
    icon: FaCalendarCheck,
    title: "Appointment & Pickup-Drop Confirmations",
    desc: "Auto-send booking confirmations with date, time slot, driver contact, and Google Maps live pickup tracking link to customer WhatsApp."
  },
  {
    icon: FaClipboardCheck,
    title: "Inward Acknowledgement Receipts",
    desc: "Send instant check-in confirmation slips to customer WhatsApp with vehicle number, model, fuel level, and job card ID upon workshop arrival."
  },
  {
    icon: FaTools,
    title: "Estimates & Job Cards",
    desc: "Send itemized repair estimates with parts breakdown, labor charges, and digital signature requests."
  },
  {
    icon: FaReceipt,
    title: "GST / Non-GST Invoices",
    desc: "Share PDF invoices with tax breakdown, warranty terms, and clickable online payment buttons."
  },
  {
    icon: FaGift,
    title: "Birthday & Anniversary Wishes",
    desc: "Delight vehicle owners with auto-scheduled WhatsApp greetings and exclusive service discount vouchers on their special days."
  },
  {
    icon: FaShieldAlt,
    title: "Insurance & PUC Expiry Reminders",
    desc: "Auto-notify car and bike owners before their motor insurance policy or PUC validation expires to secure renewals and regular checkups."
  },
  {
    icon: FaCheckCircle,
    title: "Ready For Delivery Alerts",
    desc: "Notify vehicle owners when washing and quality inspection are completed and total bill amount is ready."
  },
  {
    icon: FaPaperPlane,
    title: "Festive & Seasonal Offers",
    desc: "Broadcast monsoon service packages, Diwali discounts, and free AC checkup offers to all past clients."
  }
];

export default function WAMessagingTypes() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side Features */}
        <div>
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
            Message Categories
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
            Smart Templates for Every <GradientUnderline>Workshop Need</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8">
            Pre-approved official WhatsApp message templates formatted with your garage logo, address, and phone numbers.
          </p>

          <div className="space-y-6">
            {waMessagingTypes.map((type, idx) => {
              const Icon = type.icon;
              return (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">{type.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{type.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side Visual WhatsApp Chat Mockup */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 text-slate-900 space-y-4 max-w-md mx-auto w-full">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs text-white">
              GS
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Shree Ram Auto Garage</h4>
              <p className="text-[10px] text-emerald-700 font-medium">Verified Workshop Account</p>
            </div>
          </div>

          <div className="bg-emerald-50/70 rounded-xl p-4 space-y-2 text-xs border border-emerald-200/80 font-sans">
            <p className="text-slate-900">
              🛠️ <strong>Hi Rajesh Patel,</strong>
            </p>
            <p className="text-slate-700 text-[11px] leading-relaxed">
              Your vehicle <strong>Maruti Suzuki Swift (GJ 06 AB 9876)</strong> is ready for pickup after general servicing & brake pad replacement.
            </p>
            <div className="bg-white p-3 rounded-xl border border-slate-200 text-[10px] space-y-1.5">
              <div className="flex justify-between font-bold text-slate-900">
                <span>Total Amount Due:</span>
                <span className="text-emerald-700">₹3,450.00</span>
              </div>
              <span className="text-slate-500 block">Invoice #INV-4092 attached (PDF)</span>
            </div>
            <div className="pt-2 flex justify-between items-center text-[10px] text-slate-500 border-t border-emerald-200/70">
              <span>Sent via GarageSaarthi</span>
              <span className="text-emerald-700 font-semibold">✓✓ Delivered</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
