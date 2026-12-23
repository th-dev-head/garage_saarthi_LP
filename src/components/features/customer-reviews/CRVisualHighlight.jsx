import React from "react";
import FeatureVisualShowcase from "../../common/FeatureVisualShowcase";
import reviewsImg from "../../../assets/optimized/customer-reviews/google-reviews-shield.webp";

export default function CRVisualHighlight({ bgClass = "bg-slate-50" }) {
  return (
    <FeatureVisualShowcase
      variant="split-right"
      bgClass={bgClass}
      badge="Reputation & Feedback Shield"
      title="Earn More 5-Star Google Reviews & Catch Issues Privately"
      description="Collect custom ratings for service quality, staff behavior, and turnaround time—route happy customers to Google Reviews while handling low ratings privately."
      image={reviewsImg}
      alt="Garage customer ratings, 5-star Google review links, and private feedback shield"
      highlights={[
        "Auto-route 5-star customers to Google Reviews",
        "Private feedback shield resolves issues fast",
        "Track ratings by advisor & repair category",
      ]}
    />
  );
}
