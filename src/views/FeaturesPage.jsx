'use client';

import PageLayout from "@/src/components/common/PageLayout";
import WorkshopTimeline from "@/src/components/WorkshopTimeline";
import EcosystemMarquee from "@/src/components/common/EcosystemMarquee";
import React, { useEffect } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

import JobIcon from "../assets/icons/Job.svg";
import DashboardIcon from "../assets/icons/Gdashboard.svg";
import FinanceIcon from "../assets/icons/Gfinance.svg";
import PortalIcon from "../assets/icons/Portal.svg";
import AnalyticsIcon from "../assets/icons/Analytics.svg";
import GarageIcon from "../assets/icons/Garage.svg";
import PaymentsIcon from "../assets/icons/Payments.svg";
import InventoryIcon from "../assets/icons/Inventory.svg";
import WhatsAppIcon from "../assets/icons/WhatsApp.svg";
import CartIcon from "../assets/icons/Cart.svg";
import RupeeIcon from "../assets/icons/Rupee.svg";
import MoneyBagIcon from "../assets/icons/MoneyBag.svg";
import ExpenseIcon from "../assets/icons/Expense.svg";
import ReportIcon from "../assets/icons/Report.svg";
import PayrollIcon from "../assets/icons/Payroll.svg";
import ClockIcon from "../assets/icons/Clock.svg";
import GreetingIcon from "../assets/icons/Greeting.svg";
import AiCopilotIcon from "../assets/icons/AiCopilot.svg";
import AuditLogIcon from "../assets/icons/AuditLog.svg";
import BayManagerIcon from "../assets/icons/BayManager.svg";

const allFeaturesList = [
  {
    category: "Repairs & Operations",
    items: [
      { title: "Job Management", description: "Track repairs from start to finish with digital job cards.", icon: JobIcon, href: "/features/job-card-management/" },
      { title: "Advance Job Card & QC", description: "7-stage workshop lifecycle with vehicle diagram check-in, public estimate approval links, work orders, and QC delivery.", icon: JobIcon, href: "/features/job-card-management/" },
      { title: "Bay Manager", description: "Track live service bay occupancy, assign job cards and mechanics, and eliminate floor bottlenecks.", icon: BayManagerIcon, href: "/features/bay-management/" },
      { title: "Inward Acknowledgement", description: "Instant vehicle check-in vouchers with 1-click WhatsApp sending & printable PDF.", icon: ReportIcon, href: "/features/job-card-management/" },
      { title: "Team Chat & @Mentions", description: "Internal job card discussion thread with staff @mentions and live activity logs.", icon: WhatsAppIcon, href: "/features/job-card-management/" },
      { title: "Job Card Audit & History", description: "Track every staff edit, timestamp, and map customer complaints to mechanical solutions.", icon: JobIcon, href: "/features/job-card-management/" },
      { title: "Estimates & Quotations", description: "Create Regular & Insurance quotations, download PDFs, and convert approved quotes to GST invoices in 1 click.", icon: FinanceIcon, href: "/features/billing/" },
      { title: "Vehicle Management", description: "Track every vehicle and maintain detailed customer records.", icon: GarageIcon, href: "/features/vehicles/" },
      { title: "Service Reminders", description: "Diagnose multiple systems with a single tool.", icon: DashboardIcon, href: "/features/service-reminders/" },
      { title: "Parts Requisition", description: "Reduce downtime with timely parts and accurate requisitions.", icon: InventoryIcon, href: "/features/inventory/" },
      { title: "Counter Sales", description: "Quick parts checkout, walk-in customer billing, and instant counter sales.", icon: CartIcon, href: "/features/counter-sales/" }
    ]
  },
  {
    category: "Billing & Finance",
    items: [
      { title: "Billing & Invoicing", description: "Generation and sending of bills for products or services rendered.", icon: PaymentsIcon, href: "/features/billing/" },
      { title: "8+ Invoice Themes", description: "Customize invoice layouts with 8 modern, luxury, GST, and A5 templates with live UPI QR.", icon: PaymentsIcon, href: "/features/billing/" },
      { title: "Finance Management", description: "Manage billing, payments, accounts ledger, and expense tracking in one place.", icon: RupeeIcon, href: "/features/finance/" },
      { title: "Expenses", description: "Simplify budgeting and forecasting with clear insights.", icon: ExpenseIcon, href: "/features/finance/" },
      { title: "Purchases", description: "Control spending and optimize parts purchases.", icon: InventoryIcon, href: "/features/inventory/" },
      { title: "Cash Management", description: "Manage petty cash and track expenses efficiently.", icon: MoneyBagIcon, href: "/features/finance/" }
    ]
  },
  {
    category: "Staff & Workforce",
    items: [
      { title: "Staff & Payroll", description: "Track staff attendance, calculate commissions, and generate wage slips.", icon: PayrollIcon, href: "/features/payroll/" },
      { title: "Staff Tracking", description: "Monitoring and recording the duration of tasks or activities.", icon: PortalIcon, href: "/features/attendance/" },
      { title: "Technician Productivity", description: "Enhance Technician Efficiency Maximize output and optimize.", icon: AnalyticsIcon, href: "/features/user-management/" },
      { title: "Employee Attendance", description: "Boost accountability to promote punctuality and productivity.", icon: ClockIcon, href: "/features/attendance/" },
      { title: "Employee Payroll", description: "Employee Self-Service Access payroll and tax details.", icon: PortalIcon, href: "/features/payroll/" }
    ]
  },
  {
    category: "CRM & Customer Experience",
    items: [
      { title: "Appointments & Pickup-Drop", description: "Online customer booking calendar, doorstep vehicle pickup & drop with Google Maps driver navigation.", icon: ClockIcon, href: "/features/appointments/" },
      { title: "Customer Portal", description: "Passwordless OTP login, multi-vehicle Document Vault, nearby garage booking, pickup tracking, and PDF invoices.", icon: PortalIcon, href: "/features/customer-portal/" },
      { title: "CRM & Lead Management", description: "Empower your team with effective lead management tools.", icon: PortalIcon, href: "/features/crm/" },
      { title: "WhatsApp Notifications", description: "Auto-send bookings, service alerts, and invoice links directly to customer WhatsApp.", icon: WhatsAppIcon, href: "/features/automation/" },
      { title: "Occasion Greetings", description: "Auto-send Birthday & Anniversary WhatsApp wishes with custom discount coupons.", icon: GreetingIcon, href: "/features/automation/" },
      { title: "Customer Management", description: "Central customer records with linked vehicles and service histories.", icon: PortalIcon, href: "/features/customers/" },
      { title: "Ratings & Reviews", description: "Custom rating modules (Service Quality, Staff Behavior, Turnaround Time), 5-star Google review links & private feedback shields.", icon: AnalyticsIcon, href: "/features/customer-reviews/" },
      { title: "Customer Complaints", description: "Track & analyze complaints gain insights to prevent future issues.", icon: AnalyticsIcon, href: "/features/customer-reviews/" }
    ]
  },
  {
    category: "Administration & Control",
    items: [
      { title: "AI Garage Copilot", description: "Ask natural-language questions over your live job cards, revenue, pending dues, and stock.", icon: AiCopilotIcon, href: "/features/ai/" },
      { title: "Audit Logs", description: "Track every create, update, and delete action with user, IP, and before-after field diffs.", icon: AuditLogIcon, href: "/features/audit-logs/" },
      { title: "Real-time Dashboard", description: "Monitor operations with live analytics and insights.", icon: DashboardIcon, href: "/features/workshop-management-dashboard/" },
      { title: "Reports & Performance Analytics", description: "Interactive performance charts for cash flow, net profit, staff workload, top customers, and CA-ready reports.", icon: ReportIcon, href: "/features/reports/" },
      { title: "Multi-Branch System", description: "Manage inventory, staff, and analytics across multiple branches.", icon: GarageIcon, href: "/features/branches/" },
      { title: "Vendor Management", description: "Track vendor performance and identify partners.", icon: PortalIcon, href: "/features/vendor-management/" }
    ]
  }
];

const FeaturesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout className="bg-[#FDFDFD]">
      {/* Page Header */}
      <section className="relative pt-48 pb-20 px-4 flex justify-center bg-slate-50 border-b border-[#EEE]">
        <div className="max-w-7xl w-full text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-text-dark mb-4">
            All Software{" "}
            <span className="relative inline-block">
              Features
              <span className="absolute -bottom-1 left-0 w-full h-1.5 rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]"></span>
            </span>
          </h1>
          <p className="text-[#575757] text-base md:text-lg max-w-2xl mx-auto mt-6">
            Explore the comprehensive tools built to run your modern workshop and garage efficiently.
          </p>
        </div>
      </section>
      {/* Categories & Features Grid */}
      <section className="py-16 px-4 lg:px-15 2xl:px-50 bg-white">
        <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full space-y-16">
          {allFeaturesList.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              {/* Category Title */}
              <h2 className="text-xl md:text-2xl font-bold text-text-dark border-l-4 border-[#B02E0C] pl-3">
                {cat.category}
              </h2>
              
              {/* Features Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cat.items.map((item, itemIdx) => (
                  <Link
                    key={itemIdx}
                    href={item.href || "/features/"}
                    className="group relative p-5 border border-[#EEE] bg-white transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 cursor-pointer rounded-xl flex flex-col justify-between"
                  >
                    <div>
                      {/* Icon */}
                      <div className="w-12 h-12 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                        <img
                          src={item.icon}
                          alt={item.title}
                          className="w-9 h-9"
                        />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {item.title.split(" ").slice(0, -1).join(" ")} <br />
                        {item.title.split(" ").slice(-1)}
                      </h3>

                      {/* Description */}
                      <p className="text-sm leading-relaxed text-[#575757] mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Explore Link */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary group-hover:underline mt-auto">
                      <span>Explore Feature</span>
                      <FaArrowRight className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <WorkshopTimeline bgClass="bg-slate-50" />
      <EcosystemMarquee bgClass="bg-white" />
    </PageLayout>
  );
};

export default FeaturesPage;

