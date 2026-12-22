"use client";

import React from "react";
import VideoEmbedSection from "@/src/components/common/VideoEmbedSection";
import { getVideosBySlugs } from "@/src/data/videosData";

const DemoVideoSection = ({ bgClass = "bg-slate-50" }) => {
  const videos = getVideosBySlugs(["dashboard-explained"]);

  return (
    <VideoEmbedSection
      videos={videos}
      badge="Dashboard Overview"
      heading="See GarageSaarthi Dashboard in Action"
      subheading="Watch a complete walkthrough of live job cards, daily revenue, pending dues, spare parts stock, and staff tracking — available in English and Hindi."
      bgClass={bgClass}
    />
  );
};

export default DemoVideoSection;
