"use client";

import React, { useState, useEffect } from "react";
import { FaTimes, FaArrowRight } from "react-icons/fa";
import GformBg from "../assets/optimized/garagesaarthi-contact-form-bg.webp";
import BookDemoIcon from "../assets/icons/book-garage-software-demo.webp";
import Button from "./common/Button";
import { API_URL } from "@/src/config/env";
import { useVisitorCountry } from "@/src/hooks/useVisitorCountry";
import { COUNTRY_DIAL_CODES, getDialCodeByCountry } from "@/src/data/countryDialCodes";
import CustomSelect from "./common/CustomSelect";

const DIAL_CODE_OPTIONS = COUNTRY_DIAL_CODES.map((c) => ({
  value: c.code,
  label: `${c.code} (${c.dialCode})`,
  dialCode: c.dialCode,
}));

const ContactSection = () => {
  const visitor = useVisitorCountry();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [countryIso, setCountryIso] = useState("IN");
  const [hasCustomDialCode, setHasCustomDialCode] = useState(false);
  const [mobile, setMobile] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedMobile, setSubmittedMobile] = useState("");

  const selectedCountry = DIAL_CODE_OPTIONS.find((c) => c.value === countryIso);
  const dialCode = selectedCountry ? selectedCountry.dialCode : "";

  useEffect(() => {
    if (!hasCustomDialCode && visitor?.code) {
      const detectedDial = getDialCodeByCountry(visitor.code);
      if (detectedDial) {
        setCountryIso(String(visitor.code).trim().toUpperCase());
      } else {
        setCountryIso("");
      }
    }
  }, [visitor?.code, hasCustomDialCode]);

  const handleBookDemo = async (e) => {
    e.preventDefault();
    if (!dialCode) {
      setSubmitError("Please select your country dial code.");
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");

    const formData = new FormData(e.target);
    const cleanDigits = (formData.get("mobile") || mobile || "")
      .toString()
      .replace(/\D/g, "");
    const fullMobile = `${dialCode} ${cleanDigits}`.trim();

    const payload = {
      fullName: (formData.get("full_name") || "").toString().trim(),
      mobile: fullMobile,
      countryCode: dialCode,
      garageName: (formData.get("garage_name") || "").toString().trim(),
      message: (formData.get("message") || "").toString().trim(),
      source: "Landing Page Demo Form",
    };

    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("utm_source")) payload.utm_source = urlParams.get("utm_source");
      if (urlParams.get("utm_medium")) payload.utm_medium = urlParams.get("utm_medium");
      if (urlParams.get("utm_campaign")) payload.utm_campaign = urlParams.get("utm_campaign");
      if (urlParams.get("utm_term")) payload.utm_term = urlParams.get("utm_term");
      if (urlParams.get("utm_content")) payload.utm_content = urlParams.get("utm_content");
    }

    try {
      const response = await fetch(`${API_URL}/public/demo-inquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data?.success) {
        setSubmittedMobile(fullMobile);
        setIsModalOpen(true);
        e.target.reset();
        setMobile("");
      } else {
        setSubmitError(
          data?.message ||
          "Something went wrong. Please try again."
        );
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-4 lg:px-15 2xl:px-50 pt-10 lg:pt-20 pb-10 lg:pb-20 flex justify-center bg-slate-50">
      <div
        className="relative w-full mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full min-h-[420px] rounded-xl overflow-hidden flex items-center"
        style={{
          backgroundImage: `url(${GformBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-black/90" />

        {/* Content */}
        <div className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-5 px-6 md:px-12 lg:px-16 h-full">
          {/* Left Content */}
          <div className="flex-1 text-white flex flex-col justify-center h-full pt-6 lg:pt-0">
            <h2 className="text-xl md:text-2xl lg:text-[40px] font-semibold leading-tight mb-6">
              Ready to Simplify Your Garage
              <br className="hidden md:block" /> Management?
            </h2>

            <p className="text-white/80 text-base md:text-lg max-w-xl mb-3">
              Get a free, personalized demo from our experts.
            </p>

            <p className="text-white/70 text-base md:text-lg max-w-xl">
              We'll help you set up GarageSaarthi, understand all features, and
              get your garage running smarter from day one.
            </p>
          </div>

          {/* Right Form */}
          <form onSubmit={handleBookDemo} className="w-full lg:max-w-[380px] mt-5">
            {/* Full Name - Full Width */}
            <div className="mb-4">
              <label className="text-white text-xs mb-1 block">
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                required
                placeholder="Full name"
                className="w-full rounded-xl px-4 py-3 text-sm bg-white outline-none"
              />
            </div>

            {/* Phone Number - Full Width with Country Dial Code */}
            <div className="mb-4">
              <label className="text-white text-xs mb-1 block">Phone Number</label>
              <div className="flex items-stretch w-full rounded-xl bg-white">
                <CustomSelect
                  value={countryIso}
                  onChange={(val) => {
                    setCountryIso(val);
                    setHasCustomDialCode(true);
                    setSubmitError("");
                  }}
                  options={DIAL_CODE_OPTIONS}
                  placeholder="Code"
                  className="!w-[115px] shrink-0"
                  buttonClassName="!rounded-r-none !rounded-l-xl !border-0 !border-r !border-slate-200 !bg-slate-100 !py-3 !px-2.5 !ring-0 font-medium"
                  listClassName="!max-h-[188px] !w-44"
                />
                <input
                  type="tel"
                  name="mobile"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  placeholder="Phone Number"
                  pattern="[0-9]{6,15}"
                  title="Enter 6 to 15 digits"
                  maxLength={15}
                  className="flex-1 min-w-0 rounded-r-xl px-3 py-3 text-sm bg-white outline-none"
                />
              </div>
            </div>

            {/* Garage/Workshop Name - Full Width */}
            <div className="mb-4">
              <label className="text-white text-xs mb-1 block">
                Garage/Workshop Name
              </label>
              <input
                type="text"
                name="garage_name"
                required
                placeholder="Garage Name"
                className="w-full rounded-xl px-4 py-3 text-sm bg-white outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="text-white text-xs mb-1 block">
                Your Message
              </label>
              <textarea
                name="message"
                rows="3"
                required
                placeholder="Write your message"
                className="w-full rounded-2xl px-4 py-3 text-sm bg-white outline-none resize-none"
              />
            </div>

            {submitError && (
              <p className="text-red-400 text-xs mb-3 text-center">{submitError}</p>
            )}

            <div className="relative flex justify-start pb-6">
              <Button
                type="submit"
                variant="hero"
                className="w-full sm:w-auto justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Book Demo"}
                {!isSubmitting && (
                  <FaArrowRight className="w-4 h-4 ml-2" />
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
      {/* Success Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 ">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-xl w-full max-w-full md:max-w-3xl 2xl:max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#EFE9E7] hover:bg-[#f3e6e1] transition-colors z-20 cursor-pointer flex items-center justify-center"
            >
              <FaTimes className="w-4 h-4 text-gray-600" />
            </button>

            <div className="py-12 md:py-10 2xl:py-15 px-8 flex flex-col items-center text-center">
              {/* Image */}
              <div className="w-full flex justify-center pb-5 2xl:pb-8">
                <img
                  src={BookDemoIcon}
                  alt="Booking Success"
                  className="block w-full max-w-md"
                />
              </div>

              {/* Text */}
              <h3 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-4">
                Your demo is successfully booked
              </h3>
              <p className="text-gray-600 text-sm md:text-md 2xl:text-xl max-w-xl 2xl:max-w-2xl leading-relaxed">
                You will receive a response regarding your GarageSaarthi registration demo on your Mobile Number <span className="font-bold text-[#0F172A]">{submittedMobile}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;

