import AiGarageManagementView from "@/src/views/features/AiGarageManagementView";

export const metadata = {
  title: "AI Garage Management Software | GarageSaarthi",
  description:
    "Ask questions about your workshop's live job cards, revenue, pending dues, spare parts stock, customers, and staff with GarageSaarthi's read-only AI Assistant.",
  keywords:
    "AI garage management software, AI for garage management, AI assistant for auto repair shops, conversational workshop reporting, GarageSaarthi AI Copilot, AI spare parts finder garage, car part photo identification AI, AI workshop report builder PDF Excel, automotive news hub for garages, AI garage credits wallet",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/ai/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "AI Garage Management Software | GarageSaarthi",
    description:
      "Ask natural-language questions over your workshop's live job cards, revenue, pending dues, and spare parts inventory with strict garage data isolation.",
    url: "https://www.garagesaarthi.com/features/ai/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi AI Garage Management Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Garage Management Software | GarageSaarthi",
    description:
      "Ask natural-language questions over your workshop's live job cards, revenue, pending dues, and spare parts inventory.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/ai/#webpage",
      name: "AI Garage Management Software | GarageSaarthi",
      description:
        "Ask questions about your workshop's live job cards, revenue, pending dues, spare parts stock, customers, and staff with GarageSaarthi's read-only AI Assistant.",
      url: "https://www.garagesaarthi.com/features/ai/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/ai/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "Features", item: "https://www.garagesaarthi.com/features/" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Garage Copilot",
          item: "https://www.garagesaarthi.com/features/ai/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What can I ask the GarageSaarthi AI Assistant?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can ask questions about your workshop's job card counts and statuses, revenue and collections, pending customer dues, low-stock inventory alerts, customer and vehicle lookups, upcoming appointments, service alerts, and staff attendance summaries.",
          },
        },
        {
          "@type": "Question",
          name: "Can the AI Assistant modify records or send customer messages automatically?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The current GarageSaarthi AI Assistant operates strictly in read-only mode over allowlisted workshop queries. It does not execute arbitrary SQL, alter invoices, or send automated external messages on its own.",
          },
        },
        {
          "@type": "Question",
          name: "How does GarageSaarthi protect access to my workshop data?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every request is authenticated server-side and scoped strictly to your own garage's company and branch context. One workshop can never query or view another workshop's records.",
          },
        },
      ],
    },
  ],
};

export default function AiGarageManagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AiGarageManagementView />
    </>
  );
}
