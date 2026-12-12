"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";
import { trackEvent } from "@/src/utils/pixel";

const connectedModules = [
  {
    name: "Workshop Dashboard",
    desc: "Visual daily revenue, active bays, and operational KPIs.",
    href: "/features/workshop-management-dashboard/",
  },
  {
    name: "Reports & Analytics",
    desc: "Detailed GST, payment, and profit reports behind AI summaries.",
    href: "/features/reports/",
  },
  {
    name: "Job Card Management",
    desc: "Create, assign, and track digital job cards and repair stages.",
    href: "/features/job-card-management/",
  },
  {
    name: "Spare Parts Inventory",
    desc: "Manage stock quantities, reorder thresholds, and suppliers.",
    href: "/features/inventory/",
  },
  {
    name: "CRM & Customer History",
    desc: "Complete customer profiles, vehicle logs, and follow-up history.",
    href: "/features/crm/",
  },
  {
    name: "Audit Logs",
    desc: "Track create, update, and delete actions across your workshop.",
    href: "/features/audit-logs/",
  },
];

export default function AiConnectedModules() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Connected Workshop Modules
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Explore the Modules{" "}
            <GradientUnderline>Powering Your Copilot</GradientUnderline>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {connectedModules.map((mod) => (
            <Link
              key={mod.name}
              href={mod.href}
              onClick={() =>
                trackEvent("ai_feature_page_click", {
                  page_path: "/features/ai/",
                  destination: mod.href,
                  feature_name: mod.name,
                })
              }
              className="group p-6 rounded-2xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-primary/30 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors mb-1.5">
                  {mod.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
              </div>
              <span className="text-xs font-bold text-primary mt-4 inline-flex items-center gap-1.5">
                Explore Module <FaArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
