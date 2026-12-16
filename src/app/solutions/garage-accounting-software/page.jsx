import GarageAccountingSoftware from "@/src/views/solutions/GarageAccountingSoftware";

export const metadata = {
  title: "Garage Accounting Software for Workshops | GarageSaarthi",
  description:
    "Manage garage payments, expenses, finances, GST billing and records with GarageSaarthi garage accounting software. Give your CA access and start a free trial.",
  keywords:
    "garage accounting software, workshop accounting software, auto workshop accounting software, automobile workshop accounting software, car garage accounting software, accounting software for garage, accounting software for workshops, garage finance management software, garage expense management software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-accounting-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Accounting Software for Automotive Workshops | GarageSaarthi",
    description:
      "Organize garage payments, expenses, financial records, GST billing and CA access with GarageSaarthi’s workshop-focused accounting and finance tools.",
    url: "https://www.garagesaarthi.com/solutions/garage-accounting-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage-accounting-software-og.webp",
        width: 1200,
        height: 630,
        alt: "Garage Accounting Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Accounting Software for Automotive Workshops | GarageSaarthi",
    description:
      "Organize garage payments, expenses, financial records, GST billing and CA access with GarageSaarthi’s workshop-focused accounting and finance tools.",
    images: ["https://www.garagesaarthi.com/garage-accounting-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-accounting-software",
      name: "Garage Accounting Software for Workshops | GarageSaarthi",
      description:
        "Manage garage payments, expenses, finances, GST billing and records with GarageSaarthi garage accounting software. Give your CA access and start a free trial.",
      url: "https://www.garagesaarthi.com/solutions/garage-accounting-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-accounting-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-accounting-software#breadcrumb",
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
          name: "Garage Accounting Software",
          item: "https://www.garagesaarthi.com/solutions/garage-accounting-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-accounting-software#software",
      "name": "Garage Accounting Software for Workshops | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage garage payments, expenses, finances, GST billing and records with GarageSaarthi garage accounting software. Give your CA access and start a free trial.",
      "url": "https://www.garagesaarthi.com/solutions/garage-accounting-software",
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
                      "name": "What is garage accounting software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage accounting software is a specialized financial tracking module built to help automotive workshops, car garages, and bike repair centers log daily check-ins, record working hours, monitor leave logs, and keep staff lists organized online."
                      }
                },
                {
                      "@type": "Question",
                      "name": "What accounting features does GarageSaarthi provide?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "We support payments tracking, income and expense records management, GST-compliant billing, custom invoice series formats, EMIs schedules tracking in our Loans module, and Restricted CA Access."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I track garage income and expenses with GarageSaarthi?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can record daily cash inflow (from services, repairs, and counter sales) and operating expenses (like spare parts orders, rent, salaries, and utility bills)."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Does GarageSaarthi support GST billing?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can generate detailed tax invoices specifying CGST, SGST, or IGST breakdowns with custom invoice series formats. We do not support direct GST return filing."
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
      <GarageAccountingSoftware />
    </>
  );
}
