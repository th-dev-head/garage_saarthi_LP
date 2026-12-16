import GarageAppointmentSoftware from "@/src/views/solutions/GarageAppointmentSoftware";

export const metadata = {
  title: "Garage Appointment & Pickup-Drop Software | GarageSaarthi",
  description:
    "Garage appointment software for service slot scheduling, doorstep pickup & drop, driver Google Maps navigation & WhatsApp confirmations in India. Free 7-day trial.",
  keywords:
    "garage appointment software, workshop booking system, car service pickup drop software, auto repair appointment booking app, garage appointment scheduling India, mechanic pickup and drop app, doorstep vehicle repair booking, workshop calendar management software, car garage booking software, online garage appointment system",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-appointment-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Appointment & Doorstep Pickup-Drop Software | GarageSaarthi",
    description:
      "Manage customer service appointments, dispatch drivers with 1-click Google Maps links, and convert bookings into job cards in 1-click.",
    url: "https://www.garagesaarthi.com/solutions/garage-appointment-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garage.png",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Appointment & Pickup-Drop Software",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Appointment & Doorstep Pickup-Drop Software | GarageSaarthi",
    description:
      "Manage customer service appointments, dispatch drivers with 1-click Google Maps links, and convert bookings into job cards in 1-click.",
    images: ["https://www.garagesaarthi.com/garage.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-appointment-software",
      "name": "Garage Appointment & Pickup-Drop Software | GarageSaarthi",
      "description":
        "End-to-end appointment scheduling, doorstep vehicle pickup & delivery logistics, and driver Google Maps navigation software for auto workshops & car garages in India.",
      "url": "https://www.garagesaarthi.com/solutions/garage-appointment-software",
      "isPartOf": { "@id": "https://www.garagesaarthi.com/#website" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-appointment-software#software",
      "name": "GarageSaarthi Appointment & Doorstep Pickup-Drop Software",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description":
        "End-to-end appointment scheduling, doorstep vehicle pickup & delivery logistics, and driver Google Maps navigation software for auto workshops & car garages in India.",
      "url": "https://www.garagesaarthi.com/solutions/garage-appointment-software",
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
      "@id": "https://www.garagesaarthi.com/solutions/garage-appointment-software#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.garagesaarthi.com/solutions",
        },
        { "@type": "ListItem", position: 3, name: "Garage Appointment Software", item: "https://www.garagesaarthi.com/solutions/garage-appointment-software" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is GarageSaarthi Appointment & Pickup-Drop Software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is a specialized solution designed for Indian automotive garages to schedule service appointments, manage doorstep vehicle collections and returns, dispatch drivers with Google Maps navigation, and convert bookings into job cards in 1-click.",
          },
        },
        {
          "@type": "Question",
          name: "How does driver navigation work for doorstep vehicle pickups?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "When recording a pickup address, GarageSaarthi automatically generates a direct Google Maps link. The assigned driver can tap the link on their mobile to get live, turn-by-turn driving directions to the customer's exact location.",
          },
        },
        {
          "@type": "Question",
          name: "Does the system automatically notify customers on WhatsApp?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! When a booking is created or updated, GarageSaarthi automatically sends a WhatsApp confirmation message with the date, time slot, and assigned driver details.",
          },
        },
        {
          "@type": "Question",
          name: "Can appointments be converted to job cards without retyping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. When the vehicle arrives at the workshop, click 'Convert to Job Card' to instantly transfer all customer, vehicle, and complaint details into an active digital repair order.",
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageAppointmentSoftware />
    </>
  );
}
