import GarageBayManagementSoftware from "@/src/views/solutions/GarageBayManagementSoftware";

export const metadata = {
  title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
  description:
    "Live garage bay management software for auto workshops & service centers in India. Track bay occupancy, assign job cards and mechanics to bays, and maximize daily bay throughput.",
  keywords:
    "garage bay management software, workshop bay manager, service bay scheduling software, auto repair bay allocation app, workshop floor management india, car service bay tracking, GarageSaarthi bay software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
    description:
      "Track live bay occupancy, assign job cards and mechanics to specific bays, and eliminate workshop floor bottlenecks.",
    url: "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Bay Management Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
    description:
      "Live bay occupancy board, job card bay allocation, and workshop throughput analytics for Indian auto garages.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
      name: "Garage Bay Management Software & Workshop Bay Manager | GarageSaarthi",
      description:
        "Live garage bay management software for auto workshops & service centers in India. Track bay occupancy, assign job cards and mechanics to bays, and maximize daily bay throughput.",
      url: "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-bay-management-software/#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-bay-management-software/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.garagesaarthi.com/solutions/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Garage Bay Management Software",
          item: "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-bay-management-software/#software",
      name: "GarageSaarthi Garage Bay Management Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Live garage bay management software for auto workshops & service centers in India. Track bay occupancy, assign job cards and mechanics to bays, and maximize daily bay throughput.",
      url: "https://www.garagesaarthi.com/solutions/garage-bay-management-software/",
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
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does bay management software increase workshop revenue?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "By eliminating idle gaps between jobs and flagging vehicles waiting on parts, bay management software helps your existing lifts handle more vehicles per day without expanding floor space.",
          },
        },
        {
          "@type": "Question",
          name: "Is Bay Management suitable for small 3-to-5 bay garages in India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Even small workshops benefit immediately because service advisors and mechanics stop losing time figuring out which lift is free or which car is blocking a bay.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use GarageSaarthi Bay Software on mobile phones and tablets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. GarageSaarthi runs on desktop browsers as well as Android and iOS devices, so floor supervisors can update bay status right beside the vehicle.",
          },
        },
        {
          "@type": "Question",
          name: "Is there an extra charge for adding more service bays?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bay management is included inside GarageSaarthi plans. You can configure your workshop bays according to your branch setup and start with a 7-day free trial.",
          },
        },
        {
          "@type": "Question",
          name: "How quickly can a workshop switch from whiteboards to digital bay tracking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most workshops set up their bay names and categories in under 10 minutes and start assigning live job cards the very same day.",
          },
        },
      ],
    },
  ],
};

export default function GarageBayManagementSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageBayManagementSoftware />
    </>
  );
}
