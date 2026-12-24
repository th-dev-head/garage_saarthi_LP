import TemplateDetailView from "@/src/views/resources/TemplateDetailView";
import { TEMPLATES_DATA } from "@/src/data/resourcesData";

const template = TEMPLATES_DATA.find((t) => t.slug === "garage-job-card-template");

export const metadata = {
  title: template.seoTitle,
  description: template.seoDescription,
  keywords: "garage job card template PDF, workshop work order format excel, car repair estimate format, auto repair job card download",
  alternates: {
    canonical: `https://www.garagesaarthi.com/resources/templates/${template.slug}/`,
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: template.seoTitle,
    description: template.seoDescription,
    url: `https://www.garagesaarthi.com/resources/templates/${template.slug}/`,
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: template.title,
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: template.seoTitle,
    description: template.seoDescription,
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `https://www.garagesaarthi.com/resources/templates/${template.slug}/#webpage`,
      "name": template.seoTitle,
      "description": template.seoDescription,
      "url": `https://www.garagesaarthi.com/resources/templates/${template.slug}/`,
      "isPartOf": { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "DigitalDocument",
      "@id": `https://www.garagesaarthi.com/resources/templates/${template.slug}/#doc`,
      "name": template.title,
      "description": template.description,
      "fileFormat": "text/csv",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `https://www.garagesaarthi.com/resources/templates/${template.slug}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How should my workshop team use the Job Card Work Order Template?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Print out standard copies or open the Excel/CSV file at vehicle intake. Service advisors record customer details, vehicle plate, odometer, fuel level, complaints, and itemized parts & labour before getting customer sign-off.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I customize the job card fields or add my workshop logo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, you can edit the downloaded spreadsheet in Excel or Google Sheets to add your workshop name, logo, tax fields, and terms. GarageSaarthi also lets you generate branded digital job cards with custom fields on web and mobile.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I send this job card or estimate directly to car owners on WhatsApp?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With GarageSaarthi, yes! Create a digital job card, attach vehicle condition photos, and share itemized estimates or PDF bills directly on WhatsApp for fast customer approval.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.garagesaarthi.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Resources",
          "item": "https://www.garagesaarthi.com/resources/",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Templates",
          "item": "https://www.garagesaarthi.com/resources/templates/",
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": template.shortTitle,
          "item": `https://www.garagesaarthi.com/resources/templates/${template.slug}/`,
        },
      ],
    },
  ],
};

export default function JobCardTemplatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TemplateDetailView template={template} />
    </>
  );
}

