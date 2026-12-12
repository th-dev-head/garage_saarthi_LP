import React from "react";
import { FaComments } from "react-icons/fa";
import GradientUnderline from "../../common/GradientUnderline";

const questionGroups = [
  {
    category: "Operations & Job Cards",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    questions: [
      "How many job cards are currently open or in progress?",
      "Show job card summary for today vs. this week.",
      "Which job cards were completed yesterday or this month?",
      "How many active jobs are pending delivery?",
    ],
  },
  {
    category: "Finance & Pending Dues",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    questions: [
      "How much payment is outstanding right now?",
      "What is total revenue and collection for this month?",
      "Compare this month's revenue with last month.",
      "Show counter sales, extra income, and expenses for this week.",
    ],
  },
  {
    category: "Inventory & Spare Parts",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    questions: [
      "Which spare parts are below their reorder level?",
      "Show parts that are currently out of stock.",
      "How many low-stock items need urgent restocking?",
    ],
  },
  {
    category: "Customers, Vehicles & Staff",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    questions: [
      "Look up customer details by name or phone number.",
      "How many vehicles and customers are registered in my garage?",
      "Which appointments or service alerts are due soon?",
      "Show today's staff count and attendance summary.",
    ],
  },
];

export default function AiQuestionsShowcase() {
  return (
    <section className="py-16 md:py-24 px-4 lg:px-15 2xl:px-50 bg-slate-50 flex justify-center">
      <div className="mx-auto max-w-full lg:max-w-6xl 2xl:max-w-full w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-[#EFE9E7] px-3 py-1 rounded-full inline-block">
            Illustrative Workshop Prompts
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Real Questions You Can Ask{" "}
            <GradientUnderline>Across Your Workshop</GradientUnderline>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Skip clicking through multiple filters and spreadsheets. Ask everyday operational questions in plain language and get answers calculated directly from your garage&apos;s live records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questionGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white rounded-2xl p-6 md:p-7 border border-slate-200/90 shadow-sm space-y-4"
            >
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${group.badgeClass}`}
              >
                <FaComments className="w-3 h-3" />
                {group.category}
              </span>
              <ul className="space-y-3 pt-1">
                {group.questions.map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50/80 px-3.5 py-2.5 rounded-xl border border-slate-100"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="font-medium">&ldquo;{q}&rdquo;</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
