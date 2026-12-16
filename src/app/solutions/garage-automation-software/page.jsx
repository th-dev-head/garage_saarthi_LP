import GarageAutomationSoftware from "@/src/views/solutions/GarageAutomationSoftware";

export const metadata = {
  title: "Garage Automation Software in India | GarageSaarthi",
  description:
    "Automate job cards, GST billing, inventory, customer management, service reminders and garage operations with GarageSaarthi. Start a 7-day free trial.",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-automation-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Automation Software for Modern Workshops | GarageSaarthi",
    description:
      "Digitize and automate daily garage operations with GarageSaarthi. Manage job cards, billing, inventory, customers, service reminders and reports from one platform.",
    url: "https://www.garagesaarthi.com/solutions/garage-automation-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-garage-automation-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Automation Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Automation Software for Modern Workshops | GarageSaarthi",
    description:
      "Digitize and automate daily garage operations with GarageSaarthi. Manage job cards, billing, inventory, customers, service reminders and reports from one platform.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-garage-automation-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-automation-software",
      name: "Garage Automation Software in India | GarageSaarthi",
      description:
        "Automate job cards, GST billing, inventory, customer management, service reminders and garage operations with GarageSaarthi.",
      url: "https://www.garagesaarthi.com/solutions/garage-automation-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-automation-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-automation-software#breadcrumb",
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
          name: "Garage Automation Software",
          item: "https://www.garagesaarthi.com/solutions/garage-automation-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-automation-software#software",
      "name": "Garage Automation Software in India | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Automate job cards, GST billing, inventory, customer management, service reminders and garage operations with GarageSaarthi. Start a 7-day free trial.",
      "url": "https://www.garagesaarthi.com/solutions/garage-automation-software",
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
                      "name": "What is garage automation software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage automation software is a digital workspace built to help auto repair shops, car workshops, and bike garages replace manual paperwork with connected digital workflows such as job cards, spare stock tracking, GST billing, and service reminder notifications."
                      }
                },
                {
                      "@type": "Question",
                      "name": "How does garage automation software work?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "It connects daily operations. When a vehicle enters, check-in is logged. Work details and spares are added to job cards. Billing compiles this information to create GST invoices. The system then automatically tracks service alerts and follow-ups."
                      }
                },
                {
                      "@type": "Question",
                      "name": "What garage operations can GarageSaarthi automate?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "GarageSaarthi automates service reminder scheduling, invoice compilations, spare parts deductions on job cards, mechanic wage commission tracking, and consolidated multi-branch reporting dashboards."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi automate vehicle service reminders?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. The system schedules future maintenance alerts based on billing dates. These service reminders can be sent via WhatsApp with a single click, helping you stay connected with customers."
                      }
                }
          ]
    }
  ],
};

export default function GarageAutomationSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageAutomationSoftware />
    </>
  );
}
