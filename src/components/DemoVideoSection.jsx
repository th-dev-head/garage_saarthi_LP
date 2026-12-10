import React from "react";
import { FaPlayCircle, FaArrowRight } from "react-icons/fa";

const LP_DEMO_VIDEO_ID = "8PuEci6vnLc";

const DemoVideoSection = () => {
  return (
    <section className="px-4 lg:px-15 2xl:px-50 py-14 bg-gray-50/70 border-t border-gray-200/60">
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#B02E0C]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
            <FaPlayCircle className="w-3.5 h-3.5" />
            Product Walkthrough
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
            See GarageSaarthi in Action
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Watch the complete walkthrough of digital job cards, spare parts inventory, GST billing, and customer management.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-lg">
          <div className="relative aspect-video w-full">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${LP_DEMO_VIDEO_ID}?rel=0`}
              title="GarageSaarthi Complete Platform Demo – Garage Management Software"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-600">
          <span>
            Want step-by-step guides for new features like CNG Dual Fuel Meter &amp; Audit Logs?
          </span>
          <a
            href="https://help.garagesaarthi.com/updates"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-bold text-[#B02E0C] hover:underline"
          >
            <span>View Updates &amp; Docs</span>
            <FaArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default DemoVideoSection;
