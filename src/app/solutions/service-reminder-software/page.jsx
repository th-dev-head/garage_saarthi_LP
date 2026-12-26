import ServiceReminderSoftware from "@/src/views/solutions/ServiceReminderSoftware";

export const metadata = {
  title: "Service Reminder Software & Follow-Ups | GarageSaarthi",
  description:
    "Service reminder software for auto repair shops & garages. Track due dates, follow-up notes & recurring service schedules. Start a 7-day free trial.",
  keywords:
    "service reminder software, vehicle service reminder software, car service reminder software, garage service reminder software, workshop service reminder software, service reminder system, WhatsApp service reminder software, service reminder app, automated service reminder software, customer reminder software, sent service reminder history, workshop reminder dispatch log, automated whatsapp reminder history",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/service-reminder-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Service Reminder Software for Garages | GarageSaarthi",
    description:
      "Track upcoming vehicle services, manage customer follow-ups and send WhatsApp service reminders with GarageSaarthi.",
    url: "https://www.garagesaarthi.com/solutions/service-reminder-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-service-reminder-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Service Reminder Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Reminder Software for Garages | GarageSaarthi",
    description:
      "Track upcoming vehicle services, manage customer follow-ups and send WhatsApp service reminders with GarageSaarthi.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-service-reminder-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/service-reminder-software",
      name: "Service Reminder Software for Garages | GarageSaarthi",
      description:
        "Automate vehicle service reminders and customer follow-ups with GarageSaarthi service reminder software. Send WhatsApp reminders and track due services.",
      url: "https://www.garagesaarthi.com/solutions/service-reminder-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/service-reminder-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/service-reminder-software#breadcrumb",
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
          name: "Service Reminder Software",
          item: "https://www.garagesaarthi.com/solutions/service-reminder-software/",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/service-reminder-software#software",
      "name": "Service Reminder Software for Garages | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Automate vehicle service reminders and customer follow-ups with GarageSaarthi service reminder software. Send WhatsApp reminders and track due services.",
      "url": "https://www.garagesaarthi.com/solutions/service-reminder-software",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "7-day free trial available"
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is service reminder software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Service reminder software is a digital tool built to help automotive garages, workshops, and service centers organize vehicle maintenance timelines and track upcoming customer service due dates.",
          },
        },
        {
          "@type": "Question",
          name: "How does GarageSaarthi track vehicle service reminders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GarageSaarthi tracks reminders through its dedicated Service Alerts module. When a job card is billed or a vehicle record is registered, you can log service intervals which are automatically added to the due calendar.",
          },
        },
        {
          "@type": "Question",
          name: "Can garages send WhatsApp service reminders with GarageSaarthi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. GarageSaarthi supports customer follow-up actions by providing template messaging structures that you can approve and send directly over WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "Is GarageSaarthi suitable for bike workshop service reminders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, the system is fully optimized for motorcycle service centers, independent bike garages, and multi-brand service outlets.",
          },
        },
        {
          "@type": "Question",
          name: "How can repair shops track service reminder follow-ups with software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Service advisors view upcoming due dates on the Service Alerts dashboard, log call back notes, update response statuses, and schedule follow-up dates—with direct access to WhatsApp templates in Service Reminders.",
          },
        },
        {
          "@type": "Question",
          name: "How does GarageSaarthi remind customers about upcoming service due dates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inside any Job Card, staff can set a Next Service Date (such as 3 or 6 months) with the due KM recorded. Upcoming due vehicles appear in Service Alerts so staff can send a 1-click WhatsApp reminder.",
          },
        },
      ],
    },
  ],
};

export default function ServiceReminderSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceReminderSoftware />
    </>
  );
}
