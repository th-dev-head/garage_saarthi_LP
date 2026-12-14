import React from "react";
import GradientUnderline from "../../common/GradientUnderline";

const bayCategories = [
  {
    name: "Mechanical & Lift Bays",
    desc: "Two-post and four-post hydraulic lifts for engine overhauls, suspension work, clutch replacement, and periodic maintenance.",
  },
  {
    name: "Express Service Lanes",
    desc: "Fast-turnaround bays dedicated to 45–60 minute oil changes, filter swaps, brake pad replacements, and quick checkups.",
  },
  {
    name: "Wheel Alignment & Balancing",
    desc: "Dedicated scissor-lift and sensor-rack bays scheduled separately so alignment jobs never block general mechanical lifts.",
  },
  {
    name: "AC, Electrical & Diagnostics",
    desc: "Specialized bays equipped with OBD scanners, battery testers, and AC recovery machines for electrical troubleshooting.",
  },
  {
    name: "Bodyshop & Paint Booths",
    desc: "Denting, tinkering, primer prep, and spray-booth bays with multi-day occupancy tracking for insurance and body repair jobs.",
  },
  {
    name: "Washing & Detailing Studios",
    desc: "Foam wash, interior deep-cleaning, ceramic coating, and PPF bays for final delivery prep after mechanical work completes.",
  },
];

const bayStatuses = [
  {
    badge: "Available / Free",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    desc: "Bay is clean, lift is down, and ready for the next waiting job card or walk-in vehicle.",
  },
  {
    badge: "Occupied (Active Work)",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    desc: "Vehicle is on the bay with an assigned job card, live occupancy timer, and active mechanic.",
  },
  {
    badge: "Parts Hold / Paused",
    badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
    desc: "Flagged immediately when a vehicle is waiting for spare parts or customer estimate approval.",
  },
  {
    badge: "Under Maintenance",
    badgeClass: "bg-slate-200 text-slate-800 border-slate-300",
    desc: "Temporarily blocked from advisor allocation during lift servicing, calibration, or bay cleaning.",
  },
];

export default function BayStatusAndTypes() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full space-y-16">
        {/* Bay Categories */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
              Flexible Bay Configuration
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
              Configure Every <GradientUnderline>Bay Type</GradientUnderline> on Your Floor
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Every workshop has specialized zones. Create custom bay groups that match your exact physical layout—whether you run 4 bays or 40.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bayCategories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-2"
              >
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  {cat.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Bay States */}
        <div className="bg-slate-50 rounded-2xl p-6 md:p-10 border border-slate-200/80">
          <div className="max-w-2xl mb-8 space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900">
              4 Real-Time Bay Statuses Everyone Can Understand
            </h3>
            <p className="text-slate-600 text-sm md:text-base">
              Color-coded bay cards keep reception advisors, floor supervisors, and mechanics aligned without shouting across the workshop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bayStatuses.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-5 border border-slate-200 space-y-3"
              >
                <span
                  className={`inline-block text-xs font-bold px-3 py-1 rounded-full border ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
