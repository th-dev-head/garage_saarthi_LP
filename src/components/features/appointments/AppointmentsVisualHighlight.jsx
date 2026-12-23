import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import appointmentImg from "../../../assets/optimized/appointments/appointment-pickup-drop.webp";

export default function AppointmentsVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Booking & Doorstep Pickup"
      title="Coordinate Online Bookings, Drivers & Return Drops"
      description="View every scheduled service slot on one live calendar, assign pickup/drop drivers with Google Maps routes, and send instant WhatsApp confirmations."
      image={appointmentImg}
      alt="Garage appointment booking calendar and doorstep vehicle pickup-drop route tracking"
      highlights={[
        "Live slot calendar with instant conflict checks",
        "Doorstep pickup & drop driver dispatch",
        "Automated WhatsApp booking confirmations",
      ]}
    />
  );
}
