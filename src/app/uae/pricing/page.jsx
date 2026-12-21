import UaePricingView from "@/src/views/uae/UaePricingView";
import { UAE_PLANS, UAE_PRICING_FAQS } from "@/src/data/uaePlans";

export const dynamic = "force-static";

export const metadata = {
  title: "GarageSaarthi UAE Pricing in AED | 7-Day Free Trial",
  description:
    "Compare GarageSaarthi UAE monthly and annual AED plans for independent garages, specialist workshops, and multi-branch centres. Start a 7-day free trial.",
  keywords:
    "garage software pricing UAE, workshop management software AED, garage management software price Dubai, GarageSaarthi UAE plans",
  alternates: {
    canonical: "https://www.garagesaarthi.com/uae/pricing/",
    languages: {
      "en-AE": "https://www.garagesaarthi.com/uae/pricing/",
    },
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "GarageSaarthi UAE Pricing in AED | 7-Day Free Trial",
    description:
      "Starter (AED 199/mo), Professional (AED 399/mo), Business (AED 999/mo), and Enterprise plans for UAE workshops.",
    url: "https://www.garagesaarthi.com/uae/pricing/",
    siteName: "GarageSaarthi",
    locale: "en_AE",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi UAE Pricing Plans in AED",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GarageSaarthi UAE Pricing in AED | 7-Day Free Trial",
    description:
      "Transparent monthly and annual AED pricing for UAE automotive workshops.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/uae/pricing/#webpage",
      name: "GarageSaarthi UAE Pricing in AED | 7-Day Free Trial",
      description:
        "Compare GarageSaarthi UAE monthly and annual AED plans for independent garages, specialist workshops, and multi-branch centres.",
      url: "https://www.garagesaarthi.com/uae/pricing/",
      inLanguage: "en-AE",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: { "@id": "https://www.garagesaarthi.com/uae/pricing/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/uae/pricing/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        { "@type": "ListItem", position: 2, name: "UAE", item: "https://www.garagesaarthi.com/uae/" },
        { "@type": "ListItem", position: 3, name: "Pricing", item: "https://www.garagesaarthi.com/uae/pricing/" },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/uae/pricing/#software",
      name: "GarageSaarthi UAE",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      url: "https://www.garagesaarthi.com/uae/pricing/",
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
      "@id": "https://www.garagesaarthi.com/uae/pricing/#faq",
      mainEntity: UAE_PRICING_FAQS.map((faq) => ({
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

export default function UaePricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UaePricingView />
    </>
  );
}
