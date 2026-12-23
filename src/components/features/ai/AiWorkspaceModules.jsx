import React from "react";
import {
  FaSearch,
  FaCamera,
  FaChartBar,
  FaFilePdf,
  FaNewspaper,
  FaCoins,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";
import aiPartsFinderImg from "../../../assets/optimized/ai/ai-parts-finder.webp";
import aiReportsImg from "../../../assets/optimized/ai/ai-reports-builder.webp";
import aiNewsCreditsImg from "../../../assets/optimized/ai/ai-news-credits.webp";

const workspaceTabs = [
  {
    badge: "Parts Tab",
    icon: FaSearch,
    secondaryIcon: FaCamera,
    image: aiPartsFinderImg,
    alt: "AI Spare Parts Finder scanning brake disc and oil filter by photo or Make and Model",
    title: "AI Parts Finder & Photo Identification",
    desc: "Search spare parts by Make, Model, Year, and Variant—or upload a photo of any damaged part to identify it with estimated INR pricing and instant workshop inventory matches.",
    highlights: [
      "Vehicle-specific search (Brake Pads, Oil Filters, Clutch Kits, Bumpers)",
      "Upload part photo for AI identification, category & INR price range",
      "Side-by-side comparison of OEM, OES & workshop stock options",
    ],
  },
  {
    badge: "Report Studio",
    icon: FaChartBar,
    secondaryIcon: FaFilePdf,
    image: aiReportsImg,
    alt: "AI Report Studio with inline KPI cards and Bar, Line, and Pie charts for PDF and Excel export",
    title: "Report Studio & Inline AI Chat Charts",
    desc: "Ask for multi-month comparisons inside AI chat to get inline KPI cards and Bar, Line, or Pie charts—then open Report Studio to preview and export full business reports.",
    highlights: [
      "Inline AI chat KPI cards, Bar, Line & Pie charts with key insights",
      "Live Revenue vs. Expenses charts & expense category breakdowns",
      "Preview monthly performance reports with 1-click PDF & Excel export",
    ],
  },
  {
    badge: "News Hub Tab",
    icon: FaNewspaper,
    secondaryIcon: FaCoins,
    image: aiNewsCreditsImg,
    alt: "Automotive News Hub feed and AI Credits Wallet balance in GarageSaarthi",
    title: "Automotive News Hub & AI Credits Wallet",
    desc: "Stay updated on Indian automotive launches, EV technology, and OEM safety recalls inside your workspace—with transparent pay-as-you-go AI credit top-ups.",
    highlights: [
      "Curated categories: New Launches, EV & Technology, Recalls & Safety",
      "Built-in AI Credits Wallet with instant Razorpay plan top-ups",
      "Role-based access control for Admin, Manager, and staff permissions",
    ],
  },
];

export default function AiWorkspaceModules({ bgClass = "bg-slate-50" }) {
  return (
    <section className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            New AI Workspace Tabs
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            More Than Chat: <GradientUnderline>Parts Finder, Reports &amp; News Hub</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            GarageSaarthi&apos;s AI Assistant workspace now includes dedicated tools for spare-parts lookup, visual business reporting, and daily automotive industry updates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {workspaceTabs.map((tab, idx) => {
            const Icon = tab.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-6 md:p-7 border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-[#EFE9E7] px-3 py-1 rounded-full">
                      {tab.badge}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
                    <img
                      src={typeof tab.image === "object" ? tab.image.src : tab.image}
                      alt={tab.alt}
                      loading="lazy"
                      width={960}
                      height={540}
                      className="w-full h-auto object-cover aspect-video group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-slate-900">
                    {tab.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {tab.desc}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-100 text-xs md:text-sm text-slate-700">
                  {tab.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
