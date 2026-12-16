import AppointmentsFeature from "@/src/views/features/AppointmentsFeature";

export const metadata = {
  title: "Workshop Appointment & Pickup-Drop Software | GarageSaarthi",
  description:
    "Smart appointment scheduling and doorstep vehicle pickup & drop software for auto garages and workshops in India. Google Maps driver navigation, WhatsApp alerts & 1-click job cards.",
  keywords:
    "garage appointment booking software, workshop pickup and drop software, vehicle doorstep pickup app, mechanic booking system, auto service scheduling software India, garage calendar booking, doorstep car repair pickup driver tracking, workshop time slot booking app, garage customer booking software, auto repair pickup delivery software",
  alternates: {
    canonical: "https://www.garagesaarthi.com/features/appointments/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Workshop Appointments & Doorstep Pickup-Drop Software | GarageSaarthi",
    description:
      "Schedule service appointments, manage doorstep vehicle pickup & drop, dispatch drivers with Google Maps navigation, and convert bookings to job cards in 1-click.",
    url: "https://www.garagesaarthi.com/features/appointments/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Workshop Appointment & Pickup-Drop Management Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Workshop Appointments & Doorstep Pickup-Drop Software | GarageSaarthi",
    description:
      "Schedule service appointments, manage doorstep vehicle pickup & drop, and dispatch drivers with Google Maps navigation.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/features/appointments",
      "name": "Workshop Appointment & Doorstep Pickup-Drop Software | GarageSaarthi",
      "description":
        "Smart appointment scheduling and doorstep vehicle pickup & drop software for auto garages and workshops in India. Google Maps driver navigation, WhatsApp alerts & 1-click job cards.",
      "url": "https://www.garagesaarthi.com/features/appointments",
      "isPartOf": { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/features/appointments#software",
      "name": "GarageSaarthi Appointments & Pickup-Drop Management Software",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description":
        "Smart appointment scheduling and doorstep vehicle pickup & drop software for auto garages and workshops in India.",
      "url": "https://www.garagesaarthi.com/features/appointments",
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
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/features/appointments#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Features",
          item: "https://www.garagesaarthi.com/features",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Appointments & Pickup-Drop",
          item: "https://www.garagesaarthi.com/features/appointments",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does GarageSaarthi appointment booking work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GarageSaarthi gives workshops an interactive calendar to book and schedule customer vehicle services. You can assign time slots, select service types, note complaints, and manage doorstep vehicle pickup & drop details in under a minute.",
          },
        },
        {
          "@type": "Question",
          name: "How does the Doorstep Pickup & Drop feature work for drivers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "When a pickup or drop is scheduled, you can enter the customer's doorstep address. GarageSaarthi provides a direct Google Maps navigation link that the assigned driver can open on their phone for turn-by-turn navigation.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert an appointment directly into a job card?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! When the vehicle arrives at your garage, simply click 'Convert to Job Card'. All customer, vehicle, and complaint details are instantly transferred without double data entry.",
          },
        },
        {
          "@type": "Question",
          name: "Are customers notified via WhatsApp when an appointment is booked?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! GarageSaarthi automatically sends a WhatsApp confirmation message to the customer with the date, time slot, service requested, and assigned driver details.",
          },
        },
      ],
    },
  ],
};

export default function AppointmentsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppointmentsFeature />
    </>
  );
}
