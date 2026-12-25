import React from "react";
import {
  FaKey,
  FaFolderOpen,
  FaUserShield,
  FaMapMarkedAlt,
  FaCalendarCheck,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const capabilities = [
  {
    icon: <FaKey className="w-5 h-5" />,
    title: "Passwordless OTP Login",
    desc: "Customers sign in via 6-digit OTP—automatic SMS channel for India and Email OTP for international numbers—with SHA-256 hashing, 60-second resend cooldown, and verified secondary phone linking.",
  },
  {
    icon: <FaFolderOpen className="w-5 h-5" />,
    title: "Vehicles & Document Expiry Vault",
    desc: "Manage multiple vehicles in one account with automatic cross-garage deduplication. Upload RC, Insurance, PUC, and Warranty files (JPG, PNG, WEBP, PDF) and get 30-day expiry reminders.",
  },
  {
    icon: <FaUserShield className="w-5 h-5" />,
    title: "Masked OTP Vehicle Claim",
    desc: "If a vehicle was registered at another workshop under a different mobile number, customers securely claim and merge it using a masked-phone OTP check without exposing anyone else's data.",
  },
  {
    icon: <FaMapMarkedAlt className="w-5 h-5" />,
    title: "Nearest-First Garage Discovery",
    desc: "Vehicle owners discover opted-in GarageSaarthi workshops sorted strictly nearest-first by GPS coordinates, with automatic pincode, city, and rating fallbacks plus live slot previews.",
  },
  {
    icon: <FaCalendarCheck className="w-5 h-5" />,
    title: "Pickup/Drop & Walk-In Booking",
    desc: "Book live IST-safe time slots with idempotency protection, optional 4-digit Pickup OTP, odometer and photo capture on pickup, and cancellation lock once the vehicle is picked up.",
  },
  {
    icon: <FaFileInvoiceDollar className="w-5 h-5" />,
    title: "Job Cards, Invoices & PDF Downloads",
    desc: "View customer-safe Job Cards and payment statuses (Paid, Partial, Pending) across every linked garage, and download ownership-verified PDF invoice summaries anytime.",
  },
];

export default function CPCoreModules({ bgClass = "bg-white" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full">
            Core Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark mt-4 mb-4 leading-tight">
            Everything Vehicle Owners Need in{" "}
            <GradientUnderline>One Self-Service Portal</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Built directly on top of your GarageSaarthi workspace—with separate customer authentication and collections so existing owner and staff workflows stay untouched.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
