import React from "react";
import Image from "next/image";
import whatsappLogo from "@/src/assets/optimized/ecosystem/whatsapp.webp";
import androidIosLogo from "@/src/assets/optimized/ecosystem/android-ios.webp";
import cloudWebLogo from "@/src/assets/optimized/ecosystem/cloud-web.webp";
import excelLogo from "@/src/assets/optimized/ecosystem/excel.webp";
import pdfPrintLogo from "@/src/assets/optimized/ecosystem/pdf-print.webp";
import aiAssistantLogo from "@/src/assets/optimized/ecosystem/ai-assistant.webp";
import upiPaymentsLogo from "@/src/assets/optimized/ecosystem/upi-payments.webp";
import GradientUnderline from "./GradientUnderline";

const ECOSYSTEM_ITEMS = [
  {
    src: whatsappLogo,
    alt: "WhatsApp alerts and bill sharing integration",
    width: 190,
    height: 60,
  },
  {
    src: androidIosLogo,
    alt: "Android and iOS workshop mobile app",
    width: 190,
    height: 60,
  },
  {
    src: cloudWebLogo,
    alt: "Cloud web access from any laptop or browser",
    width: 190,
    height: 60,
  },
  {
    src: excelLogo,
    alt: "Excel .xlsx CA and workshop report exports",
    width: 190,
    height: 60,
  },
  {
    src: pdfPrintLogo,
    alt: "PDF invoices and thermal bill printing",
    width: 190,
    height: 60,
  },
  {
    src: aiAssistantLogo,
    alt: "AI Assistant parts finder and report studio",
    width: 190,
    height: 60,
  },
  {
    src: upiPaymentsLogo,
    alt: "UPI, Cash and Card split payment tracking",
    width: 200,
    height: 60,
  },
];

function MarqueeItem({ src, alt, width, height }) {
  return (
    <div className="shrink-0 flex items-center justify-center bg-white border border-slate-200/80 rounded-xl px-5 py-3 shadow-sm mx-3 select-none">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-[64px] md:h-[70px] w-auto object-contain"
        loading="lazy"
      />
    </div>
  );
}

export default function EcosystemMarquee({ bgClass = "bg-white" }) {
  const fadeFrom = bgClass === "bg-slate-50" ? "from-slate-50" : "from-white";

  return (
    <section
      className={`py-14 md:py-16 px-4 lg:px-15 2xl:px-50 ${bgClass} border-t border-slate-200/60 overflow-hidden`}
      aria-label="Tools and workflows connected with GarageSaarthi"
    >
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full">
            Built-In Ecosystem
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-text-dark mt-3.5 leading-tight">
            Connected With the Tools{" "}
            <GradientUnderline>Your Workshop Uses</GradientUnderline>
          </h2>
        </div>

        <div className="marquee-wrapper relative overflow-hidden py-1">
          {/* Edge fade gradients */}
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r ${fadeFrom} to-transparent z-10`}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l ${fadeFrom} to-transparent z-10`}
            aria-hidden="true"
          />

          <div className="animate-marquee">
            <div className="flex items-center">
              {ECOSYSTEM_ITEMS.map((item) => (
                <MarqueeItem key={item.alt} {...item} />
              ))}
            </div>
            <div className="flex items-center" aria-hidden="true">
              {ECOSYSTEM_ITEMS.map((item) => (
                <MarqueeItem key={`dup-${item.alt}`} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
