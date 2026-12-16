import GaragePayrollSoftware from "@/src/views/solutions/GaragePayrollSoftware";

export const metadata = {
  title: "Garage Payroll Software for Workshops | GarageSaarthi",
  description:
    "Manage mechanic salaries and workshop staff payroll with GarageSaarthi garage payroll software. Connect payroll, attendance and leave records in one platform.",
  keywords:
    "garage payroll software, workshop payroll software, mechanic payroll software, garage salary management software, workshop salary management software, payroll management software for garage, automobile workshop payroll software, automotive payroll software, garage employee payroll software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-payroll-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Payroll Software for Workshops | GarageSaarthi",
    description:
      "Manage mechanic salaries, employee payroll, attendance and leave records with GarageSaarthi’s workshop payroll management software.",
    url: "https://www.garagesaarthi.com/solutions/garage-payroll-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage-payroll-software-og.webp",
        width: 1200,
        height: 630,
        alt: "Garage Payroll Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Payroll Software for Workshops | GarageSaarthi",
    description:
      "Manage mechanic salaries, employee payroll, attendance and leave records with GarageSaarthi’s workshop payroll management software.",
    images: ["https://www.garagesaarthi.com/garage-payroll-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-payroll-software",
      name: "Garage Payroll Software for Workshops | GarageSaarthi",
      description:
        "Manage mechanic salaries and workshop staff payroll with GarageSaarthi garage payroll software. Connect payroll, attendance and leave records in one platform.",
      url: "https://www.garagesaarthi.com/solutions/garage-payroll-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-payroll-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-payroll-software#breadcrumb",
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
          name: "Garage Payroll Software",
          item: "https://www.garagesaarthi.com/solutions/garage-payroll-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-payroll-software#software",
      "name": "Garage Payroll Software for Workshops | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage mechanic salaries and workshop staff payroll with GarageSaarthi garage payroll software. Connect payroll, attendance and leave records in one platform.",
      "url": "https://www.garagesaarthi.com/solutions/garage-payroll-software",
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
                      "name": "What is garage payroll software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage payroll software is a specialized staff management module built to help automotive workshops, car garages, and bike repair centers log employee presence, daily check-ins, leaves, basic wages, and mechanic commission ratios to output monthly salary payouts."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I manage mechanic salaries with GarageSaarthi?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. You can configure basic salaries, calculate daily allowances, and track mechanic job commissions based on completed repair work logged on digital job cards."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi manage workshop employee payroll?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can register and manage payroll details for managers, service advisors, helpers, cleaners, and mechanics."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Does GarageSaarthi include attendance management?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, our Attendance module helps you check shifts, login registers, and staff availability status. This attendance data supports organized payroll tracking."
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
      <GaragePayrollSoftware />
    </>
  );
}
