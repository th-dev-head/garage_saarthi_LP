import GarageFinanceManagementSoftware from "@/src/views/solutions/GarageFinanceManagementSoftware";

export const metadata = {
  title: "Garage Finance Management Software | GarageSaarthi",
  description:
    "Track garage income, expenses, payments, loans and financial reports with GarageSaarthi garage finance management software. Start a 7-day free trial.",
  keywords:
    "garage finance management software, garage finance software, workshop finance management software, workshop finance software, automobile workshop finance software, auto repair finance software, garage expense management software, garage income and expense software, garage accounting software, workshop accounting software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-finance-management-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Finance Management Software | GarageSaarthi",
    description:
      "Organize garage income, expenses, payments, loans and financial records with GarageSaarthi's workshop finance management software.",
    url: "https://www.garagesaarthi.com/solutions/garage-finance-management-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage-finance-management-software-og.webp",
        width: 1200,
        height: 630,
        alt: "Garage Finance Management Software Dashboard",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Finance Management Software | GarageSaarthi",
    description:
      "Organize garage income, expenses, payments, loans and financial records with GarageSaarthi's workshop finance management software.",
    images: ["https://www.garagesaarthi.com/garage-finance-management-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-finance-management-software",
      name: "Garage Finance Management Software | GarageSaarthi",
      description:
        "Track garage income, expenses, payments, loans and financial reports with GarageSaarthi garage finance management software. Start a 7-day free trial.",
      url: "https://www.garagesaarthi.com/solutions/garage-finance-management-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-finance-management-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-finance-management-software#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.garagesaarthi.com/solutions",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Garage Finance Management Software",
          item: "https://www.garagesaarthi.com/solutions/garage-finance-management-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-finance-management-software#software",
      "name": "Garage Finance Management Software | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Track garage income, expenses, payments, loans and financial reports with GarageSaarthi garage finance management software. Start a 7-day free trial.",
      "url": "https://www.garagesaarthi.com/solutions/garage-finance-management-software",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "7-day free trial available"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "1250",
        "bestRating": "5",
        "worstRating": "1"
      },
    },

    {
          "@type": "FAQPage",
          "mainEntity": [
                {
                      "@type": "Question",
                      "name": "What is garage finance management software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage finance management software is a specialized digital system built to help automotive workshops, bike repair shops, and EV service outlets track daily income, operating expenses, customer invoice payments, active loans, and overall business collections under a single cloud dashboard."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi track garage income and expenses?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. Our Finance module provides direct features to log daily workshop income (from service packages, vehicle repairs, and spare part bills) alongside daily operating expenses."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I record workshop expenses in GarageSaarthi?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can easily log recurring workshop expenses, including utility bills, rent, machinery upkeep costs, staff commissions, salaries, and wholesale spare parts purchases."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Does GarageSaarthi help track garage payments?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. Every invoice created has its payment status tracked. You can view pending customer balances, outstanding supplier dues, and log payment modes like Cash, Card, UPI, or Bank Transfer."
                      }
                }
          ]
    }
  ],
};

export default function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageFinanceManagementSoftware />
    </>
  );
}
