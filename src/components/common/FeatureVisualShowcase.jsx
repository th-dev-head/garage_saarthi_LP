import React from "react";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function FeatureVisualShowcase({
  variant = "split-right",
  badge,
  title,
  description,
  image,
  alt,
  highlights = [],
  ctaLabel,
  ctaHref,
  bgClass = "bg-slate-50",
}) {
  const imgSrc = typeof image === "object" ? image.src : image;

  if (variant === "banner") {
    return (
      <section className={`py-14 md:py-20 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
        <div className="mx-auto max-w-6xl w-full">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 md:p-10 shadow-sm overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
              {badge && (
                <span className="inline-block rounded-full bg-[#EFE9E7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
                  {badge}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827]">{title}</h2>
              <p className="text-sm md:text-base text-[#6B7280] leading-relaxed">{description}</p>
            </div>
            <div className="group overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 max-w-4xl mx-auto">
              <img
                src={imgSrc}
                alt={alt}
                loading="lazy"
                width={960}
                height={540}
                className="w-full h-auto object-cover aspect-video group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            {(highlights.length > 0 || (ctaLabel && ctaHref)) && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {highlights.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                    <FaCheckCircle className="w-3.5 h-3.5 text-[#B02E0C] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
                {ctaLabel && ctaHref && (
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#B02E0C] hover:bg-[#B83520] text-white px-5 py-2 text-xs sm:text-sm font-bold transition-colors"
                  >
                    {ctaLabel}
                    <FaArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "tinted-card") {
    return (
      <section className={`py-14 md:py-20 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
        <div className="mx-auto max-w-6xl w-full">
          <div className="rounded-2xl bg-[#EFE9E7]/45 border border-[#B02E0C]/15 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              {badge && (
                <span className="inline-block rounded-full bg-white border border-[#B02E0C]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
                  {badge}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] leading-tight">{title}</h2>
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">{description}</p>
              {highlights.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 rounded-xl bg-white/90 border border-slate-200/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                      <FaCheckCircle className="w-3.5 h-3.5 text-[#B02E0C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
              {ctaLabel && ctaHref && (
                <div className="pt-2">
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#B02E0C] hover:bg-[#B83520] text-white px-6 py-2.5 text-sm font-bold transition-colors shadow-xs"
                  >
                    {ctaLabel}
                    <FaArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
            <div className="lg:col-span-5">
              <div className="group overflow-hidden rounded-2xl border border-white bg-white shadow-md">
                <img
                  src={imgSrc}
                  alt={alt}
                  loading="lazy"
                  width={960}
                  height={540}
                  className="w-full h-auto object-cover aspect-video group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const imageFirst = variant === "split-left";

  return (
    <section className={`py-14 md:py-20 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}>
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
          <div className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm hover:shadow-md transition-shadow duration-300">
            <img
              src={imgSrc}
              alt={alt}
              loading="lazy"
              width={960}
              height={540}
              className="w-full h-auto object-cover aspect-video rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>
        <div className={`lg:col-span-6 space-y-4 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
          {badge && (
            <span className="inline-block rounded-full bg-[#EFE9E7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B02E0C]">
              {badge}
            </span>
          )}
          <h2 className="text-2xl md:text-3xl font-bold text-[#111827] leading-tight">{title}</h2>
          <p className="text-sm md:text-base text-[#6B7280] leading-relaxed">{description}</p>
          {highlights.length > 0 && (
            <ul className="space-y-2 pt-1">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <FaCheckCircle className="w-4 h-4 text-[#B02E0C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {ctaLabel && ctaHref && (
            <div className="pt-2">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#B02E0C] hover:bg-[#B83520] text-white px-6 py-2.5 text-sm font-bold transition-colors shadow-xs"
              >
                {ctaLabel}
                <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
