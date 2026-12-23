"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaPlayCircle, FaPlay, FaArrowRight } from "react-icons/fa";
import { useVisitorCountry } from "@/src/hooks/useVisitorCountry";

export default function VideoEmbedSection({
  videos = [],
  badge = "Video Tutorial",
  heading,
  subheading,
  bgClass = "bg-slate-50",
  showTabs = false,
}) {
  const visitor = useVisitorCountry();
  const isIndia = visitor.code === "IN";

  const [activeIndex, setActiveIndex] = useState(0);
  const [lang, setLang] = useState("en");
  const [isPlaying, setIsPlaying] = useState(false);

  const activeVideo = videos[activeIndex] || videos[0];
  if (!activeVideo) return null;

  const effectiveLang = isIndia ? lang : "en";
  const currentMedia = activeVideo[effectiveLang] || activeVideo.en;
  const showTopicTabs = showTabs && videos.length > 1;

  const rawSubheading = subheading || activeVideo.summary;
  const displaySubheading = isIndia
    ? rawSubheading
    : rawSubheading
        ?.replace(/\s*[—-]\s*available in English and Hindi\.?/i, ".")
        .replace(/\s+in English (?:or|and) Hindi(?=\.|,|\s|$)/i, "");

  const handleTabChange = (index) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const handleLangChange = (nextLang) => {
    setLang(nextLang);
    setIsPlaying(false);
  };

  return (
    <section
      className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass}`}
    >
      <div className="mx-auto max-w-5xl w-full">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EFE9E7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
            <FaPlayCircle className="w-3.5 h-3.5" />
            {badge}
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#111827]">
            {heading || activeVideo.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6B7280]">
            {displaySubheading}
          </p>
        </div>

        {/* Optional topic tabs + English / Hindi toggle (India only) */}
        {(showTopicTabs || isIndia) && (
          <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
            {showTopicTabs && (
              <div
                className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1"
                role="tablist"
                aria-label="Choose video tutorial"
              >
                {videos.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    onClick={() => handleTabChange(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      activeIndex === idx
                        ? "bg-[#B02E0C] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {idx + 1}. {item.topic}
                  </button>
                ))}
              </div>
            )}

            {isIndia && (
              <div
                className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200"
                role="group"
                aria-label="Select video language"
              >
                {[
                  { code: "en", label: "English" },
                  { code: "hi", label: "हिंदी" },
                ].map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={effectiveLang === option.code}
                    onClick={() => handleLangChange(option.code)}
                    className={`px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      effectiveLang === option.code
                        ? "bg-[#B02E0C] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Lazy click-to-load video player (fast on mobile, no VideoObject schema here) */}
        <div
          className={`overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm ${
            isPlaying ? "bg-black" : "bg-white"
          }`}
        >
          <div className="relative aspect-video w-full">
            {isPlaying ? (
              <iframe
                key={currentMedia.id}
                src={`https://www.youtube-nocookie.com/embed/${currentMedia.id}?autoplay=1&rel=0`}
                title={currentMedia.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${currentMedia.title}`}
                className="group relative block h-full w-full cursor-pointer text-left"
              >
                <img
                  src={`https://i.ytimg.com/vi/${currentMedia.id}/maxresdefault.jpg`}
                  alt={currentMedia.title}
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#6B7280]">
          <p className="font-medium text-slate-700">{currentMedia.title}</p>
          <Link
            href={`/videos/${activeVideo.slug}/`}
            className="inline-flex items-center gap-1.5 font-bold text-[#B02E0C] hover:underline shrink-0"
          >
            <span>Watch full tutorial &amp; steps</span>
            <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
