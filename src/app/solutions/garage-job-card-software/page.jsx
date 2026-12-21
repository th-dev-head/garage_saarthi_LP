import GarageJobCards from "@/src/views/solutions/GarageJobCards";

export const metadata = {
  title: "Garage Job Card Software India | GarageSaarthi",
  description:
    "Create digital job cards, manage repair work orders, and track live mechanic labour & break hours with GarageSaarthi. Built for car, bike and automotive workshops in India.",
  keywords:
    "garage job card software, mechanic time tracking software, garage mechanic clocking software, garage job card system, garage job card app, digital garage job card, garage work order software, garage repair order software, workshop job card software, mechanic job card software, vehicle job card software, repair order management software, garage job sheet software, repair job tracking software, car garage job card software, car workshop job card software, vehicle repair job card software, car service job card software, paperless garage job card, online garage job card software, cloud garage job card software, garage job card management software, garage job card audit log, job card edit history tracking, vehicle inward acknowledgement slip, customer complaint solution tracking, digital vehicle intake voucher, job card internal team chat, workshop team discussion @mention, job card activity timeline log, hide pricing for mechanics job card, staff privacy garage job card, assigned only technician job card app, mechanic price mask software, advance job card software, public estimate approval link garage, workshop quality check qc software, supplementary work request garage",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-job-card-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Digital Garage Job Card & Mechanic Time Tracking Software | GarageSaarthi",
    description:
      "Create digital job cards, organize repair work, and track live mechanic work & break hours with GarageSaarthi’s garage job card system.",
    url: "https://www.garagesaarthi.com/solutions/garage-job-card-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-garage-job-card-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Job Card Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Garage Job Card & Mechanic Time Tracking Software | GarageSaarthi",
    description:
      "Create digital job cards, organize repair work, and track live mechanic work & break hours with GarageSaarthi’s garage job card system.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-garage-job-card-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-job-card-software",
      name: "Garage Job Card & Mechanic Time Tracking Software | GarageSaarthi",
      description:
        "Create digital job cards, manage repair work orders, and track live mechanic labour & break hours with GarageSaarthi.",
      url: "https://www.garagesaarthi.com/solutions/garage-job-card-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-job-card-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-job-card-software#breadcrumb",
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
          name: "Garage Job Card Software",
          item: "https://www.garagesaarthi.com/solutions/garage-job-card-software/",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-job-card-software#software",
      "name": "Garage Job Card & Mechanic Time Tracking Software | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Create digital job cards, manage repair work orders and track live mechanic labour & break hours with GarageSaarthi. Built for car, bike and automotive workshops in India.",
      "url": "https://www.garagesaarthi.com/solutions/garage-job-card-software",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "7-day free trial available"
      }
    },

    {
          "@type": "FAQPage",
          "mainEntity": [
                {
                      "@type": "Question",
                      "name": "What is garage job card software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Garage job card software is a digital tool that replaces physical job sheets, cardboard registers, and paper checklists with organized digital repair orders. It tracks vehicle conditions, customer complaints, mechanic tasks, and parts used."
                      }
                },
                {
                      "@type": "Question",
                      "name": "What information can be added to a garage job card?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "You can log customer contact information, vehicle model/number, fuel level indicators, complaints, mechanic assignments, spare parts issued, labor service items, estimate values, and delivery dates."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can I create digital job cards with GarageSaarthi?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. You can generate digital job cards on-the-go from any laptop web browser or our mobile app (Android & iOS), then share a copy with the customer via WhatsApp."
                      }
                },
                {
                      "@type": "Question",
                      "name": "Can GarageSaarthi be used as workshop job card software?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes. GarageSaarthi is designed specifically to map standard workshop workflows for car, motorcycle, EV, and commercial auto service centers."
                      }
                },
                {
                      "@type": "Question",
                      "name": "How does Advance Job Card help prevent customer disputes and extra-work losses?",
                      "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Advance Job Card lets advisors mark pre-existing vehicle dents on an intake diagram, collect online customer approvals via a public estimate link (including mid-repair Supplementary Work Requests), and complete a Quality Check (QC) before vehicle delivery."
                      }
                }
          ]
    }
  ],
};

export default function GarageJobCardSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageJobCards />
    </>
  );
}
