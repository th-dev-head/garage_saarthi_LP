"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaFileDownload,
  FaArrowRight,
  FaChevronRight,
  FaCheckCircle,
  FaPrint,
  FaFilePdf,
  FaFileExcel,
} from "react-icons/fa";
import PageLayout from "@/src/components/common/PageLayout";
import Button from "@/src/components/common/Button";
import GradientUnderline from "@/src/components/common/GradientUnderline";
import PlayStoreBadge from "@/src/components/common/PlayStoreBadge";
import AppStoreBadge from "@/src/components/common/AppStoreBadge";
import AccordionFAQ from "@/src/components/common/AccordionFAQ";
import PromoCTA from "@/src/components/common/PromoCTA";
import FeatureVisualShowcase from "@/src/components/common/FeatureVisualShowcase";
import jobCardImg from "@/src/assets/optimized/job-card/job-card-workflow.webp";
import inspectionImg from "@/src/assets/optimized/vehicle-inspection/vehicle-inspection-checklist.webp";
import { FRONTEND_URL } from "@/src/config/env";
import { trackEvent } from "@/src/utils/pixel";

export default function TemplateDetailView({ template }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [excelSuccess, setExcelSuccess] = useState(false);

  if (!template) return null;

  const isJobCard = template.slug === "garage-job-card-template";

  const handleDownload = () => {
    trackEvent("template_download", {
      page_path: `/resources/templates/${template.slug}/`,
      template_name: template.title,
      format: "pdf_print",
    });
    setDownloadSuccess(true);
    setExcelSuccess(false);
    setTimeout(() => {
      window.print();
    }, 400);
  };

  const handleExcelDownload = () => {
    trackEvent("template_download", {
      page_path: `/resources/templates/${template.slug}/`,
      template_name: template.title,
      format: "csv_excel",
    });
    const escapeCsv = (val) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = isJobCard
      ? [
          ["Section", "Field", "Value / Entry", "Notes"],
          ["Workshop Header", "Workshop Name / Date / Job Card No.", "", ""],
          ["Customer Details", "Customer Name / Mobile / Email / Address", "", ""],
          ["Vehicle Details", "Make & Model / Registration No. / VIN / Odometer / Fuel Level", "", ""],
          ["Complaints", "Customer Stated Complaints", "", ""],
          ["Diagnostics", "Technician Inspection & Diagnostic Findings", "", ""],
          ["Parts & Labour", "Item / Part Name", "Qty / Hours", "Unit Price", "Tax %", "Line Total"],
          ["Parts & Labour", "", "", "", "", ""],
          ["Parts & Labour", "", "", "", "", ""],
          ["Parts & Labour", "", "", "", "", ""],
          ["Summary", "Subtotal / Tax / Discount / Grand Total", "", ""],
          ["Approval", "Customer Signature & Date", "", "Estimate Authorized"],
          ["Delivery", "Payment Status / Gate Pass No. / Supervisor Sign", "", ""],
        ]
      : [
          ["#", "Checkpoint / Section", "Status (Pass / Attention / Fail)", "Notes / Photo Taken"],
          ...(template.keyCheckpoints || []).map((cp, i) => [i + 1, cp, "", ""]),
        ];
    const csv = rows.map((r) => r.map(escapeCsv).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${template.slug}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExcelSuccess(true);
    setDownloadSuccess(false);
  };

  const handleTrialClick = () => {
    trackEvent("trial_cta_click", {
      page_path: `/resources/templates/${template.slug}/`,
      page_name: `template_${template.slug}`,
      cta_location: "template_detail_cta",
      cta_label: "Start 7-Day Free Trial",
      destination: `${FRONTEND_URL}/signup`,
    });
    window.open(`${FRONTEND_URL}/signup`, "_blank");
  };

  const templateFaqs = isJobCard
    ? [
        {
          question: "How should my workshop team use the Job Card Work Order Template?",
          answer:
            "Print out standard copies or open the Excel/CSV file at vehicle intake. Service advisors record customer details, vehicle plate, odometer, fuel level, complaints, and itemized parts & labour before getting customer sign-off.",
        },
        {
          question: "Can I customize the job card fields or add my workshop logo?",
          answer:
            "Yes, you can edit the downloaded spreadsheet in Excel or Google Sheets to add your workshop name, logo, tax fields, and terms. GarageSaarthi also lets you generate branded digital job cards with custom fields on web and mobile.",
        },
        {
          question: "Can I send this job card or estimate directly to car owners on WhatsApp?",
          answer:
            "With GarageSaarthi, yes! Create a digital job card, attach vehicle condition photos, and share itemized estimates or PDF bills directly on WhatsApp for fast customer approval.",
        },
      ]
    : [
        {
          question: `How should my workshop team use the ${template.shortTitle}?`,
          answer:
            "Print out standard copies and attach them to the vehicle clipboard at intake. Service advisors or lead technicians tick off each checkpoint and have the customer sign during key handover.",
        },
        {
          question: "Can I customize the items or add my workshop branding?",
          answer:
            "Yes, you can edit or customize the checklist items to include your shop logo and terms. GarageSaarthi also lets you customize your digital inspection checklist on mobile with custom fields.",
        },
        {
          question: "Can this inspection checklist be sent directly to vehicle owners?",
          answer:
            "With GarageSaarthi, yes! Our mobile technician app lets mechanics snap photos of worn brakes or body dents and send a digital interactive inspection report directly to the vehicle owner on WhatsApp.",
        },
      ];

  return (
    <PageLayout>
      {/* 1. Hero: Dark gradient with pt-48 matching rest of site */}
      <section className="relative pt-48 pb-20 md:pt-45 md:pb-24 px-4 lg:px-15 2xl:px-50 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white overflow-hidden flex justify-center">
        {/* Decorative Blobs */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-full lg:max-w-4xl w-full relative z-10 flex flex-col items-center text-center">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-6 font-medium flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <FaChevronRight className="w-2 h-2 text-slate-500" />
            <Link href="/resources/" className="hover:text-white transition-colors">
              Resources
            </Link>
            <FaChevronRight className="w-2 h-2 text-slate-500" />
            <Link href="/resources/templates/" className="hover:text-white transition-colors">
              Templates
            </Link>
            <FaChevronRight className="w-2 h-2 text-slate-500" />
            <span className="text-orange-400 font-semibold truncate max-w-xs">{template.shortTitle}</span>
          </nav>

          {/* Eyebrow Badge */}
          <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3.5 py-1.5 rounded-full border border-orange-500/20 font-semibold mb-6 inline-flex items-center gap-2">
            <FaFileDownload className="w-3.5 h-3.5" />
            <span>{template.category}</span>
          </span>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight max-w-3xl">
            {template.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed">
            {template.description}
          </p>

          {/* Direct Print Button in Hero */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-8">
            <Button
              variant="hero"
              onClick={handleDownload}
              className="w-full sm:w-auto text-base !py-3.5 !px-8 cursor-pointer shadow-lg hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2"
            >
              <FaFileDownload className="w-4 h-4 mr-1" />
              Download / Print Free Format
            </Button>
            <Link
              href="/resources/tools/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all inline-flex items-center justify-center"
            >
              Explore Free Calculators
            </Link>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <PlayStoreBadge />
            <AppStoreBadge />
          </div>
        </div>
      </section>

      {/* 2. Template Preview & Checklist Details */}
      <section className="py-16 md:py-20 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
        <div className="mx-auto max-w-full lg:max-w-4xl w-full">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
            {/* Download Action Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Format</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{template.format} ({template.fileSize})</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleExcelDownload}
                  className="w-full sm:w-auto text-xs font-bold py-3 px-5 rounded-full border border-emerald-600 text-emerald-700 bg-white hover:bg-emerald-50 transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <FaFileExcel className="w-3.5 h-3.5" /> Download Excel (.csv)
                </button>
                <Button
                  variant="hero"
                  onClick={handleDownload}
                  className="w-full sm:w-auto text-xs !py-3 !px-6 cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <FaPrint className="w-3.5 h-3.5 mr-1" /> Print / Save as PDF
                </Button>
              </div>
            </div>

            {downloadSuccess && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                <FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Opening print dialog. You can save as PDF or print directly on any workshop printer!
              </div>
            )}

            {excelSuccess && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                <FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Downloaded {template.slug}.csv — opens cleanly in Microsoft Excel and Google Sheets!
              </div>
            )}

            {/* Key Checklist Sections */}
            {template.keyCheckpoints && (
              <div>
                <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
                  Checklist Contents
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
                  What&apos;s Included in This Standardized Sheet
                </h2>
                <div className="space-y-3">
                  {template.keyCheckpoints.map((cp, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50/70 border border-slate-100 flex items-start gap-3 hover:bg-slate-50 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#EFE9E7] text-[#B02E0C] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        {idx + 1}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        {cp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Operational Best Practices */}
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
                Digital Evolution
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Why Modern Garages are Going 100% Digital
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Paper checklists and carbon-copy job cards are a great first step, but they often get grease-stained, misplaced, or forgotten when preparing the final customer invoice.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                With <strong>GarageSaarthi</strong>, mechanics complete this exact inspection directly on a mobile device, taking photos of worn brake pads or body dents that are instantly sent to the car owner on WhatsApp for 1-click digital approval.
              </p>
            </div>

            {/* Contextual Box */}
            <div className="p-7 rounded-2xl bg-slate-50 text-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border border-slate-200 shadow-xs">
              <div>
                <span className="text-xs font-bold text-[#B02E0C] uppercase tracking-widest bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-2">
                  Upgrade to Mobile App
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-1">Want to run this format digitally on WhatsApp?</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-md">Eliminate paper waste and get instant digital approvals with photos.</p>
              </div>
              <Button
                variant="hero"
                onClick={handleTrialClick}
                className="text-xs !py-3 !px-5 cursor-pointer shadow-md shrink-0"
              >
                Start Free Trial <FaArrowRight className="w-3 h-3 ml-2" />
              </Button>
            </div>

            {/* Connected Workshop Guides & Software */}
            <div className="pt-8 border-t border-slate-100">
              <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block mb-3">
                Related Tools &amp; Software
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Turn This Template Into a Complete Workshop Workflow
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
                <Link
                  href="/solutions/garage-job-card-software/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>Garage Job Card Software</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
                <Link
                  href="/features/job-card-management/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>Job Card UI Features</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
                <Link
                  href="/features/vehicle-inspection/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>Digital Vehicle Inspection</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
                <Link
                  href="/resources/blogs/complete-guide-to-workshop-job-cards/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>Complete Job Card Guide</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
                <Link
                  href="/resources/tools/workshop-labour-rate-calculator/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>Labour Rate Calculator</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
                <Link
                  href="/resources/templates/"
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-[#EFE9E7]/40 transition-colors font-semibold text-slate-800 flex items-center justify-between gap-2"
                >
                  <span>All Free Templates</span>
                  <FaArrowRight className="w-3 h-3 text-primary shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 Visual Digital Upgrade */}
      <FeatureVisualShowcase
        variant="split-right"
        bgClass="bg-white"
        badge="Go Paperless in 2 Minutes"
        title={isJobCard ? "Upgrade From Paper Job Cards to Digital Tracking" : "Run Photo-Backed Digital Vehicle Inspections"}
        description={
          isJobCard
            ? "Convert this printable job card template into live mobile job cards with photos, optional Free Text line items, bay tracking, and 1-click GST or AED invoicing."
            : "Replace clipboard checklists with mobile multi-point inspections, timestamped damage photos, and instant WhatsApp customer summaries."
        }
        image={isJobCard ? jobCardImg : inspectionImg}
        alt={
          isJobCard
            ? "3D illustration of GarageSaarthi digital job card workflow replacing paper templates"
            : "3D illustration of digital vehicle inspection checklist with damage markers and photo capture"
        }
        highlights={[
          "Instant WhatsApp estimate & approval sharing",
          "Timestamped photo proof attached to every job",
          "Search past service history by plate in 2 seconds",
        ]}
        ctaLabel={isJobCard ? "Explore Job Card Software" : "Explore Inspection Feature"}
        ctaHref={isJobCard ? "/solutions/garage-job-card-software/" : "/features/vehicle-inspection/"}
      />

      {/* 3. FAQ Section */}
      <AccordionFAQ
        className="bg-slate-50 border-t border-slate-100"
        title="Frequently Asked"
        titleHighlight="Questions"
        subtitle="Common questions about using this standardized template."
        faqs={templateFaqs}
      />

      {/* 4. Bottom Promo CTA */}
      <PromoCTA
        title="Ready to Put Your Workshop on Autopilot?"
        subtitle="Join workshops managing digital job cards, spare parts inventory, and WhatsApp estimates effortlessly."
        bgClass="bg-white"
      />
    </PageLayout>
  );
}
