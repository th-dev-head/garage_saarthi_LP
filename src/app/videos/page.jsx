import VideosHubView from "@/src/components/videos/VideosHubView";

export const metadata = {
  title: "Video Tutorials & Guides | GarageSaarthi",
  description:
    "Watch step-by-step GarageSaarthi video tutorials in English and Hindi covering account setup, login, dashboard overview, and AI assistance.",
  keywords:
    "GarageSaarthi video tutorials, garage management software tutorial Hindi, how to use GarageSaarthi, workshop software video guides",
  alternates: {
    canonical: "https://www.garagesaarthi.com/videos/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Video Tutorials & Guides | GarageSaarthi",
    description:
      "Official step-by-step video tutorials in English and Hindi for GarageSaarthi garage management software.",
    url: "https://www.garagesaarthi.com/videos/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Video Tutorials",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Video Tutorials & Guides | GarageSaarthi",
    description:
      "Watch GarageSaarthi tutorials in English and Hindi covering account setup, login, dashboard, and AI assistance.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/videos/#webpage",
      name: "Video Tutorials & Guides | GarageSaarthi",
      description:
        "Watch step-by-step GarageSaarthi video tutorials in English and Hindi covering account setup, login, dashboard overview, and AI assistance.",
      url: "https://www.garagesaarthi.com/videos/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/videos/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "Videos", item: "https://www.garagesaarthi.com/videos/" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VideosHubView />
    </>
  );
}
