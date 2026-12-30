"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  FaBookOpen,
  FaClock,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
  FaWrench,
  FaChartBar,
  FaFileInvoice,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaClipboardList,
} from "react-icons/fa";
import PageLayout from "@/src/components/common/PageLayout";
import Button from "@/src/components/common/Button";
import GradientUnderline from "@/src/components/common/GradientUnderline";
import PlayStoreBadge from "@/src/components/common/PlayStoreBadge";
import AppStoreBadge from "@/src/components/common/AppStoreBadge";
import AccordionFAQ from "@/src/components/common/AccordionFAQ";
import PromoCTA from "@/src/components/common/PromoCTA";
import { BLOGS_DATA } from "@/src/data/resourcesData";
import { FRONTEND_URL } from "@/src/config/env";
import { trackEvent } from "@/src/utils/pixel";
import { getCachedBlogs } from "@/src/utils/blogCache";

const ITEMS_PER_PAGE = 9;

const CATEGORY_FILTERS = [
  { id: "all", label: "All Articles" },
  { id: "Operations & Workflow", label: "Operations" },
  { id: "Profitability & Finance", label: "Finance" },
  { id: "Compliance & Tax", label: "Tax & GST" },
  { id: "Marketing & Growth", label: "Marketing" },
  { id: "Inventory & Spares", label: "Inventory" },
];

function renderCategoryIcon(category, className) {
  switch (category) {
    case "Operations & Workflow":
      return <FaWrench className={className} />;
    case "Profitability & Finance":
      return <FaChartBar className={className} />;
    case "Compliance & Tax":
      return <FaFileInvoice className={className} />;
    case "Marketing & Growth":
      return <FaMapMarkerAlt className={className} />;
    case "Inventory & Spares":
      return <FaBoxOpen className={className} />;
    default:
      return <FaClipboardList className={className} />;
  }
}

function BlogCardMedia({ blog, className = "", iconClassName = "w-10 h-10", index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(blog.coverImage) && !imgError;

  if (hasImage) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={blog.coverImage}
          alt={blog.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>
    );
  }

  // Strictly GarageSaarthi brand gradients (no off-brand colors)
  const bgGradient =
    index % 2 === 0
      ? "bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950"
      : "bg-gradient-to-br from-[#B02E0C] via-[#C93E14] to-[#FF643C]";

  return (
    <div
      className={`relative overflow-hidden ${bgGradient} flex items-center justify-center ${className}`}
    >
      <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/15 rounded-full blur-2xl pointer-events-none" />
      {renderCategoryIcon(
        blog.category,
        `${iconClassName} text-white/95 drop-shadow-sm relative z-10 group-hover:scale-110 transition-transform duration-300`
      )}
    </div>
  );
}

function MidGridCTA({ onClick }) {
  return (
    <div className="my-8 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 px-6 py-7 sm:px-9 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-sm">
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Run your garage smarter
        </h3>
        <p className="mt-1 text-sm text-slate-300">
          Digital job cards, WhatsApp estimates and GST billing in one place.
        </p>
      </div>
      <Button
        variant="trial"
        onClick={onClick}
        icon={<FaArrowRight className="w-3.5 h-3.5" />}
        className="shrink-0"
      >
        Start 7-Day Free Trial
      </Button>
    </div>
  );
}

function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const items = [1];
  if (currentPage > 3) items.push("start-ellipsis");

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let i = start; i <= end; i++) {
    items.push(i);
  }

  if (currentPage < totalPages - 2) items.push("end-ellipsis");
  items.push(totalPages);
  return items;
}

export default function BlogsListView({ initialBlogs = BLOGS_DATA }) {
  const [selectedTag, setSelectedTag] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [blogsList, setBlogsList] = useState(
    Array.isArray(initialBlogs) && initialBlogs.length > 0 ? initialBlogs : BLOGS_DATA
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getCachedBlogs().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setBlogsList(data);
      }
    });
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogsList.filter((b) => {
      const matchesCategory = selectedTag === "all" || b.category === selectedTag;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        b.title?.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q) ||
        b.category?.toLowerCase().includes(q)
      );
    });
  }, [blogsList, selectedTag, searchQuery]);

  const hasFeaturedOnPage1 =
    selectedTag === "all" && !searchQuery.trim() && filteredBlogs.length > 1;
  const showFeatured = hasFeaturedOnPage1 && currentPage === 1;
  const featuredBlog = showFeatured ? filteredBlogs[0] : null;
  const gridSource = hasFeaturedOnPage1 ? filteredBlogs.slice(1) : filteredBlogs;

  const totalPages = Math.max(1, Math.ceil(gridSource.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const displayedBlogs = gridSource.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const totalMatching = filteredBlogs.length;
  const showingStart =
    totalMatching === 0 ? 0 : showFeatured ? 1 : (hasFeaturedOnPage1 ? 1 : 0) + startIndex + 1;
  const showingEnd =
    totalMatching === 0
      ? 0
      : showFeatured
      ? 1 + displayedBlogs.length
      : (hasFeaturedOnPage1 ? 1 : 0) + startIndex + displayedBlogs.length;

  const paginationItems = useMemo(
    () => getPaginationItems(currentPage, totalPages),
    [currentPage, totalPages]
  );

  const firstRowBlogs = displayedBlogs.slice(0, 3);
  const remainingBlogs = displayedBlogs.slice(3);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    if (typeof window !== "undefined") {
      const el = document.getElementById("articles-grid");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleTrialClick = (ctaLocation = "hero") => {
    trackEvent("trial_cta_click", {
      page_path: "/resources/blogs/",
      page_name: "blogs_list",
      cta_location: ctaLocation,
      cta_label: "Start 7-Day Free Trial",
      destination: `${FRONTEND_URL}/signup`,
    });
    window.open(`${FRONTEND_URL}/signup`, "_blank");
  };

  const blogFaqs = [
    {
      question: "How often are new workshop operational guides published?",
      answer:
        "We regularly publish practical insights and actionable teardowns on garage profitability, spare parts management, GST/VAT billing, and customer retention strategies based on real workshop data.",
    },
    {
      question: "Can I implement these recommendations without specialized software?",
      answer:
        "Yes! Our articles contain foundational frameworks you can start on paper or spreadsheets today. When you outgrow manual processes, GarageSaarthi automates these exact workflows end-to-end.",
    },
    {
      question: "Can workshop owners contribute or suggest article topics?",
      answer:
        "Absolutely. Reach out to our editorial team via WhatsApp or support email with specific garage challenges you want addressed in detailed teardowns.",
    },
  ];

  const renderCard = (blog, idx) => (
    <article
      key={blog.id || blog.slug}
      className="bg-white rounded-2xl border border-slate-200/80 hover:border-[#B02E0C]/40 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
    >
      <Link href={`/resources/blogs/${blog.slug}/`} className="block">
        <BlogCardMedia
          blog={blog}
          index={idx}
          className="h-44 sm:h-48 w-full"
          iconClassName="w-10 h-10"
        />
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-bold text-[#B02E0C] bg-[#EFE9E7] px-2.5 py-1 rounded-full text-[11px] leading-none">
            {blog.category}
          </span>
          <span className="text-slate-400 font-medium text-xs shrink-0 flex items-center gap-1">
            <FaClock className="w-3 h-3" /> {blog.readTime}
          </span>
        </div>

        <h2 className="text-lg font-bold text-[#111827] group-hover:text-[#B02E0C] transition-colors leading-snug line-clamp-2">
          <Link href={`/resources/blogs/${blog.slug}/`}>{blog.title}</Link>
        </h2>

        <p className="mt-2.5 text-sm text-[#6B7280] leading-relaxed line-clamp-3 flex-1">
          {blog.excerpt}
        </p>

        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">{blog.publishedDate}</span>
          <Link
            href={`/resources/blogs/${blog.slug}/`}
            className="inline-flex items-center gap-1 font-bold text-[#B02E0C] group-hover:translate-x-0.5 transition-transform"
          >
            Read Now <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </article>
  );

  return (
    <PageLayout>
      {/* 1. Hero: Standard GarageSaarthi dark gradient matching rest of site */}
      <section className="relative pt-48 pb-24 md:pt-45 md:pb-32 px-4 lg:px-15 2xl:px-50 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white overflow-hidden flex justify-center">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-full lg:max-w-5xl w-full relative z-10 text-center flex flex-col items-center">
          <div className="flex flex-col items-center text-center max-w-4xl">
            <span className="text-xs uppercase tracking-widest bg-orange-600/30 text-orange-400 px-3.5 py-1.5 rounded-full border border-orange-500/20 font-semibold mb-6 inline-flex items-center gap-2">
              <FaBookOpen className="w-3.5 h-3.5" />
              <span>The GarageSaarthi Blog</span>
            </span>

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Garage Management{" "}
              <GradientUnderline>Articles & Actionable Guides</GradientUnderline>
            </h1>

            <p className="text-base md:text-lg text-slate-300 mb-8 max-w-3xl leading-relaxed">
              Practical guides on job cards, GST billing, spare parts inventory, profit margins, and growth for car and bike workshops in India.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-10">
              <Button
                variant="hero"
                onClick={() => handleTrialClick("hero")}
                className="w-full sm:w-auto text-base !py-3.5 !px-8 cursor-pointer shadow-lg hover:shadow-orange-500/25 transition-all"
              >
                Start 7-Day Free Trial
                <FaArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Link
                href="/resources/tools/"
                className="w-full sm:w-auto px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all inline-flex items-center justify-center"
              >
                Explore Free Calculators
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
              <PlayStoreBadge />
              <AppStoreBadge />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar, Search, Featured Card & All Articles Grid */}
      <section
        id="articles-grid"
        className="scroll-mt-24 py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center"
      >
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
          {/* Filter Pills + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = selectedTag === cat.id;
                const count =
                  cat.id === "all"
                    ? blogsList.length
                    : blogsList.filter((b) => b.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedTag(cat.id);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#B02E0C] text-white shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200/80 hover:border-[#B02E0C]/30 hover:bg-slate-100"
                    }`}
                  >
                    {cat.label}
                    {count > 0 && (
                      <span
                        className={`ml-1.5 text-[10px] ${
                          isActive ? "text-orange-100" : "text-slate-400"
                        }`}
                      >
                        ({count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64 shrink-0">
              <FaSearch className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white border border-slate-200/80 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#B02E0C]/50 focus:ring-2 focus:ring-[#B02E0C]/10 transition-all"
              />
            </div>
          </div>

          {/* Results Summary Caption */}
          {totalMatching > 0 && (
            <div className="mb-5 flex items-center justify-between text-xs sm:text-sm text-[#6B7280]">
              <p>
                Showing{" "}
                <span className="font-semibold text-[#111827]">
                  {showingStart}–{showingEnd}
                </span>{" "}
                of <span className="font-semibold text-[#111827]">{totalMatching}</span>{" "}
                {totalMatching === 1 ? "article" : "articles"}
              </p>
              {totalPages > 1 && (
                <p className="text-xs text-slate-400 font-medium">
                  Page {currentPage} of {totalPages}
                </p>
              )}
            </div>
          )}

          {/* Featured Top Article */}
          {featuredBlog && (
            <article className="mb-8 bg-white rounded-2xl border border-slate-200/80 hover:border-[#B02E0C]/40 shadow-sm hover:shadow-md transition-all overflow-hidden group grid grid-cols-1 lg:grid-cols-12">
              <Link
                href={`/resources/blogs/${featuredBlog.slug}/`}
                className="lg:col-span-5 block"
              >
                <BlogCardMedia
                  blog={featuredBlog}
                  index={0}
                  className="h-52 sm:h-64 lg:h-full min-h-[230px] w-full"
                  iconClassName="w-14 h-14"
                />
              </Link>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                  <span className="font-bold text-[#B02E0C] bg-[#EFE9E7] px-3 py-1 rounded-full text-[11px] leading-none">
                    {featuredBlog.category}
                  </span>
                  <span className="text-slate-500 font-medium flex items-center gap-1">
                    Featured · <FaClock className="w-3 h-3" /> {featuredBlog.readTime}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111827] group-hover:text-[#B02E0C] transition-colors leading-tight">
                  <Link href={`/resources/blogs/${featuredBlog.slug}/`}>
                    {featuredBlog.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed line-clamp-3">
                  {featuredBlog.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-400 font-medium">
                    {featuredBlog.publishedDate}
                  </span>
                  <Link
                    href={`/resources/blogs/${featuredBlog.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B02E0C] group-hover:translate-x-1 transition-transform"
                  >
                    Read article <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Empty State */}
          {!featuredBlog && displayedBlogs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-sm">
              <p className="text-base font-semibold text-[#111827]">No matching articles found</p>
              <p className="mt-1 text-sm text-[#6B7280]">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTag("all");
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#B02E0C] text-white text-xs font-semibold cursor-pointer hover:bg-[#B83520] transition-colors"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              {/* First 3 Cards */}
              {firstRowBlogs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {firstRowBlogs.map((blog, idx) => renderCard(blog, idx + 1))}
                </div>
              )}

              {/* Mid-Grid Brand CTA Banner (only when more than 3 cards exist) */}
              {remainingBlogs.length > 0 && (
                <MidGridCTA onClick={() => handleTrialClick("mid_banner")} />
              )}

              {/* Remaining Cards */}
              {remainingBlogs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {remainingBlogs.map((blog, idx) => renderCard(blog, idx + 4))}
                </div>
              )}
            </>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  currentPage === 1
                    ? "bg-slate-200/60 text-slate-400 cursor-not-allowed"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer shadow-xs"
                }`}
              >
                <FaChevronLeft className="w-2.5 h-2.5" /> Previous
              </button>

              {paginationItems.map((item) =>
                typeof item === "string" ? (
                  <span
                    key={item}
                    aria-hidden="true"
                    className="w-8 h-9 flex items-center justify-center text-xs font-bold text-slate-400 select-none"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handlePageChange(item)}
                    aria-current={currentPage === item ? "page" : undefined}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      currentPage === item
                        ? "bg-[#B02E0C] text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  currentPage === totalPages
                    ? "bg-slate-200/60 text-slate-400 cursor-not-allowed"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer shadow-xs"
                }`}
              >
                Next <FaChevronRight className="w-2.5 h-2.5" />
              </button>
            </div>
          )}

          {/* Complete Article Index (ensures all paginated blogs remain crawlable in static HTML) */}
          {blogsList.length > ITEMS_PER_PAGE && (
            <nav
              aria-label="All Workshop Guides"
              className="mt-14 pt-8 border-t border-slate-200"
            >
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                All Workshop Guides ({blogsList.length})
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                {blogsList.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/resources/blogs/${b.slug}/`}
                      className="text-xs sm:text-sm text-slate-700 hover:text-[#B02E0C] hover:underline line-clamp-1 transition-colors"
                    >
                      {b.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>

      {/* 3. FAQ Section */}
      <AccordionFAQ
        className="bg-white border-t border-slate-100"
        title="Frequently Asked"
        titleHighlight="Questions"
        subtitle="Learn how to get the most value from our garage management guides."
        faqs={blogFaqs}
      />

      {/* 4. Bottom Promo CTA */}
      <PromoCTA
        title="Stop Managing Your Garage on Paper & Spreadsheets"
        subtitle="Automate job cards, track mechanic hours, prevent inventory theft, and send instant WhatsApp invoices with GarageSaarthi."
        bgClass="bg-slate-50"
      />
    </PageLayout>
  );
}
