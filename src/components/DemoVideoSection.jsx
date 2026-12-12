"use client";

import React, { useState } from "react";
import { FaPlayCircle, FaPlay, FaArrowRight } from "react-icons/fa";

const LP_DEMO_VIDEO_ID = "ZdR4eZQX4H4";

const DemoVideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="px-4 lg:px-15 2xl:px-50 py-14 bg-gray-50/70 border-y border-gray-200/60">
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

        <div className={`overflow-hidden rounded-2xl border border-gray-200 shadow-lg ${isPlaying ? "bg-black" : "bg-white"}`}>
          <div className="relative aspect-video w-full">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${LP_DEMO_VIDEO_ID}?autoplay=1&rel=0`}
                title="GarageSaarthi Complete Platform Demo – Garage Management Software"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play GarageSaarthi Complete Platform Demo Video"
                className="group relative block h-full w-full cursor-pointer text-left"
              >
                <img
                  src={`https://i.ytimg.com/vi/${LP_DEMO_VIDEO_ID}/maxresdefault.jpg`}
                  alt="GarageSaarthi Complete Platform Demo – Garage Management Software"
                  loading="lazy"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover scale-[1.01] transition duration-300 group-hover:scale-[1.03] group-hover:opacity-90"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#B02E0C] text-white shadow-xl transition duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                    <FaPlay className="ml-1 h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                </div>
              </button>
            )}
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
