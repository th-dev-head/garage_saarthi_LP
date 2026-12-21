// Central UAE (AED) pricing configuration shared across /uae/ and /uae/pricing/
// Tax treatment (VAT inclusive/exclusive) is intentionally neutral until confirmed by Finance.

export const UAE_MARKET_CONFIG = {
  market: "AE",
  currency: "AED",
  trialDays: 7,
  annualOfferLabel: "Pay for 10 months, get 12 months",
  priceNote: "Prices in AED",
  onboardingNote:
    "Remote onboarding and customer support provided by our team from India via live video walkthroughs and online support.",
};

export const UAE_PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For single-bay and independent mechanical garages",
    monthlyPrice: 199,
    annualPrice: 1990,
    staffLimit: "Up to 3 internal staff users",
    branchLimit: "1 branch",
    popular: false,
    highlights: [
      "Unlimited job cards, customers & vehicles",
      "Digital vehicle inspections & media logs",
      "Itemized estimates & AED invoicing",
      "Parts & inventory stock tracking",
      "7-day free trial included",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For growing multi-service & specialist workshops",
    monthlyPrice: 399,
    annualPrice: 3990,
    staffLimit: "Up to 15 internal staff users",
    branchLimit: "1 branch",
    popular: true,
    highlights: [
      "Everything in Starter, plus:",
      "Up to 15 internal staff users with role permissions",
      "Appointments & workshop calendar scheduling",
      "Technician time tracking & workload visibility",
      "Workshop finance, expense & operational reports",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For multi-branch garage groups & high-volume centres",
    monthlyPrice: 999,
    annualPrice: 9990,
    staffLimit: "Unlimited internal staff users",
    branchLimit: "Up to 5 branches",
    popular: false,
    highlights: [
      "Everything in Professional, plus:",
      "Unlimited internal staff users",
      "Centralized control across up to 5 branches",
      "Inter-branch inventory & consolidated reporting",
      "Priority remote onboarding from India",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large automotive service networks (5+ branches)",
    monthlyPrice: null,
    annualPrice: null,
    customPriceLabel: "Custom",
    staffLimit: "Unlimited internal staff users",
    branchLimit: "Custom branch count",
    popular: false,
    highlights: [
      "Custom multi-branch structure",
      "Dedicated remote onboarding & data migration support",
      "Custom role & operational workflows",
      "Tailored commercial agreement",
    ],
  },
];

export const UAE_LANDING_FAQS = [
  {
    question: "What is garage management software?",
    answer:
      "Garage management software connects customer records, vehicle histories, digital job cards, inspections, itemized estimates, spare parts inventory, invoicing, and staff workflows in one system instead of scattered paper registers and spreadsheets.",
  },
  {
    question: "Is GarageSaarthi suitable for small garages in the UAE?",
    answer:
      "Yes. Our Starter plan (AED 199/month) supports single-branch independent garages with up to 3 internal staff users and unlimited job cards, customers, and vehicles.",
  },
  {
    question: "What is included in the 7-day free trial?",
    answer:
      "You get 7 days to set up your workshop profile, add customers and vehicles, create digital job cards, manage parts inventory, and prepare AED estimates and invoices before choosing a paid plan.",
  },
  {
    question: "What are GarageSaarthi's UAE plans and prices?",
    answer:
      "Starter is AED 199/month (AED 1,990/year), Professional is AED 399/month (AED 3,990/year), Business is AED 999/month (AED 9,990/year for up to 5 branches), and Enterprise is custom priced. Annual billing gives 12 months for the price of 10.",
  },
  {
    question: "Is onboarding and support available remotely for UAE workshops?",
    answer:
      "Yes. Our team supports UAE workshops remotely from India with live video demos, guided onboarding, and online support.",
  },
  {
    question: "Does GarageSaarthi currently support an Arabic interface or UAE e-invoicing?",
    answer:
      "The current GarageSaarthi UAE experience is English-first. We do not claim an Arabic UI, UAE-hosted data residency, or automated UAE e-invoicing compliance on this page—please confirm specific tax or localization needs during your demo.",
  },
  {
    question: "Can I import existing customer and vehicle records?",
    answer:
      "Yes. During onboarding, our team helps you organize and import your existing customer and vehicle records so you can start creating job cards quickly.",
  },
];

export const UAE_PRICING_FAQS = [
  {
    question: "How does the 7-day free trial work in the UAE?",
    answer:
      "You can register and test GarageSaarthi for 7 days with your workshop profile, job cards, customer/vehicle records, inventory, and AED invoicing before choosing a paid plan.",
  },
  {
    question: "How much do I save on annual billing?",
    answer:
      "With annual billing you pay for 10 months and get 12 months—Starter is AED 1,990/year, Professional is AED 3,990/year, and Business is AED 9,990/year.",
  },
  {
    question: "Are job cards, customers, and vehicles limited on Starter?",
    answer:
      "No. Starter, Professional, and Business plans all include unlimited job cards, customers, and vehicles. Plans differ by internal staff user limits and branch count.",
  },
  {
    question: "Can I upgrade from Starter to Professional or Business later?",
    answer:
      "Yes. As your workshop adds more staff or opens additional branches, you can upgrade your plan without losing any customer or vehicle history.",
  },
];
