import CustomerPortalView from "@/src/views/features/CustomerPortalView";
import { customerPortalFaqs } from "@/src/components/features/customer-portal/customerPortalFaqs";

export const metadata = {
  title: "Garage Customer Portal & OTP Booking | GarageSaarthi",
  description:
    "Self-service customer portal with OTP login, vehicle document vault, nearby garage booking, pickup tracking & PDF invoices. Start a 7-day free trial.",
  keywords:
    "garage customer portal, auto repair customer portal, OTP login garage app, online car service booking portal, vehicle document vault, garage pickup drop tracking, customer invoice PDF portal, multi-garage vehicle history, nearby garage booking app, workshop customer self service portal",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/customer-portal/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Customer Portal & OTP Service Booking Software | GarageSaarthi",
    description:
      "Self-service customer portal with OTP login, vehicle document vault, nearby garage booking, pickup tracking & PDF invoices. Start a 7-day free trial.",
    url: "https://www.garagesaarthi.com/features/customer-portal/",
    siteName: "GarageSaarthi",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Customer Portal & OTP Service Booking Software | GarageSaarthi",
    description:
      "Self-service customer portal with OTP login, vehicle document vault, nearby garage booking, pickup tracking & PDF invoices. Start a 7-day free trial.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/customer-portal/",
      name: "Garage Customer Portal & OTP Service Booking Software | GarageSaarthi",
      description:
        "Self-service customer portal with OTP login, vehicle document vault, nearby garage booking, pickup tracking & PDF invoices. Start a 7-day free trial.",
      url: "https://www.garagesaarthi.com/features/customer-portal/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/features/customer-portal/#software",
      name: "Garage Customer Portal & OTP Service Booking Software | GarageSaarthi",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Self-service customer portal with OTP login, vehicle document vault, nearby garage booking, pickup tracking & PDF invoices. Start a 7-day free trial.",
      url: "https://www.garagesaarthi.com/features/customer-portal/",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "7-day free trial available",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/customer-portal/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Features",
          item: "https://www.garagesaarthi.com/features/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Customer Portal",
          item: "https://www.garagesaarthi.com/features/customer-portal/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: customerPortalFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function CustomerPortalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CustomerPortalView />
    </>
  );
}
