import GarageInventorySoftware from "@/src/views/solutions/GarageInventorySoftware";

export const metadata = {
  title: "Garage Inventory & Parts Stock Software | GarageSaarthi",
  description:
    "Track garage spare parts, godown stock, barcode items & low-stock alerts in real time. Prevent dead stock & parts leakage. Start your 7-day free trial today.",
  keywords:
    "Garage Inventory Software, Workshop Inventory Software, Godown Stock Management Software, Warehouse Stock Transfer Software, Auto Parts Inventory Software, Spare Parts Inventory Software, Spare Parts Management Software, Garage Stock Management Software, Workshop Stock Management Software, Automotive Inventory Software, Auto Workshop Inventory Software, Automobile Inventory Management Software, Garage Spare Parts Management System, Spare Parts Stock Management Software, Vehicle Spare Parts Inventory Software, Mechanic Inventory Management Software, Car Workshop Inventory Software, Bike Workshop Inventory Software, Garage Inventory Management System, Workshop Inventory Management System, Garage Spare Parts Software, Auto Spare Parts Management Software, Warehouse Storage Location Software, Spare Parts Rack Bin Management, Auto Parts Shelf Tracker",
  alternates: {
    canonical: "https://www.garagesaarthi.com/solutions/garage-inventory-software/",
  },
  robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
  openGraph: {
    type: "website",
    title: "Garage Inventory & Godown Stock Management Software | GarageSaarthi",
    description:
      "Manage garage stock, godown warehouse inventory, and workshop spare parts with GarageSaarthi. Keep your automotive inventory organized from one platform.",
    url: "https://www.garagesaarthi.com/solutions/garage-inventory-software/",
    siteName: "GarageSaarthi",
    images: [
      {
        url: "https://www.garagesaarthi.com/garagesaarthi-garage-inventory-software.webp",
        width: 1200,
        height: 630,
        alt: "GarageSaarthi Garage Inventory Software Dashboard",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Inventory & Godown Stock Management Software | GarageSaarthi",
    description:
      "Manage garage stock, godown warehouse inventory, and workshop spare parts with GarageSaarthi. Keep your automotive inventory organized from one platform.",
    images: ["https://www.garagesaarthi.com/garagesaarthi-garage-inventory-software.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.garagesaarthi.com/solutions/garage-inventory-software",
      name: "Garage Inventory & Godown Stock Management Software | GarageSaarthi",
      description:
        "Manage spare parts, godown warehouse stock, and automotive inventory with GarageSaarthi garage inventory software.",
      url: "https://www.garagesaarthi.com/solutions/garage-inventory-software/",
      isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      breadcrumb: {
        "@id": "https://www.garagesaarthi.com/solutions/garage-inventory-software#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.garagesaarthi.com/solutions/garage-inventory-software#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.garagesaarthi.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.garagesaarthi.com/solutions/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Garage Inventory Software",
          item: "https://www.garagesaarthi.com/solutions/garage-inventory-software/",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.garagesaarthi.com/solutions/garage-inventory-software#software",
      "name": "Garage Inventory & Godown Stock Management Software | GarageSaarthi",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web, Android",
      "description": "Manage spare parts, godown warehouse stock, and automotive inventory with GarageSaarthi garage inventory software. Track your garage inventory from one platform.",
      "url": "https://www.garagesaarthi.com/solutions/garage-inventory-software",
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
          name: "What is garage inventory software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Garage inventory software helps workshops organize and manage spare parts and stock records digitally. It eliminates reliance on manual books or scattered spreadsheets and integrates stock movements directly with job cards, counter sales, and customer invoices.",
          },
        },
        {
          "@type": "Question",
          name: "How does GarageSaarthi help manage spare parts inventory?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GarageSaarthi allows you to build a structured digital catalog of spare parts with pricing, rack locations, and vendor info. The system updates stock levels automatically whenever a part is consumed on a job card or sold through counter sales.",
          },
        },
        {
          "@type": "Question",
          name: "Can I generate barcodes and print thermal stickers for spare parts in GarageSaarthi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! GarageSaarthi automatically generates Code-128 vector barcodes for spare parts. You can print 50x25mm and 50x38mm thermal label stickers or 30-label A4 sheets for storage bins and boxes with 1 click.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use physical USB / Bluetooth barcode scanner guns?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! GarageSaarthi supports standard USB and wireless 2.4GHz / Bluetooth barcode scanner guns with rapid scan detection, as well as live mobile camera scanning.",
          },
        },
        {
          "@type": "Question",
          name: "Does GarageSaarthi work as a workshop stock management system for parts tracking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Track spare parts across Shop and Godown locations, monitor low-stock alerts, scan barcodes, and deduct parts automatically on job cards and counter sales. Explore Inventory Management for UI details.",
          },
        },
      ],
    },
  ],
};

export default function GarageInventorySoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GarageInventorySoftware />
    </>
  );
}
