import React from "react";
import Link from "next/link";
import { FaBuilding, FaExchangeAlt, FaChartLine, FaArrowRight } from "react-icons/fa";
import multiBranchImg from "../assets/optimized/home/multi-branch-sync.webp";

const features = [
  {
    icon: <FaBuilding className="w-4.5 h-4.5" />,
    title: "Centralized Admin Control",
    desc: "Monitor all workshops from a single centralized dashboard.",
  },
  {
    icon: <FaExchangeAlt className="w-4.5 h-4.5" />,
    title: "Inter-Branch Stock Transfers",
    desc: "Request and transfer spare parts from one branch to another instantly.",
  },
  {
    icon: <FaChartLine className="w-4.5 h-4.5" />,
    title: "Branch-Wise Reports",
    desc: "Analyze performance, check revenues, and monitor expenses per location.",
  },
];

export default function MultiBranchPromo() {
  return (
    <section className="py-20 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* Left — Feature list */}
          <div>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-6">
              Manage Multiple Garage Branches with Centralized Control
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Take the headache out of running workshop chains. Control your inventory, view consolidated branch reports, and monitor sales and active mechanic tasks across all workshop locations.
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

            <Link
              href="/solutions/multi-branch-garage-software/"
              className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 bg-primary text-white hover:bg-primary-hover shadow-sm px-6 py-2.5 text-sm cursor-pointer w-max mt-2"
            >
              Explore Multi-Branch Garage Software
              <FaArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right — Visual promo card */}
          <div className="group bg-white rounded-2xl p-6 md:p-7 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-5">
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
              <img
                src={typeof multiBranchImg === "object" ? multiBranchImg.src : multiBranchImg}
                alt="Multi-branch garage management dashboard syncing multiple auto workshops"
                loading="lazy"
                width={960}
                height={540}
                className="w-full h-auto object-cover aspect-video group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#111827] mb-2">Scale Without Chaos</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                Whether you run 2 or 20 branches, maintain consistency in your workflow. Map user roles, assign managers to specific locations, and sync stock across workshops seamlessly.
              </p>
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Centralized Control</span>
                <span className="text-xs font-bold text-[#B02E0C] bg-[#EFE9E7] px-3 py-1 rounded-full">
                  Multi-Branch Enabled
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
