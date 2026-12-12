import Home from "@/src/views/Home";

export const metadata = {
  title: "Garage Management Software in India | GarageSaarthi",
  description:
    "Manage job cards, billing, inventory, customers, vehicles, staff and finances with GarageSaarthi garage management software. Start your 7-day free trial.",
  keywords:
    "garage management software, garage management software free, free garage management software, garage software free, garage management system, garage management app, best garage management software, garage software, garage software india, garage management software india, free garage management software india",
  alternates: {
    canonical: "https://www.garagesaarthi.com/",
  },
  openGraph: {
    type: "website",
    title: "GarageSaarthi - Garage Management Software for Modern Workshops",
    description:
      "Manage your garage from one powerful platform. Handle job cards, inventory, customers, billing, staff, finances and service alerts with GarageSaarthi.",
    url: "https://www.garagesaarthi.com/",
    images: [{ url: "https://www.garagesaarthi.com/garage.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "GarageSaarthi Complete Platform Demo – Garage Management Software",
    description:
      "Full walkthrough of GarageSaarthi garage management software: workshop setup, digital job cards, spare parts inventory, GST billing, and customer management.",
    thumbnailUrl: "https://i.ytimg.com/vi/ZdR4eZQX4H4/maxresdefault.jpg",
    uploadDate: "2026-01-15T00:00:00+05:30",
    contentUrl: "https://www.youtube.com/watch?v=ZdR4eZQX4H4",
    embedUrl: "https://www.youtube.com/embed/ZdR4eZQX4H4",
    publisher: {
      "@id": "https://www.garagesaarthi.com/#organization",
    },
    about: {
      "@id": "https://www.garagesaarthi.com/#software",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <Home />
    </>
  );
}