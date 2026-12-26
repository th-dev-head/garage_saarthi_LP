import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaBell, FaHistory, FaArrowRight, FaGift } from "react-icons/fa";
import retentionImg from "../assets/optimized/home/customer-retention-whatsapp.webp";

const features = [
  {
    icon: <FaWhatsapp className="w-4.5 h-4.5" />,
    title: "WhatsApp Shared Links",
    desc: "Share professional invoices, job card status summaries, and estimates with one click.",
  },
  {
    icon: <FaGift className="w-4.5 h-4.5" />,
    title: "Birthday & Anniversary Wishes",
    desc: "Auto-send warm WhatsApp greetings with personalized discounts on customer birthdays & anniversaries.",
  },
  {
    icon: <FaBell className="w-4.5 h-4.5" />,
    title: "Upcoming Service Reminders",
    desc: "Track and notify customers when their vehicle's periodic maintenance is due.",
  },
  {
    icon: <FaHistory className="w-4.5 h-4.5" />,
    title: "Central Service History",
    desc: "View complete repair logs, dates, and previous mechanic notes for every vehicle registration.",
  },
];

export default function CustomerRetentionPromo() {
  return (
    <section className="py-20 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left — Visual promo card */}
          <div className="order-2 md:order-1 group bg-white rounded-2xl p-6 md:p-7 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-5">
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
              <img
                src={typeof retentionImg === "object" ? retentionImg.src : retentionImg}
                alt="Automated WhatsApp service reminders and customer retention for garages"
                loading="lazy"
                width={960}
                height={540}
                className="w-full h-auto object-cover aspect-video group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#111827] mb-2">Improve Follow-Ups for Repeat Business</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                Organized customer records combined with vehicle history timelines let you target customers with precision. Send upcoming service follow-ups right on time and boost your workshop&apos;s repeat bookings.
              </p>
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Communication setup</span>
                <span className="text-xs font-bold text-[#B02E0C] bg-[#EFE9E7] px-3 py-1 rounded-full">
                  Reminders Live
                </span>
              </div>
            </div>
          </div>

          {/* Right — Feature list */}
          <div className="order-1 md:order-2">
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6">
              Stay Connected with Customers Through Service Alerts
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Build lasting relationships and keep your workshop busy. Use smart notification templates to share repair estimates, send invoicing receipts, and remind clients of next service due dates.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#EFE9E7] flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Link
                href="/features/service-reminders/"
                className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 bg-primary text-white hover:bg-primary-hover shadow-sm px-6 py-2.5 text-sm cursor-pointer w-max"
              >
                Explore Service Alerts
                <FaArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/solutions/service-reminder-software/"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Service Reminder Software
              </Link>
              <Link
                href="/solutions/garage-whatsapp-notification-software/"
                className="text-sm font-semibold text-primary hover:underline"
              >
                WhatsApp Notification Software
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
