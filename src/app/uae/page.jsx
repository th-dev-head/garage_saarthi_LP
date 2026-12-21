import UaeLandingView from "@/src/views/uae/UaeLandingView";
import { UAE_LANDING_FAQS, UAE_PLANS } from "@/src/data/uaePlans";

export const dynamic = "force-static";

export const metadata = {
  title: "Garage Management Software UAE | GarageSaarthi",
  description:
    "Manage customers, vehicles, job cards, estimates, inventory and invoices in one system. Explore GarageSaarthi UAE and start a 7-day free trial.",
  keywords:
    "garage management software UAE, workshop management software UAE, garage management system UAE, auto repair shop software UAE, garage software Dubai, workshop software Abu Dhabi, garage billing software AED",
  alternates: {
    canonical: "https://www.garagesaarthi.com/uae/",
    languages: {
      "en-AE": "https://www.garagesaarthi.com/uae/",
    },
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Management Software UAE | GarageSaarthi",
    description:
      "Manage customers, vehicles, job cards, estimates, inventory and invoices in AED. Start a 7-day free trial for your UAE workshop.",
    url: "https://www.garagesaarthi.com/uae/",
    siteName: "GarageSaarthi",
    locale: "en_AE",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Management Software UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Management Software UAE | GarageSaarthi",
    description:
      "Manage customers, vehicles, job cards, estimates, inventory and AED invoices in one workshop system.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.garagesaarthi.com/#organization",
      name: "GarageSaarthi",
      url: "https://www.garagesaarthi.com/",
      logo: "https://www.garagesaarthi.com/GS.svg",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.garagesaarthi.com/#website",
      url: "https://www.garagesaarthi.com/",
      name: "GarageSaarthi",
      publisher: { "@id": "https://www.garagesaarthi.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/uae/#webpage",
      name: "Garage Management Software UAE | GarageSaarthi",
      description:
        "Manage customers, vehicles, job cards, estimates, inventory and invoices in one system. Explore GarageSaarthi UAE and start a 7-day free trial.",
      url: "https://www.garagesaarthi.com/uae/",
      inLanguage: "en-AE",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: { "@id": "https://www.garagesaarthi.com/uae/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/uae/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "UAE", item: "https://www.garagesaarthi.com/uae/" },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/uae/#software",
      name: "GarageSaarthi UAE",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Garage and workshop management software for automotive businesses in the UAE.",
      url: "https://www.garagesaarthi.com/uae/",
      offers: UAE_PLANS.filter((p) => p.monthlyPrice).map((p) => ({
        "@type": "Offer",
        name: p.name,
        priceCurrency: "AED",
        price: String(p.monthlyPrice),
        url: "https://www.garagesaarthi.com/uae/pricing/",
      })),
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.garagesaarthi.com/uae/#faq",
      mainEntity: UAE_LANDING_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function UaePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UaeLandingView />
    </>
  );
}
