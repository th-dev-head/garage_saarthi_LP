import BayManagementFeature from "@/src/views/features/BayManagementFeature";

export const metadata = {
  title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
  description:
    "Manage workshop service bays in real time. Assign job cards and mechanics to specific bays, track bay occupancy duration, transfer vehicles across bays, and boost floor throughput.",
  keywords:
    "garage bay management software, workshop bay manager, service bay scheduling software, auto repair bay allocation app, workshop floor management, live bay occupancy board, GarageSaarthi bay manager",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/bay-management/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
    description:
      "Track live bay occupancy, assign job cards and mechanics to specific bays, and eliminate workshop floor bottlenecks.",
    url: "https://www.garagesaarthi.com/features/bay-management/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Workshop Bay Manager",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
    description:
      "Track live bay occupancy, assign job cards and mechanics to specific bays, and boost daily workshop throughput.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/bay-management/",
      name: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
      description:
        "Manage workshop service bays in real time. Assign job cards and mechanics to specific bays, track bay occupancy duration, transfer vehicles across bays, and boost floor throughput.",
      url: "https://www.garagesaarthi.com/features/bay-management/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/features/bay-management/#software",
      name: "GarageSaarthi Workshop Bay Manager",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Manage workshop service bays in real time. Assign job cards and mechanics to specific bays, track bay occupancy duration, transfer vehicles across bays, and boost floor throughput.",
      url: "https://www.garagesaarthi.com/features/bay-management/",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "7-day free trial available",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "1250",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/bay-management/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "Features", item: "https://www.garagesaarthi.com/features/" },
        { "@type": "ListItem", position: 3, name: "Bay Management", item: "https://www.garagesaarthi.com/features/bay-management/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is GarageSaarthi Bay Manager?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bay Manager is GarageSaarthi's live workshop floor and service bay allocation tool. It lets you configure your garage bays, assign job cards and mechanics to specific bays, and track real-time bay occupancy.",
          },
        },
        {
          "@type": "Question",
          name: "Can I create different types of bays like Mechanical, Washing, or Bodyshop?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can configure custom bay names and categories—such as Mechanical Lift, Express Service, Wheel Alignment, AC/Electrical, EV Bay, Bodyshop, Paint Booth, and Washing Bay.",
          },
        },
        {
          "@type": "Question",
          name: "Can a vehicle be moved from one bay to another on the same job card?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. As a vehicle progresses from mechanical repair to alignment or washing, you can transfer the job card to the next available bay in one click while keeping the full timeline intact.",
          },
        },
        {
          "@type": "Question",
          name: "Does Bay Manager work across multiple garage branches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Each branch maintains its own bay layout and live occupancy board, and admins can monitor bay utilization across all branches from one dashboard.",
          },
        },
        {
          "@type": "Question",
          name: "How does Bay Manager integrate with Mechanic Clocking and Job Cards?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bay Manager links directly with GarageSaarthi Job Cards and Mechanic Clocking, so you can see which mechanic is working in which bay and how long each job has occupied that bay.",
          },
        },
      ],
    },
  ],
};

export default function BayManagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BayManagementFeature />
    </>
  );
}
