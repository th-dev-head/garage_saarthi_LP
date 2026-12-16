import GarageCustomerEngagementSoftware from "@/src/views/solutions/GarageCustomerEngagementSoftware";

export const metadata = {
  title: "Garage Customer Engagement Software | GarageSaarthi",
  description:
    "Manage customer follow-ups, service reminders, notifications, offers and garage relationships with GarageSaarthi customer engagement software.",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Customer Engagement Software | GarageSaarthi",
    description:
      "Stay connected with garage customers through organized records, service alerts, follow-ups, CRM and offers with GarageSaarthi.",
    url: "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-customer-engagement-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Customer Engagement Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Customer Engagement Software | GarageSaarthi",
    description:
      "Stay connected with garage customers through organized records, service alerts, follow-ups, CRM and offers with GarageSaarthi.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-customer-engagement-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software",
      name: "Garage Customer Engagement Software | GarageSaarthi",
      description:
        "Manage customer follow-ups, service reminders, notifications, offers and garage relationships with GarageSaarthi customer engagement software.",
      url: "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software#breadcrumb",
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
          name: "Garage Customer Engagement Software",
          item: "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software#software",
      "name": "Garage Customer Engagement Software | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage customer follow-ups, service reminders, notifications, offers and garage relationships with GarageSaarthi customer engagement software.",
      "url": "https://www.garagesaarthi.com/solutions/garage-customer-engagement-software",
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
                      "name": "What is garage customer engagement software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage customer engagement software is a centralized digital system that helps auto workshops, car garages, and bike service centers manage customer relationships, communications, reminders, and follow-ups. It brings vehicle records and history into one database to support repeat service visits."
                      }
                },
                {
                      "@type": "Question",
                      "name": "How can GarageSaarthi help garages stay connected with customers?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "GarageSaarthi keeps customer and vehicle profiles in sync. When services are completed, upcoming alerts are logged. You can review customer logs, schedule follow-up notes, and send WhatsApp reminder notifications in one click."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi send service reminders to customers?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. You can track periodic service due dates and send pre-designed WhatsApp alerts to customers. This structured process keeps vehicle owners informed without manual tracking on paper registers."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Does GarageSaarthi have a garage CRM?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, our Garage CRM lets you track new walk-ins, phone bookings, and internet leads. You can configure follow-up dates and tasks to convert inquiries into active workshop job cards."
                      }
                }
          ]
    }
  ],
};

export default function GarageCustomerEngagementSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageCustomerEngagementSoftware />
    </>
  );
}
