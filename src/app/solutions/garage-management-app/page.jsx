import GarageManagementApp from "@/src/views/solutions/GarageManagementApp";

export const metadata = {
  title: "Garage Management App for Workshops in India | GarageSaarthi",
  description:
    "Manage job cards, customers, vehicles, inventory, staff, finance and service alerts with the GarageSaarthi garage management app. Start your 7-day free trial.",
  keywords:
    "garage management app, workshop management app, auto repair shop app, garage management mobile app, automobile workshop app, garage app, workshop app, mechanic app, garage software app, mechanic management app",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-management-app/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Management App for Modern Workshops | GarageSaarthi",
    description:
      "Manage daily garage operations from the GarageSaarthi app. Handle job cards, customers, vehicles, inventory, staff, finance and service alerts.",
    url: "https://www.garagesaarthi.com/solutions/garage-management-app/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-garage-management-app-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Management App",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Management App for Modern Workshops | GarageSaarthi",
    description:
      "Manage daily garage operations from the GarageSaarthi app. Handle job cards, customers, vehicles, inventory, staff, finance and service alerts.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-garage-management-app-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-management-app",
      name: "Garage Management App for Workshops in India | GarageSaarthi",
      description:
        "Manage job cards, customers, vehicles, inventory, staff, finance and service alerts with the GarageSaarthi garage management app.",
      url: "https://www.garagesaarthi.com/solutions/garage-management-app/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-management-app#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-management-app#breadcrumb",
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
          name: "Garage Management App",
          item: "https://www.garagesaarthi.com/solutions/garage-management-app",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-management-app#software",
      "name": "Garage Management App for Workshops in India | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage job cards, customers, vehicles, inventory, staff, finance and service alerts with the GarageSaarthi garage management app. Start your 7-day free trial.",
      "url": "https://www.garagesaarthi.com/solutions/garage-management-app",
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
                      "name": "What is a garage management app?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "A garage management app is a specialized mobile application that helps workshop owners manage vehicle entries, log diagnostic complaints, assign duties to mechanics, track spare parts stock, create estimates, and send automated service alerts from their mobile device."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Which app can I use to manage my garage?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "You can use GarageSaarthi, which is a leading cloud-based garage management application designed specifically for multi-brand workshops, car detailing businesses, and independent bike garages in India."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I create job cards from the GarageSaarthi app?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. You can create digital job cards in under 60 seconds on any web browser, Android, or iOS mobile app. Add vehicle plates, note fuel levels, and record complaints easily."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I manage customers and vehicles from the app?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. GarageSaarthi maintains a secure and lifetime customer registry alongside complete vehicle service logs and job histories."
                      }
                }
          ]
    }
  ],
};

export default function GarageManagementAppPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageManagementApp />
    </>
  );
}
