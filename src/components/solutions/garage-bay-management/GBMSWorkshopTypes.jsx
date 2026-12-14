import React from "react";
import {
  FaCar,
  FaMotorcycle,
  FaSprayCan,
  FaBolt,
  FaTruck,
  FaTools,
} from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const workshopTypes = [
  {
    icon: FaCar,
    title: "Multi-Bay Car Service Centers",
    desc: "Manage two-post lifts, four-post alignment racks, AC bays, and express service lanes from one floor view.",
  },
  {
    icon: FaMotorcycle,
    title: "Two-Wheeler & Bike Workshops",
    desc: "Handle high daily bike volumes with fast ramp allocation for periodic servicing, engine work, and washing.",
  },
  {
    icon: FaSprayCan,
    title: "Bodyshops & Car Detailing Studios",
    desc: "Schedule denting bays, paint booths, ceramic coating rooms, and PPF curing bays with accurate stay timers.",
  },
  {
    icon: FaBolt,
    title: "EV & Hybrid Service Workshops",
    desc: "Separate high-voltage EV diagnostic bays from conventional mechanical bays for safer floor compliance.",
  },
  {
    icon: FaTruck,
    title: "Commercial & Fleet Garages",
    desc: "Coordinate heavy-vehicle service pits and multi-day truck or fleet maintenance slots without yard congestion.",
  },
  {
    icon: FaTools,
    title: "Multi-Branch Garage Chains",
    desc: "Standardize bay naming, floor capacity rules, and turnaround reporting across all workshop locations.",
  },
];

export default function GBMSWorkshopTypes() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Built For Every Garage Format
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Who Uses GarageSaarthi <GradientUnderline>Bay Software</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Configure bay layouts tailored to your vehicle segment, equipment setup, and daily service volume.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshopTypes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE9E7] text-primary flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
