"use client";
import { FRONTEND_URL } from "@/src/config/env";
import React, { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { FaTimes, FaArrowRight, FaChevronDown } from "react-icons/fa";
import Button from "./Button";
import CountryFlag from "./CountryFlag";
import GLogo from "../../assets/icons/Glogo.webp";
import { trackEvent } from "../../utils/pixel";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpenMobile, setIsSolutionsOpenMobile] = useState(false);
  const [isFeaturesOpenMobile, setIsFeaturesOpenMobile] = useState(false);
  const [isDiscoverOpenMobile, setIsDiscoverOpenMobile] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const cleanPath = pathname?.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : (pathname || "");
  let active = "";
  if (cleanPath === "/pricing") {
    active = "Pricing";
  } else if (cleanPath === "/industries") {
    active = "Discover";
  } else if (cleanPath === "/contact" || cleanPath === "/book-demo") {
    active = "Contact";
  } else if (cleanPath === "" || cleanPath === "/" || cleanPath === "/home") {
    active = "Home";
  } else if (cleanPath.startsWith("/solutions")) {
    active = "Solutions";
  } else if (cleanPath.startsWith("/features") || cleanPath.startsWith("/feature")) {
    active = "Features";
  } else if (cleanPath.startsWith("/locations") || cleanPath.startsWith("/resources")) {
    active = "Discover";
  } else if (cleanPath.startsWith("/customers")) {
    active = "Customers";
  }

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "#", isDropdown: true, dropdownType: "solutions" },
    { name: "Features", href: "#", isDropdown: true, dropdownType: "features" },
    { name: "Discover", href: "#", isDropdown: true, dropdownType: "discover" },
    { name: "Customers", href: "/customers/" },
    { name: "Pricing", href: "/pricing/" },
  ];

  const solutionsMegaMenu = {
    "Core Operations": [
      { name: "Appointments & Pickup-Drop", href: "/solutions/garage-appointment-software/" },
      { name: "Job Cards", href: "/solutions/garage-job-card-software/" },
      { name: "Bay Management", href: "/solutions/garage-bay-management-software/" },
      { name: "Digital Gate Pass", href: "/solutions/garage-gate-pass-software/" },
      { name: "Test Drive", href: "/solutions/garage-test-drive-software/" },
      { name: "Insurance Claims", href: "/solutions/garage-insurance-claim-software/" },
      { name: "Inventory", href: "/solutions/garage-inventory-software/" },
      { name: "ERP", href: "/solutions/garage-erp-software/" },
      { name: "Automation", href: "/solutions/garage-automation-software/" },
      { name: "AI Garage Copilot", href: "/features/ai/" },
    ],
    "Billing, CRM & Staff": [
      { name: "GST Billing", href: "/solutions/garage-billing-software/" },
      { name: "Finance", href: "/solutions/garage-finance-management-software/" },
      { name: "Accounting", href: "/solutions/garage-accounting-software/" },
      { name: "CRM", href: "/solutions/garage-crm-software/" },
      { name: "Service Reminders", href: "/solutions/service-reminder-software/" },
      { name: "Customer Engagement", href: "/solutions/garage-customer-engagement-software/" },
      { name: "WhatsApp Automation", href: "/solutions/garage-whatsapp-notification-software/" },
      { name: "Payroll", href: "/solutions/garage-payroll-software/" },
      { name: "Attendance", href: "/solutions/garage-attendance-software/" },
    ],
    "Workshop Solutions": [
      { name: "Workshop Management", href: "/solutions/workshop-management-software/" },
      { name: "Automobile Workshop", href: "/solutions/automobile-workshop-software/" },
      { name: "Auto Repair Shop", href: "/solutions/auto-repair-shop-software/" },
      { name: "Car Garage", href: "/solutions/car-garage-software/" },
      { name: "Car Workshop", href: "/solutions/car-workshop-software/" },
      { name: "Bike Workshop", href: "/solutions/bike-workshop-software/" },
      { name: "Truck Workshop", href: "/solutions/truck-workshop-software/" },
      { name: "EV Garage", href: "/solutions/ev-garage-management-software/" },
      { name: "Car Detailing", href: "/solutions/car-detailing-software/" },
      { name: "Fleet Workshop", href: "/solutions/fleet-workshop-software/" },
    ],
    "Business & Apps": [
      { name: "Best Garage Software", href: "/solutions/best-garage-management-software/" },
      { name: "Best Workshop Software", href: "/solutions/best-workshop-management-software/" },
      { name: "Software India (Garage)", href: "/solutions/garage-management-software-india/" },
      { name: "Software India (Workshop)", href: "/solutions/workshop-software-india/" },
      { name: "Marketing", href: "/solutions/garage-marketing-software/" },
      { name: "Multi-Branch", href: "/solutions/multi-branch-garage-software/" },
      { name: "Service History", href: "/solutions/vehicle-service-history-software/" },
      { name: "Reports & Analytics", href: "/solutions/garage-reports-analytics-software/" },
      { name: "Garage App", href: "/solutions/garage-management-app/" },
      { name: "Workshop App", href: "/solutions/workshop-management-app/" },
    ]
  };

  const featuresMegaMenu = {
    "Workshop Operations": [
      { name: "Workshop Management Dashboard", href: "/features/workshop-management-dashboard/" },
      { name: "Job Card Management", href: "/features/job-card-management/" },
      { name: "Bay Management", href: "/features/bay-management/" },
      { name: "Test Drive Management", href: "/features/test-drive/" },
      { name: "Insurance Management", href: "/features/insurance-management/" },
      { name: "Counter Sales", href: "/features/counter-sales/" },
      { name: "Billing & Invoicing", href: "/features/billing/" },
      { name: "Digital Gate Pass", href: "/features/gate-pass/" },
      { name: "Inventory Management", href: "/features/inventory/" },
      { name: "Vendor Management", href: "/features/vendor-management/" },
      { name: "Vehicle Inspection", href: "/features/vehicle-inspection/" },
    ],
    "Customer & Vehicle": [
      { name: "Appointments & Pickup-Drop", href: "/features/appointments/" },
      { name: "Customer Portal (OTP)", href: "/features/customer-portal/" },
      { name: "CRM & Lead Management", href: "/features/crm/" },
      { name: "Customer Management", href: "/features/customers/" },
      { name: "Vehicle Management", href: "/features/vehicles/" },
      { name: "Vehicle Service History", href: "/features/service-history/" },
      { name: "Service Reminders", href: "/features/service-reminders/" },
      { name: "WhatsApp Automation", href: "/features/automation/" },
      { name: "Customer Review Collection", href: "/features/customer-reviews/" },
    ],
    "Business & Finance": [
      { name: "Finance Management", href: "/features/finance/" },
      { name: "Loan Management", href: "/features/loans/" },
      { name: "Reports & Analytics", href: "/features/reports/" },
      { name: "CA Access", href: "/features/ca-access/" },
      { name: "Audit Logs", href: "/features/audit-logs/" },
      { name: "AI Garage Copilot", href: "/features/ai/" },
    ],
    "Team Management": [
      { name: "Mechanic Clocking", href: "/features/mechanic-clocking/" },
      { name: "Attendance Management", href: "/features/attendance/" },
      { name: "Payroll Management", href: "/features/payroll/" },
      { name: "Leave Management", href: "/features/leave-management/" },
      { name: "User Management", href: "/features/user-management/" },
      { name: "Role-Based Access", href: "/features/role-based-access/" },
      { name: "Multi-Branch Management", href: "/features/branches/" }, 
    ],
    "Marketing & Media": [
      { name: "Offers & Promotions", href: "/features/offers-promotions/" },
      { name: "Media Gallery (Before & After Photos)", href: "/features/media-gallery/" },
    ],
  };

  const locationsList = [
    { name: "United Arab Emirates", href: "/uae/", code: "ae", currency: "AED", tax: "AED Pricing" },
    { name: "Saudi Arabia", href: "/locations/saudi-arabia/", code: "sa", currency: "SAR", tax: "15% ZATCA" },
    { name: "India", href: "/locations/india/", code: "in", currency: "INR", tax: "18% GST" },
    { name: "United States", href: "/locations/united-states/", code: "us", currency: "USD", tax: "Sales Tax" },
    { name: "United Kingdom", href: "/locations/united-kingdom/", code: "gb", currency: "GBP", tax: "20% VAT" },
    { name: "Australia", href: "/locations/australia/", code: "au", currency: "AUD", tax: "10% GST" },
    { name: "Canada", href: "/locations/canada/", code: "ca", currency: "CAD", tax: "GST / HST" },
    { name: "New Zealand", href: "/locations/new-zealand/", code: "nz", currency: "NZD", tax: "15% GST" },
    { name: "Japan", href: "/locations/japan/", code: "jp", currency: "JPY", tax: "10% JCT" },
  ];

  const resourcesMenu = [
    { name: "Resources Hub", href: "/resources/" },
    { name: "Blogs & Articles", href: "/resources/blogs/" },
    { name: "Free Calculators", href: "/resources/tools/" },
    { name: "Templates & Downloads", href: "/resources/templates/" },
    { name: "Help & Documentation", href: "https://help.garagesaarthi.com/", external: true },
    { name: "Product Updates", href: "https://help.garagesaarthi.com/updates", external: true },
    { name: "About Us", href: "https://help.garagesaarthi.com/about", external: true },
  ];

  const industriesMenu = [
    { name: "Car Workshops", href: "/solutions/car-workshop-software/" },
    { name: "Car Garages", href: "/solutions/car-garage-software/" },
    { name: "Bike Workshops", href: "/solutions/bike-workshop-software/" },
    { name: "Truck Workshops", href: "/solutions/truck-workshop-software/" },
    { name: "EV Garages", href: "/solutions/ev-garage-management-software/" },
    { name: "Fleet Workshops", href: "/solutions/fleet-workshop-software/" },
    { name: "Car Detailing", href: "/solutions/car-detailing-software/" },
    { name: "Auto Repair Shops", href: "/solutions/auto-repair-shop-software/" },
    { name: "Automobile Workshops", href: "/solutions/automobile-workshop-software/" },
  ];

  const handleNavClick = (e, link) => {
    if (link.isDropdown) {
      e.preventDefault();
      return;
    }
    const shouldScroll =
      link.href === "/pricing/" ||
      link.href === "/features/" ||
      link.href === "/industries/" ||
      link.href === "/contact/";
    router.push(link.href, { scroll: shouldScroll });
    setIsMenuOpen(false);
  };

  const [isSolutionsOpenDesktop, setIsSolutionsOpenDesktop] = useState(false);
  const [isFeaturesOpenDesktop, setIsFeaturesOpenDesktop] = useState(false);
  const [isDiscoverOpenDesktop, setIsDiscoverOpenDesktop] = useState(false);

  const solutionsRef = useRef(null);
  const featuresRef = useRef(null);
  const discoverRef = useRef(null);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (solutionsRef.current && !solutionsRef.current.contains(e.target)) {
        setIsSolutionsOpenDesktop(false);
      }
      if (featuresRef.current && !featuresRef.current.contains(e.target)) {
        setIsFeaturesOpenDesktop(false);
      }
      if (discoverRef.current && !discoverRef.current.contains(e.target)) {
        setIsDiscoverOpenDesktop(false);
      }
    };
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleDropdownItemClick = (href) => {
    router.push(href);
    setIsMenuOpen(false);
    setIsSolutionsOpenMobile(false);
    setIsFeaturesOpenMobile(false);
    setIsDiscoverOpenMobile(false);
    setIsSolutionsOpenDesktop(false);
    setIsFeaturesOpenDesktop(false);
    setIsDiscoverOpenDesktop(false);
  };

  const scrollToHome = () => {
    router.push("/", { scroll: false });
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 2xl:px-50">
      <div className="relative mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full">
        <nav className="bg-white/95 rounded-full border border-slate-200/70 px-6 lg:px-8 py-3 flex items-center justify-between shadow-lg transition-all duration-300 relative z-10">
          {/*MOBILE / TABLET */}
          <div className="flex items-center justify-between w-full lg:hidden">
            {/* Hamburger / Close Icon */}
            <button
              className="p-2 w-10 flex items-center justify-center cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <div className="space-y-1.5">
                  <span className="block w-[21px] h-[2px] bg-black rounded"></span>
                  <span className="block w-[21px] h-[2px] bg-black rounded"></span>
                  <span className="block w-[21px] h-[2px] bg-black rounded"></span>
                </div>
              )}
            </button>

            {/* Logo Center */}
            <div
              className="flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
              onClick={scrollToHome}
            >
              <img src={GLogo} alt="GarageSaarthi" className="h-10 w-auto" width={138} height={40} />
            </div>

            {/* Login Button */}
            <div className="w-20 flex justify-end">
              <button
                onClick={() => {
                  trackEvent("InitiateCheckout");
                  window.open(
                    `${FRONTEND_URL}/login`,
                    "_blank",
                  );
                }}
                className="border border-black rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-black hover:text-white transition-colors"
              >
                Login
              </button>
            </div>
          </div>

          {/* DESKTOP  */}
          <div className="hidden lg:flex items-center justify-between w-full px-4">
            {/* Logo */}
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={scrollToHome}
            >
              <img src={GLogo} alt="GarageSaarthi" className="h-10 2xl:h-15 w-auto" width={138} height={40} />
            </div>

            {/* Nav Links */}
            <ul className="flex items-center gap-5 xl:gap-7 2xl:gap-9">
              {navLinks.map((link) => {
                const isActive = active === link.name;
                if (link.isDropdown) {
                  const isSolutions = link.dropdownType === "solutions";
                  const isDiscover = link.dropdownType === "discover";
                  const isOpenDesktop = isDiscover
                    ? isDiscoverOpenDesktop
                    : isSolutions
                    ? isSolutionsOpenDesktop
                    : isFeaturesOpenDesktop;
                  const menuData = isSolutions ? solutionsMegaMenu : featuresMegaMenu;
                  const targetRef = isDiscover
                    ? discoverRef
                    : isSolutions
                    ? solutionsRef
                    : featuresRef;
                  const toggleDesktop = () => {
                    if (isDiscover) {
                      setIsDiscoverOpenDesktop((prev) => !prev);
                      setIsSolutionsOpenDesktop(false);
                      setIsFeaturesOpenDesktop(false);
                    } else if (isSolutions) {
                      setIsSolutionsOpenDesktop((prev) => !prev);
                      setIsDiscoverOpenDesktop(false);
                      setIsFeaturesOpenDesktop(false);
                    } else {
                      setIsFeaturesOpenDesktop((prev) => !prev);
                      setIsDiscoverOpenDesktop(false);
                      setIsSolutionsOpenDesktop(false);
                    }
                  };
                  const colCount = isSolutions ? 4 : 5;
                  const menuWidth = isSolutions ? "980px" : "1100px";

                  return (
                    <li key={link.name} ref={targetRef} className="group">
                      <div className="relative inline-block">
                        <Link
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleDesktop();
                          }}
                          className={`text-xs xl:text-sm 2xl:text-base font-semibold pb-2 transition-colors cursor-pointer animate-none whitespace-nowrap ${isActive ? "text-[#B02E0C]" : "hover:text-[#B02E0C]"
                            }`}
                        >
                          {link.name}
                          <FaChevronDown className={`w-2.5 h-2.5 ml-1 xl:ml-2 inline-block align-middle transition-transform duration-200 ${isOpenDesktop ? "rotate-180" : "group-hover:rotate-180"}`} />
                        </Link>

                        {isActive && (
                          <span
                            className="absolute left-0 -bottom-1 h-[5px] w-7 rounded-full"
                            style={{
                              background:
                                "linear-gradient(90deg, #B02E0C 0%, #FF643C 100%)",
                            }}
                          />
                        )}
                      </div>

                      {/* Dropdown Menu */}
                      {isDiscover ? (
                        <div
                          className={`absolute top-full left-1/2 -translate-x-1/2 transition-all duration-200 z-50 ${isOpenDesktop ? "opacity-100 visible" : "opacity-0 invisible group-hover:opacity-100 group-hover:visible"}`}
                          style={{ width: "1040px", maxWidth: "calc(100vw - 32px)" }}
                        >
                          <div className="bg-white border border-gray-100 rounded-xl shadow-2xl p-5">
                            <div className="grid grid-cols-[180px_1fr_1.35fr] gap-5 items-start">
                              {/* 1. Workshop Resources Column */}
                              <div className="space-y-2.5">
                                <span className="text-[11.5px] font-bold text-primary bg-[#EFE9E7] px-3 py-1 rounded-full tracking-wider inline-block">
                                  Workshop Resources
                                </span>
                                <div className="flex flex-col gap-1 border-t border-slate-100 pt-2.5">
                                  {resourcesMenu.map((res) => {
                                    const isCurrent = pathname.replace(/\/$/, '') === res.href.replace(/\/$/, '');
                                    return (
                                      <Link
                                        key={res.name}
                                        href={res.href}
                                        prefetch={false}
                                        target={res.external ? "_blank" : undefined}
                                        rel={res.external ? "noopener noreferrer" : undefined}
                                        onClick={() => !res.external && handleDropdownItemClick(res.href)}
                                        className={`w-full text-left px-2.5 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-start gap-2 ${
                                          isCurrent
                                            ? "bg-slate-50 text-primary"
                                            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                                        }`}
                                      >
                                        <span
                                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${
                                            isCurrent ? "bg-primary" : "bg-primary/45"
                                          }`}
                                        />
                                        <span className="whitespace-nowrap leading-snug">{res.name}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* 2. Industries Column (All Industries in 2-column grid) */}
                              <div className="space-y-2.5">
                                <span className="text-[11.5px] font-bold text-primary bg-[#EFE9E7] px-3 py-1 rounded-full tracking-wider inline-block">
                                  Industries
                                </span>
                                <div className="grid grid-cols-2 gap-x-2 gap-y-1 border-t border-slate-100 pt-2.5">
                                  {industriesMenu.map((ind) => {
                                    const isCurrent = pathname.replace(/\/$/, '') === ind.href.replace(/\/$/, '');
                                    return (
                                      <Link
                                        key={ind.name}
                                        href={ind.href}
                                        prefetch={false}
                                        onClick={() => handleDropdownItemClick(ind.href)}
                                        className={`w-full text-left px-2 py-1.5 h-8 text-[11.5px] font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 ${
                                          isCurrent
                                            ? "bg-slate-50 text-primary"
                                            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                                        }`}
                                      >
                                        <span
                                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                            isCurrent ? "bg-primary" : "bg-primary/45"
                                          }`}
                                        />
                                        <span className="whitespace-nowrap">{ind.name}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* 3. Global Regions / Locations Column (same top row with ample width & aligned height) */}
                              <div className="space-y-2.5">
                                <span className="text-[11.5px] font-bold text-primary bg-[#EFE9E7] px-3 py-1 rounded-full tracking-wider inline-block">
                                  Global Regions
                                </span>
                                <div className="grid grid-cols-2 gap-x-3 gap-y-1 border-t border-slate-100 pt-2.5">
                                  {locationsList.map((loc) => {
                                    const isCurrent = pathname.replace(/\/$/, '') === loc.href.replace(/\/$/, '');
                                    return (
                                      <Link
                                        key={loc.name}
                                        href={loc.href}
                                        prefetch={false}
                                        onClick={() => handleDropdownItemClick(loc.href)}
                                        className={`w-full text-left px-2.5 py-1.5 h-8 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-1.5 ${
                                          isCurrent
                                            ? "bg-slate-50 text-primary"
                                            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                                        }`}
                                      >
                                        <div className="flex items-center gap-2 min-w-0 flex-1">
                                          <CountryFlag code={loc.code} name={loc.name} className="w-4 h-2.5 rounded-[2px] shrink-0" />
                                          <span className="truncate text-[11.5px]">{loc.name}</span>
                                        </div>
                                        <span className={`text-[10px] font-mono shrink-0 pl-1 ${isCurrent ? "text-primary/70 font-bold" : "text-slate-400"}`}>
                                          {loc.currency}
                                        </span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`absolute top-full left-1/2 -translate-x-1/2 transition-all duration-200 z-50 ${isOpenDesktop ? "opacity-100 visible" : "opacity-0 invisible group-hover:opacity-100 group-hover:visible"}`}
                          style={{ width: menuWidth, maxWidth: "calc(100vw - 32px)" }}
                        >
                          <div
                            className="bg-white border border-gray-100 rounded-xl shadow-2xl p-5 max-h-[calc(100vh-110px)] overflow-y-auto"
                            style={{
                              display: "grid",
                              gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
                              gap: isSolutions ? "18px" : "14px"
                            }}
                          >
                            {Object.entries(menuData).map(([category, items]) => (
                              <div key={category} className="space-y-2.5">
                                <span className="text-[11.5px] font-bold text-primary bg-[#EFE9E7] px-3 py-1 rounded-full tracking-wider inline-block">
                                  {category}
                                </span>
                                <div className="flex flex-col gap-1 border-t border-slate-100 pt-2.5">
                                  {items.map((item) => {
                                    const isCurrent = pathname.replace(/\/$/, '') === item.href.replace(/\/$/, '');
                                    return (
                                      <Link
                                        key={item.name}
                                        href={item.href}
                                        prefetch={false}
                                        onClick={() => handleDropdownItemClick(item.href)}
                                        className={`w-full text-left px-2.5 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-start gap-2 ${isCurrent
                                          ? "bg-slate-50 text-primary"
                                          : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                                          }`}
                                      >
                                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${isCurrent ? "bg-primary" : "bg-primary/45"
                                          }`} />
                                        <span className="whitespace-normal break-words leading-snug">{item.name}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.name} className="relative">
                    <Link
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`text-xs xl:text-sm 2xl:text-base font-semibold pb-2 transition-colors whitespace-nowrap ${isActive ? "text-[#B02E0C]" : "hover:text-[#B02E0C]"
                        }`}
                    >
                      {link.name}
                    </Link>

                    {isActive && (
                      <span
                        className="absolute left-0 -bottom-1 h-[5px] w-7 rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #B02E0C 0%, #FF643C 100%)",
                        }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Buttons */}
            <div className="flex items-center gap-2 xl:gap-3">
              <button
                onClick={() => {
                  trackEvent("InitiateCheckout");
                  window.open(
                    `${FRONTEND_URL}/login`,
                    "_blank",
                  );
                }}
                className="text-xs xl:text-sm font-semibold border border-[#1e1e1e] rounded-full px-3 xl:px-4 py-1.5 xl:py-2 cursor-pointer whitespace-nowrap transition-colors hover:bg-black hover:text-white"
              >
                Login
              </button>
              <Button
                variant="hero"
                className="!px-3 xl:!px-4 !py-1.5 xl:!py-2 text-xs xl:text-sm whitespace-nowrap"
                onClick={() => {
                  trackEvent("Lead");
                  window.open(
                    `${FRONTEND_URL}/signup`,
                    "_blank",
                  );
                }}
              >
                Get Started
                <FaArrowRight className="w-3 h-3 xl:w-4 xl:h-4 ml-1 xl:ml-2" />
              </Button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay - Positioned Below */}
        <div
          className={`absolute left-0 right-0 mt-3 lg:hidden transition-all duration-300 ease-in-out ${isMenuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-4 invisible"
            }`}
        >
          <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-3 flex flex-col gap-1 max-h-[calc(100vh-120px)] overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = active === link.name;
              if (link.isDropdown) {
                const isSolutions = link.dropdownType === "solutions";
                const isDiscover = link.dropdownType === "discover";
                const isOpenMobile = isDiscover
                  ? isDiscoverOpenMobile
                  : isSolutions
                  ? isSolutionsOpenMobile
                  : isFeaturesOpenMobile;
                const toggleMobile = () => {
                  if (isDiscover) {
                    setIsDiscoverOpenMobile(!isDiscoverOpenMobile);
                    setIsSolutionsOpenMobile(false);
                    setIsFeaturesOpenMobile(false);
                  } else if (isSolutions) {
                    setIsSolutionsOpenMobile(!isSolutionsOpenMobile);
                    setIsDiscoverOpenMobile(false);
                    setIsFeaturesOpenMobile(false);
                  } else {
                    setIsFeaturesOpenMobile(!isFeaturesOpenMobile);
                    setIsDiscoverOpenMobile(false);
                    setIsSolutionsOpenMobile(false);
                  }
                };
                const menuData = isSolutions ? solutionsMegaMenu : featuresMegaMenu;

                return (
                  <div key={link.name} className="flex flex-col">
                    <button
                      onClick={toggleMobile}
                      className={`px-6 py-3 rounded-2xl text-base font-semibold text-left transition-all duration-200 flex items-center justify-between ${isActive ? "bg-[#F5EAE7] text-[#B02E0C]" : "text-gray-700"
                        }`}
                    >
                      <span>{link.name}</span>
                      <FaChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpenMobile ? "rotate-180" : ""}`} />
                    </button>
                    {isOpenMobile && (
                      <div className="pl-4 flex flex-col gap-2 mt-2 mb-2">
                        {isDiscover ? (
                          <div className="flex flex-col gap-3 pl-2 border-l border-slate-100">
                            {/* Workshop Resources */}
                            <div className="space-y-1">
                              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider pl-2 block">
                                Workshop Resources
                              </span>
                              <div className="flex flex-col gap-0.5">
                                {resourcesMenu.map((res) => {
                                  const isCurrent = pathname.replace(/\/$/, '') === res.href.replace(/\/$/, '');
                                  return (
                                    <Link
                                      key={res.name}
                                      href={res.href}
                                      prefetch={false}
                                      onClick={() => handleDropdownItemClick(res.href)}
                                      className={`text-left px-3 py-1.5 rounded-xl text-xs font-semibold active:scale-[0.98] ${
                                        isCurrent ? "bg-slate-50 text-primary" : "text-gray-600 hover:bg-gray-50"
                                      }`}
                                    >
                                      {res.name}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Industries */}
                            <div className="space-y-1 pt-1 border-t border-slate-100">
                              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider pl-2 block">
                                Industries
                              </span>
                              <div className="flex flex-col gap-1">
                                {industriesMenu.map((ind) => {
                                  const isCurrent = pathname.replace(/\/$/, '') === ind.href.replace(/\/$/, '');
                                  return (
                                    <Link
                                      key={ind.name}
                                      href={ind.href}
                                      prefetch={false}
                                      onClick={() => handleDropdownItemClick(ind.href)}
                                      className={`text-left px-3 py-1.5 rounded-xl text-xs font-semibold active:scale-[0.98] ${
                                        isCurrent ? "bg-slate-50 text-primary" : "text-gray-600 hover:bg-gray-50"
                                      }`}
                                    >
                                      {ind.name}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Global Regions */}
                            <div className="space-y-1 pt-1 border-t border-slate-100">
                              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider pl-2 block">
                                Global Regions
                              </span>
                              <div className="flex flex-col gap-1">
                                {locationsList.map((loc) => {
                                  const isCurrent = pathname.replace(/\/$/, '') === loc.href.replace(/\/$/, '');
                                  return (
                                    <Link
                                      key={loc.name}
                                      href={loc.href}
                                      prefetch={false}
                                      onClick={() => handleDropdownItemClick(loc.href)}
                                      className={`text-left px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-between active:scale-[0.98] ${
                                        isCurrent ? "bg-slate-50 text-primary" : "text-gray-600 hover:bg-gray-50"
                                      }`}
                                    >
                                      <span className="flex items-center gap-2">
                                        <CountryFlag code={loc.code} name={loc.name} className="w-4.5 h-3 rounded-[2px]" />
                                        <span>{loc.name}</span>
                                      </span>
                                      <span className="text-[10px] font-bold text-primary bg-[#EFE9E7] px-2 py-0.5 rounded-full">
                                        {loc.currency}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        ) : (
                          Object.entries(menuData).map(([category, items]) => (
                            <div key={category} className="space-y-1">
                              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider pl-4 block mb-1">
                                {category}
                              </span>
                              <div className="flex flex-col gap-0.5 pl-2 border-l border-slate-100">
                                {items.map((item) => {
                                  const isCurrent = pathname.replace(/\/$/, '') === item.href.replace(/\/$/, '');
                                  return (
                                    <Link
                                      key={item.name}
                                      href={item.href}
                                      prefetch={false}
                                      onClick={() => handleDropdownItemClick(item.href)}
                                      className={`text-left px-4 py-2 rounded-xl text-xs font-semibold active:scale-[0.98] ${isCurrent
                                        ? "bg-slate-50 text-primary"
                                        : "text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                      {item.name}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all duration-200 ${isActive
                    ? "bg-[#F5EAE7] text-[#B02E0C]"
                    : "text-gray-700 hover:bg-gray-50 active:scale-[0.98]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="mt-2 pt-2 border-t border-gray-50">
              <Button
                variant="hero"
                className="w-fit !justify-center !rounded-2xl py-2 shadow-lg"
                onClick={() => {
                  trackEvent("Lead");
                  window.open(
                    `${FRONTEND_URL}/signup`,
                    "_blank",
                  );
                }}
              >
                Get Started
                <FaArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

