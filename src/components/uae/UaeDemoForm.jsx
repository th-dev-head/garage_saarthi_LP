"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import { API_URL } from "@/src/config/env";
import { trackUaeEvent } from "@/src/utils/pixel";
import GradientUnderline from "../common/GradientUnderline";

const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Al Ain",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

const WORKSHOP_TYPES = [
  "Independent Mechanical Garage",
  "Multi-Service Workshop",
  "Premium / Specialist Workshop",
  "Tyre / Quick-Service Centre",
  "Body / Paint Shop",
  "Detailing / PPF Centre",
  "Fleet Maintenance Workshop",
];

const CONTACT_METHODS = ["WhatsApp", "Video Call", "Email", "Phone Call"];

export default function UaeDemoForm({ bgClass = "bg-white" }) {
  const [name, setName] = useState("");
  const [workshopName, setWorkshopName] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [emirate, setEmirate] = useState("Dubai");
  const [workshopType, setWorkshopType] = useState(WORKSHOP_TYPES[0]);
  const [preferredMethod, setPreferredMethod] = useState("WhatsApp");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consent) {
      setSubmitError("Please confirm the privacy consent checkbox before submitting.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");

    const isEmail = contactValue.includes("@");
    const payload = {
      name: name.trim(),
      garageName: workshopName.trim(),
      email: isEmail ? contactValue.trim() : "",
      phone: isEmail ? "" : contactValue.trim(),
      country: "United Arab Emirates",
      city: emirate,
      workshopType,
      preferredContactMethod: preferredMethod,
      source: "uae_landing_demo_form",
    };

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
        setSubmitted(true);
        // Fire demo_request only after successful form response (no PII)
        trackUaeEvent("demo_request", {
          emirate,
          workshop_type: workshopType,
          preferred_contact: preferredMethod,
          page_type: "uae_landing",
        });
      } else {
        setSubmitError(data?.message || "Could not submit your request. Please try again.");
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="uae-demo-form"
      className={`py-16 md:py-24 px-4 lg:px-15 2xl:px-50 ${bgClass} flex justify-center`}
    >
      <div className="mx-auto max-w-full lg:max-w-5xl w-full">
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-10 lg:p-12 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3 py-1 rounded-full border border-orange-500/20 font-semibold inline-block">
              Book a Remote Demo
            </span>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              See GarageSaarthi for Your <GradientUnderline>UAE Workshop</GradientUnderline>
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Schedule a 20-minute live video walkthrough tailored to your garage size, bay workflow, and AED billing needs.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                Remote onboarding &amp; support from our team in India
              </p>
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                7-day free trial with full workflow setup help
              </p>
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                Works on Web, Android, and iOS
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 bg-white text-slate-900 rounded-2xl p-6 md:p-7">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <FaCheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900">Demo Request Received</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you. Our onboarding team will reach out via {preferredMethod} to schedule your UAE workshop walkthrough.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Workshop / Business Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={workshopName}
                      onChange={(e) => setWorkshopName(e.target.value)}
                      placeholder="Garage or service centre name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email or Phone (+971) *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactValue}
                      onChange={(e) => setContactValue(e.target.value)}
                      placeholder="name@workshop.ae or +971..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Emirate *
                    </label>
                    <select
                      value={emirate}
                      onChange={(e) => setEmirate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
                    >
                      {EMIRATES.map((em) => (
                        <option key={em} value={em}>
                          {em}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Workshop Type *
                    </label>
                    <select
                      value={workshopType}
                      onChange={(e) => setWorkshopType(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
                    >
                      {WORKSHOP_TYPES.map((wt) => (
                        <option key={wt} value={wt}>
                          {wt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Preferred Contact Method *
                    </label>
                    <select
                      value={preferredMethod}
                      onChange={(e) => setPreferredMethod(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
                    >
                      {CONTACT_METHODS.map((cm) => (
                        <option key={cm} value={cm}>
                          {cm}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300"
                  />
                  <span>
                    I agree to receive demo scheduling contact from GarageSaarthi in accordance with the{" "}
                    <Link href="/privacy-policy/" className="text-primary underline font-semibold">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {submitError && (
                  <p className="text-xs text-red-600 font-semibold">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full py-3 px-6 text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <FaPaperPlane className="w-3.5 h-3.5" />
                  {submitting ? "Submitting..." : "Book Free UAE Demo"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
