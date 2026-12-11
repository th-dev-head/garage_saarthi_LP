import AuditLogsFeature from "@/src/views/features/AuditLogsFeature";

export const metadata = {
  title: "Workshop Audit Logs & Activity Tracking Software | GarageSaarthi",
  description:
    "Track every create, update, and delete action in your garage with user attribution, IP/location details, field-level before-and-after change tracking, filters, and export.",
  keywords:
    "garage audit logs software, workshop activity tracking, auto repair change history, job card edit log, staff accountability garage software, GarageSaarthi audit trail",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/audit-logs/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Workshop Audit Logs & Activity Tracking Software | GarageSaarthi",
    description:
      "Monitor create, update, and delete actions across your workshop with field-level before-and-after change history and export.",
    url: "https://www.garagesaarthi.com/features/audit-logs/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Workshop Audit Logs",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Workshop Audit Logs & Activity Tracking Software | GarageSaarthi",
    description:
      "Monitor create, update, and delete actions across your workshop with field-level before-and-after change history and export.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/audit-logs/",
      name: "Workshop Audit Logs & Activity Tracking Software | GarageSaarthi",
      description:
        "Track every create, update, and delete action in your garage with user attribution, IP/location details, field-level before-and-after change tracking, filters, and export.",
      url: "https://www.garagesaarthi.com/features/audit-logs/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/features/audit-logs/#software",
      name: "GarageSaarthi Workshop Audit Logs",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Track every create, update, and delete action in your garage with user attribution, IP/location details, field-level before-and-after change tracking, filters, and export.",
      url: "https://www.garagesaarthi.com/features/audit-logs/",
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
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/audit-logs/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "Features", item: "https://www.garagesaarthi.com/features/" },
        { "@type": "ListItem", position: 3, name: "Audit Logs", item: "https://www.garagesaarthi.com/features/audit-logs/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What actions are recorded in GarageSaarthi Audit Logs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Audit Logs record create, update, and delete actions across workshop records, including a readable summary and timestamp for each event.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see the exact before-and-after values when a record is edited?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Clicking an update log opens a detailed change modal showing every modified field with its exact Before and After values.",
          },
        },
        {
          "@type": "Question",
          name: "Who can view workshop Audit Logs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Audit Logs are restricted to Admin users so workshop owners can monitor staff activity securely without exposing sensitive logs to standard roles.",
          },
        },
      ],
    },
  ],
};

export default function AuditLogsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AuditLogsFeature />
    </>
  );
}
