import CarWorkshopSoftware from "@/src/views/solutions/CarWorkshopSoftware";

export const metadata = {
  title: "Car Workshop Software in India | GarageSaarthi",
  description:
    "Manage job cards, car service history, inventory, billing, customers, mechanics and service reminders with GarageSaarthi car workshop software.",
  keywords:
    "car workshop software, car workshop management software, car workshop management system, car workshop management app, software for car workshop, workshop software for cars, car garage workshop software, garage software for car workshop, car repair workshop software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/car-workshop-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Car Workshop Management Software | GarageSaarthi",
    description:
      "Manage your car workshop digitally with job cards, vehicle records, inventory, billing, service alerts, staff management and workshop reports.",
    url: "https://www.garagesaarthi.com/solutions/car-workshop-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/car-workshop-software-og.webp",
        width: 1200,
        height: 630,
        alt: "Car Workshop Software Dashboard",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Workshop Management Software | GarageSaarthi",
    description:
      "Manage your car workshop digitally with job cards, vehicle records, inventory, billing, service alerts, staff management and workshop reports.",
    images: ["https://www.garagesaarthi.com/car-workshop-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/car-workshop-software",
      name: "Car Workshop Software in India | GarageSaarthi",
      description:
        "Manage job cards, car service history, inventory, billing, customers, mechanics and service reminders with GarageSaarthi car workshop software.",
      url: "https://www.garagesaarthi.com/solutions/car-workshop-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/car-workshop-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/car-workshop-software#breadcrumb",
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
          name: "Car Workshop Software",
          item: "https://www.garagesaarthi.com/solutions/car-workshop-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/car-workshop-software#software",
      "name": "Car Workshop Software in India | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage job cards, car service history, inventory, billing, customers, mechanics and service reminders with GarageSaarthi car workshop software.",
      "url": "https://www.garagesaarthi.com/solutions/car-workshop-software",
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
                      "name": "What is car workshop software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Car workshop software is a digital system built to help auto repair shops, car service centers, and independent garages manage daily operations including digital job cards, customer details, vehicle records, spare parts inventory, GST billing, and automated service reminders."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Which software can I use to manage my car workshop?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "A workshop owner should look for software built specifically for automotive repair workflows rather than generic billing or accounting tools. GarageSaarthi integrates check-ins, job progress tracking, stock registers, and payroll inside one unified cloud dashboard."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi create digital job cards for cars?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can generate detailed digital job cards on your desktop browser, Android, or iOS mobile app, adding customer complaints, vehicle details, and repair tasks."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I maintain vehicle service history in GarageSaarthi?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. Every invoice and job card is linked to a permanent vehicle profile, creating a chronological service history ledger that you can check anytime."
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
      <CarWorkshopSoftware />
    </>
  );
}
