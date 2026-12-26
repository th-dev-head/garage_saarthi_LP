import ServiceRemindersFeature from "@/src/views/features/ServiceRemindersFeature";

export const metadata = {
  title: "WhatsApp Service Updates & Notifications | GarageSaarthi",
  description:
    "Send WhatsApp service reminders and car repair status updates to customers. Built for car and bike garages. Start your 7-day free trial.",
  keywords:
    "garage service reminder software, vehicle service reminder software, automated service reminders, car service due alerts, bike service reminder software, workshop service reminders, WhatsApp service reminders India, customer retention software for garages, vehicle maintenance alerts, sent service reminder history, workshop reminder audit log, whatsapp reminder dispatch history, automated cron reminder tracking, insurance puc expiry reminder history, garage insurance renewal follow up, puc expiry tracker software, workshop customer follow up log",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/service-reminders/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Automated Garage Service Reminders & WhatsApp Alerts | GarageSaarthi",
    description:
      "Send WhatsApp service reminders and car repair status updates to customers. Built for car and bike garages. Start your 7-day free trial.",
    url: "https://www.garagesaarthi.com/features/service-reminders/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-service-reminders-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Automated Service Reminders Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Automated Garage Service Reminders & WhatsApp Alerts | GarageSaarthi",
    description:
      "Send WhatsApp service reminders and car repair status updates to customers. Built for car and bike garages. Start your 7-day free trial.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-service-reminders-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/service-reminders",
      "name": "Automated Garage Service Reminders & WhatsApp Alerts | GarageSaarthi",
      "description": "Send WhatsApp service reminders and car repair status updates to customers. Built for car and bike garages. Start your 7-day free trial.",
      "url": "https://www.garagesaarthi.com/features/service-reminders",
      "isPartOf": { "@id": "https://www.garagesaarthi.com/#website" }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/features/service-reminders#software",
      "name": "Automated Garage Service Reminders & WhatsApp Alerts | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Send WhatsApp service reminders and car repair status updates to customers. Built for car and bike garages. Start your 7-day free trial.",
      "url": "https://www.garagesaarthi.com/features/service-reminders",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "7-day free trial available"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/service-reminders#breadcrumb",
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
          name: "Service Reminders",
          item: "https://www.garagesaarthi.com/features/service-reminders/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does GarageSaarthi calculate service due dates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Set a Next Service Date (such as 3 or 6 months) with the due KM recorded inside any Job Card. GarageSaarthi can send a WhatsApp reminder automatically on the service due date, and staff can also send one in 1 click. Requires WhatsApp templates to be enabled and sufficient wallet credits.",
          },
        },
        {
          "@type": "Question",
          name: "How does the Insurance & PUC Expiry Follow-up tracker work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GarageSaarthi monitors insurance policies and PUC certificate expiry countdowns in a unified dashboard. Service advisors can log call discussion notes, select customer interest status (Interested, Call Back, Renewed), schedule callback dates, view discussion history, and trigger 1-click WhatsApp alerts.",
          },
        },
        {
          "@type": "Question",
          name: "Can I customize the WhatsApp message sent to customers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! You can customize message text templates, include vehicle and due details, and attach your garage contact information before sending in one click.",
          },
        },
        {
          "@type": "Question",
          name: "Can workshops send WhatsApp service reminder messages for both cars and two-wheelers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. GarageSaarthi supports both automatic due-date WhatsApp reminders and 1-click staff reminders for car and bike workshops (requires WhatsApp templates to be enabled and sufficient wallet credits). Explore Service Reminder Software for the full workshop overview.",
          },
        },
      ],
    },
  ],
};

export default function ServiceRemindersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceRemindersFeature />
    </>
  );
}
