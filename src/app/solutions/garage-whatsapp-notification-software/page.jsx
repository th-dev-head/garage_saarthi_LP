import GarageWhatsAppNotificationSoftware from "@/src/views/solutions/GarageWhatsAppNotificationSoftware";

export const metadata = {
  title: "WhatsApp Garage Software – Repair Status Updates | Free Demo",
  description:
    "Send automated vehicle repair status updates, job card alerts, GST invoice PDFs & service reminders on WhatsApp directly from your workshop. Try free for 7 days.",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage WhatsApp Notification Software | GarageSaarthi",
    description:
      "Manage service reminders, customer notifications and garage follow-ups with GarageSaarthi's WhatsApp notification system.",
    url: "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-garage-whatsapp-notification-software-og.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage WhatsApp Notification Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage WhatsApp Notification Software | GarageSaarthi",
    description:
      "Manage service reminders, customer notifications and garage follow-ups with GarageSaarthi's WhatsApp notification system.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-garage-whatsapp-notification-software-og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software",
      name: "Garage WhatsApp Notification Software | GarageSaarthi",
      description:
        "Send WhatsApp service reminders, service due alerts and customer notifications with GarageSaarthi. Automate garage follow-ups and stay connected with customers.",
      url: "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.garagesaarthi.com/solutions",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Garage WhatsApp Notification Software",
          item: "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software#software",
      "name": "Garage WhatsApp Notification Software | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Send WhatsApp service reminders, service due alerts and customer notifications with GarageSaarthi. Automate garage follow-ups and stay connected with customers.",
      "url": "https://www.garagesaarthi.com/solutions/garage-whatsapp-notification-software",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "7-day free trial available"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "1250",
        "bestRating": "5",
        "worstRating": "1"
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is garage WhatsApp notification software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Garage WhatsApp notification software is a digital tool built to help automotive workshops, car garages, and bike repair centers log customer maintenance schedules and send periodic service reminders, updates, and follow-ups through WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "Can GarageSaarthi send WhatsApp service reminders to customers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. GarageSaarthi lets you track upcoming service due dates based on previous repair records and trigger pre-configured WhatsApp alerts to customers directly from the service reminder panel.",
          },
        },
        {
          "@type": "Question",
          name: "How do WhatsApp service reminders work in GarageSaarthi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "First, customer and vehicle details are logged and periodic maintenance dates are set. When an alert becomes due, advisors select a message template and click send to deliver the notification to the customer's WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "Can car and bike workshops use GarageSaarthi for customer follow-ups?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The software is designed for multi-brand car workshops and bike garages in India to manage repair follow-ups, denting quotes, and periodic service reminders.",
          },
        },
      ],
    },
  ],
};

export default function GarageWhatsAppNotificationSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageWhatsAppNotificationSoftware />
    </>
  );
}
