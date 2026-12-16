import AutoRepairShop from "@/src/views/solutions/AutoRepairShop";

export const metadata = {
  title: "Auto Repair Shop Software in India | GarageSaarthi",
  description:
    "Manage job cards, repairs, inventory, GST billing, customers, vehicles and service reminders with GarageSaarthi auto repair shop software. Start a 7-day free trial.",
  keywords:
    "auto repair shop software, auto repair software, auto repair management software, auto repair workshop software, automobile repair shop software, automotive repair software, car repair shop software, repair shop management software, auto repair shop management system, automotive service management software, vehicle repair shop software, mechanic shop software, mechanic workshop software, repair garage software, garage repair software, workshop repair software, automotive workshop management software, vehicle workshop management software, digital auto repair software, auto repair software India, auto workshop software India, automotive workshop software India, best auto repair software, best auto repair shop software, best software for auto repair shop, best car repair software, cloud auto repair software, online auto repair software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/auto-repair-shop-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Auto Repair Shop Software for Modern Repair Workshops",
    description:
      "Manage repair jobs, digital job cards, spare parts, billing, customers and service follow-ups with GarageSaarthi.",
    url: "https://www.garagesaarthi.com/solutions/auto-repair-shop-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-auto-repair-shop-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Auto Repair Shop Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Repair Shop Software for Modern Repair Workshops",
    description:
      "Manage repair jobs, digital job cards, spare parts, billing, customers and service follow-ups with GarageSaarthi.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-auto-repair-shop-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/auto-repair-shop-software",
      name: "Auto Repair Shop Software in India | GarageSaarthi",
      description:
        "Manage job cards, repairs, inventory, GST billing, customers, vehicles and service reminders with GarageSaarthi auto repair shop software.",
      url: "https://www.garagesaarthi.com/solutions/auto-repair-shop-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/auto-repair-shop-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/auto-repair-shop-software#breadcrumb",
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
          name: "Auto Repair Shop Software",
          item: "https://www.garagesaarthi.com/solutions/auto-repair-shop-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/auto-repair-shop-software#software",
      "name": "Auto Repair Shop Software in India | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage job cards, repairs, inventory, GST billing, customers, vehicles and service reminders with GarageSaarthi auto repair shop software. Start a 7-day free trial.",
      "url": "https://www.garagesaarthi.com/solutions/auto-repair-shop-software",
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
                      "name": "What is auto repair shop software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Auto repair shop software is a specialized digital platform that helps garage owners manage vehicle check-in procedures, allocate mechanics, maintain spare parts stock, create estimates, print GST bills, track service histories, and follow up on client bookings."
                      }
                },
                {
                      "@type": "Question",
                      "name": "What does auto repair software help manage?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "It manages the complete automotive repair lifecycle: registering vehicles, tracking spare components issued to job sheets, organizing labor bill items, generating professional invoices, and scheduling future service alerts."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi create digital job cards?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can create digital job cards in under 60 seconds on any web browser, Android, or iOS mobile app. Track diagnostic complaints, allocate workers, and attach spare parts."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Does GarageSaarthi support GST billing for auto repair shops?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. The platform provides localized GST invoicing setups. Generate tax bills with proper CGST/SGST details, parts/labor splits, and custom bill series."
                      }
                }
          ]
    }
  ],
};

export default function AutoRepairShopPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AutoRepairShop />
    </>
  );
}
