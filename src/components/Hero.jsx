"use client";

import { FRONTEND_URL } from "@/src/config/env";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaPlay, FaTimes, FaArrowRight, FaWhatsapp } from "react-icons/fa";
import Button from "./common/Button";
import HeroBg from "../assets/optimized/garagesaarthi-workshop-hero-bg.webp";
import { trackEvent } from "../utils/pixel";
import { useVisitorCountry } from "@/src/hooks/useVisitorCountry";

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [showWhatsapp, setShowWhatsapp] = useState(true);
  const visitor = useVisitorCountry();

  const whatsappUrl = `https://wa.me/917574045260?text=${encodeURIComponent(
    "Hi GarageSaarthi team, I visited your website (Landing Page) and would like to know more about GarageSaarthi."
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setShowWhatsapp(window.scrollY < 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showVideo]);

  return (
    <section id="home" className="relative w-full overflow-hidden">
      {/* Explicit LCP Preload */}
      <link
        rel="preload"
        as="image"
        href={typeof HeroBg === 'object' ? HeroBg.src : HeroBg}
        fetchPriority="high"
      />

      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={HeroBg}
          alt="GarageSaarthi Background"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 min-h-[300px] md:min-h-[400px] lg:min-h-[480px] xl:min-h-[540px] flex flex-col items-center justify-center px-4 pt-32 md:pt-40 lg:pt-44 pb-20 md:pb-24 lg:pb-28 text-center">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-white font-extrabold leading-normal mb-6">
            <span className="block text-3xl md:text-5xl mb-2">Garage Management Software</span>
            <span className="block text-white text-2xl md:text-4xl font-semibold">
              for Modern Workshops {visitor.inText}
            </span>
          </h1>

          <p className="text-white/80 text-base md:text-lg max-w-3xl mx-auto mb-10">
            All-in-one garage management platform for modern workshops to simplify digital job cards, billing, counter sales, inventory, CRM, staff, and service alerts.
          </p>

          <div className="flex flex-col min-[430px]:flex-row justify-center gap-4 w-fit mx-auto">
            <Button
              variant="hero"
              className="!px-8 !py-3 text-lg min-[350px]:text-lg pulse-border-effect"
              onClick={() => {
                trackEvent('Lead');
                window.open(`${FRONTEND_URL}/signup`, '_blank');
              }}
            >
              Start 7-Day Free Trial
              <FaArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              variant="secondary"
              className="!px-8 !py-3 text-lg min-[350px]:text-lg shadow-lg justify-center"
              onClick={() => setShowVideo(true)}
              icon={
                <span className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center shrink-0">
                  <FaPlay className="w-2 h-2 text-white pl-[1.5px]" />
                </span>
              }
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={() => setShowVideo(false)}>
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors cursor-pointer flex items-center justify-center"
            >
              <FaTimes className="w-5 h-5" />
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/UkcMfS-dvrM?autoplay=1"
              title="GarageSaarthi Dashboard Explained"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Subtle Home-Top WhatsApp Button (hides on scroll) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GarageSaarthi on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 shadow-md hover:border-[#25D366]/60 hover:text-slate-900 hover:shadow-lg transition-all duration-300 ${
          showWhatsapp && !showVideo
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <FaWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" />
        <span>WhatsApp</span>
      </a>
    </section>
  );
};

export default Hero;
