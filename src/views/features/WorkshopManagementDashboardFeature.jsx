import PageLayout from "@/src/components/common/PageLayout";
import React from "react";
import WMDHero from "../../components/features/workshop-management-dashboard/WMDHero";
import VideoEmbedSection from "@/src/components/common/VideoEmbedSection";
import { getVideosBySlugs } from "@/src/data/videosData";
import WMDDefinition from "../../components/features/workshop-management-dashboard/WMDDefinition";
import WMDProblem from "../../components/features/workshop-management-dashboard/WMDProblem";
import WMDCoreCapabilities from "../../components/features/workshop-management-dashboard/WMDCoreCapabilities";
import WMDVisualHighlight from "../../components/features/workshop-management-dashboard/WMDVisualHighlight";
import WMDKPIAnalytics from "../../components/features/workshop-management-dashboard/WMDKPIAnalytics";
import WMDWorkflow from "../../components/features/workshop-management-dashboard/WMDWorkflow";
import WMDBusinessTypes from "../../components/features/workshop-management-dashboard/WMDBusinessTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import WMDFAQ from "../../components/features/workshop-management-dashboard/WMDFAQ";
import WMDFinalCTA from "../../components/features/workshop-management-dashboard/WMDFinalCTA";

export default function WorkshopManagementDashboardFeature() {
  const dashboardVideos = getVideosBySlugs(["dashboard-explained"]);

  return (
    <PageLayout>
      <WMDHero />
      <VideoEmbedSection
        videos={dashboardVideos}
        badge="Dashboard Walkthrough"
        heading="Watch the Dashboard Overview Tutorial"
        subheading="Learn how to track live job cards, revenue collections, staff attendance, and spare parts stock in English or Hindi."
        bgClass="bg-slate-50"
      />
      <WMDDefinition />
      <WMDProblem />
      <WMDCoreCapabilities />
      <WMDVisualHighlight bgClass="bg-slate-50" />
      <WMDKPIAnalytics bgClass="bg-white" />
      <WMDWorkflow bgClass="bg-slate-50" />
      <WMDBusinessTypes />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <WMDFAQ />
      <WMDFinalCTA />
    </PageLayout>
  );
}
