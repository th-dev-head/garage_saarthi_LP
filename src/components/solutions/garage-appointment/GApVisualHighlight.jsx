import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import appointmentImg from "../../../assets/optimized/appointments/appointment-pickup-drop.webp";

export default function GApVisualHighlight({ bgClass = "bg-white" }) {
  return (
    <FeatureVisualShowcase
      variant="tinted-card"
      bgClass={bgClass}
      badge="Fill Every Service Bay"
      title="Turn More Inquiries Into Booked Workshop Appointments"
      description="Give customers effortless scheduling and doorstep pickup-drop convenience—reduce missed calls, balance daily workshop load, and boost repeat bookings."
      image={appointmentImg}
      alt="Garage appointment software boosting workshop bookings with pickup and drop scheduling"
      highlights={[
        "Zero double-booked service bays",
        "Higher conversion with pickup-drop option",
        "Automatic reminder alerts cut no-shows",
        "One-click conversion from booking to job card",
      ]}
      ctaLabel="See Appointment UI Features"
      ctaHref="/features/appointments/"
    />
  );
}
