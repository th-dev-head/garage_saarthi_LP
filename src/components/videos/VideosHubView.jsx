import React from "react";
import Link from "next/link";
import { FaPlayCircle, FaArrowRight } from "react-icons/fa";
import PageLayout from "@/src/components/common/PageLayout";
import { VIDEOS_DATA } from "@/src/data/videosData";

export default function VideosHubView() {
  return (
    <PageLayout>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white pt-40 pb-20 md:pt-44 md:pb-24 px-4 lg:px-15 2xl:px-50">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
            <FaPlayCircle className="w-3.5 h-3.5" />
            English &amp; Hindi Tutorials
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-white">
            GarageSaarthi Video Tutorials &amp; Guides
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-200">
            Watch official step-by-step videos in English and Hindi covering account creation, login, dashboard overview, and AI workshop assistance.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-white">
        <div className="mx-auto max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VIDEOS_DATA.map((video) => (
              <Link
                key={video.slug}
                href={`/videos/${video.slug}/`}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md flex flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={`https://i.ytimg.com/vi/${video.en.id}/maxresdefault.jpg`}
                    alt={video.heading}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/30">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#B02E0C] text-white shadow-lg">
                      <FaPlayCircle className="w-7 h-7" />
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EFE9E7] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
                      {video.topic}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      English &amp; हिंदी
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#111827] group-hover:text-[#B02E0C] transition">
                    {video.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    {video.summary}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B02E0C]">
                    <span>Watch Video &amp; Steps</span>
                    <FaArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
