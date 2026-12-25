export const customerPortalFaqs = [
  {
    question: "How do customers log in to the GarageSaarthi Customer Portal?",
    answer:
      "Customers use passwordless 6-digit OTP authentication from the Customer Login (OTP) tab—sent via SMS in India and Email internationally. Garage Owner and Staff login stays separate with email and password.",
  },
  {
    question: "Can customers see internal workshop costs, notes, or staff salaries?",
    answer:
      "No. Customer Portal tokens are strictly isolated with role scoping, and customer-facing APIs strip vendor costs, purchase prices, internal mechanic notes, staff data, and admin endpoints automatically.",
  },
  {
    question: "What happens if a vehicle is registered under a different phone number?",
    answer:
      "Customers can use the secure Vehicle Claim flow using the registration number. A masked-phone OTP verifies ownership before linking that vehicle into their account.",
  },
  {
    question: "Which vehicle documents can customers store in the Document Vault?",
    answer:
      "Vehicle owners can upload RC, Insurance, PUC, Warranty, and other documents (JPEG, PNG, WEBP, or PDF) and view valid, expiring within 30 days, and expired alerts on their dashboard.",
  },
  {
    question: "Can garage owners control online booking slots and pickup/drop?",
    answer:
      "Yes. From Online Booking settings (/settings/online-booking), owners manage portal visibility, GPS coordinates, pickup/drop availability, working hours, slot duration, and max bookings per slot.",
  },
  {
    question: "Do Customer Portal bookings appear in the existing Appointments screen?",
    answer:
      "Yes. Customer Portal bookings auto-mirror into the existing Appointments Calendar and List View, and workshops can convert confirmed requests straight into prefilled Job Cards in one click.",
  },
];
