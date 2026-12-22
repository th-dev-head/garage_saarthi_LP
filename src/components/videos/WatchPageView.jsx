"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaPlayCircle, FaCheckCircle } from "react-icons/fa";
import PageLayout from "@/src/components/common/PageLayout";
import Button from "@/src/components/common/Button";

export default function WatchPageView({ video, relatedVideos = [] }) {
  const [lang, setLang] = useState("en");
  const currentMedia = video[lang] || video.en;

  return (
    <PageLayout>
      {/* Hero Watch Section — main video immediately rendered (no click-to-load) for Google Video Indexing */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white pt-32 pb-16 md:pt-36 md:pb-20 px-4 lg:px-15 2xl:px-50">
        <div className="mx-auto max-w-5xl w-full">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
              <FaPlayCircle className="w-3.5 h-3.5" />
              {video.badge}
            </span>

            <div
              className="inline-flex items-center rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-sm"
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
                  aria-pressed={lang === option.code}
                  onClick={() => setLang(option.code)}
                  className={`rounded-full px-5 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    lang === option.code
                      ? "bg-[#B02E0C] text-white shadow-xs"
                      : "text-slate-200 hover:text-white"
                  }`} 
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <h1 className="mt-3 text-3xl md:text-4xl font-bold leading-tight text-white">
            {video.heading}
          </h1>

          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-200">
            {video.summary}
          </p>

          {/* Direct visible iframe above the fold */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
            <div className="relative aspect-video w-full">
              <iframe
                key={currentMedia.id}
                src={`https://www.youtube.com/embed/${currentMedia.id}`}
                title={currentMedia.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300">
              Now playing: <span className="font-semibold text-white">{currentMedia.title}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {video.relatedPage && (
                <Link href={video.relatedPage.href}>
                  <Button variant="outline" icon={<FaArrowRight className="w-3.5 h-3.5" />}>
                    {video.relatedPage.label}
                  </Button>
                </Link>
              )}
              <Link href="/contact/">
                <Button variant="hero">Book Free Demo</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Written Steps Section */}
      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white">
        <div className="mx-auto max-w-5xl w-full">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              Step-by-Step Guide
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6B7280]">
              Follow these steps while watching the {video.topic.toLowerCase()} video in English or Hindi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {video.steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE9E7] text-sm font-bold text-[#B02E0C]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-slate-600">
            <FaCheckCircle className="w-4 h-4 text-[#B02E0C] shrink-0" />
            <span>
              Available in both English and Hindi — switch languages anytime using the toggle above the video player.
            </span>
          </div>
        </div>
      </section>

      {/* Related Video Tutorials */}
      {relatedVideos.length > 0 && (
        <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50">
          <div className="mx-auto max-w-5xl w-full">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                More Video Tutorials
              </h2>
              <Link href="/videos/">
                <Button variant="hero" icon={<FaArrowRight className="w-3.5 h-3.5" />}>
                  View All Videos
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedVideos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/videos/${item.slug}/`}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md flex flex-col"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                      src={`https://i.ytimg.com/vi/${item.en.id}/maxresdefault.jpg`}
                      alt={item.heading}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
                      {item.topic}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#111827] group-hover:text-[#B02E0C] transition">
                      {item.heading}
                    </h3>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#B02E0C]">
                      <span>English &amp; Hindi</span>
                      <FaArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
}
