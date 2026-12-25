import React from "react";
import Link from "next/link";
import { FaCheckCircle, FaLock, FaSlidersH, FaArrowRight } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const ownerControls = [
  "Toggle portal visibility ON or OFF anytime from Online Booking settings",
  "Pin exact workshop GPS coordinates for nearest-first customer discovery",
  "Set pickup & drop availability, service radius, and optional charges",
  "Configure working hours, slot duration, and max bookings per slot",
  "Auto-mirror Customer Portal bookings into your Appointments Calendar & List",
  "Convert confirmed requests straight into prefilled Job Cards in 1 click",
];

const strippedFields = [
  "Vendor costs & spare parts purchase prices",
  "Internal mechanic remarks & admin notes",
  "Staff salaries, payroll & attendance records",
  "Garage bank details, loans & finance ledgers",
  "Other customers' vehicles, phones or invoices",
  "Admin, inventory, or billing API endpoints",
];

export default function CPGarageControls({ bgClass = "bg-white" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full">
            Control &amp; Security
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark mt-4 mb-4 leading-tight">
            Full Workshop Control With{" "}
            <GradientUnderline>Strict Data Isolation</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Customer accounts use isolated JWT scoping and field-stripped APIs. Vehicle owners only ever see their own records—never your margins or internal operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Owner Controls */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center shrink-0">
                <FaSlidersH className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Online Booking Settings</h3>
                <p className="text-xs text-slate-500">Available at /settings/online-booking</p>
              </div>
            </div>
            <ul className="space-y-3">
              {ownerControls.map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <FaCheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/features/appointments/"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
              >
                Explore Appointments &amp; Pickup-Drop <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Security Isolation */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center shrink-0">
                <FaLock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Always Hidden From Customers</h3>
                <p className="text-xs text-slate-500">Stripped automatically on every portal API</p>
              </div>
            </div>
            <ul className="space-y-3">
              {strippedFields.map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/features/role-based-access/"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
              >
                Explore Role-Based Access <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
