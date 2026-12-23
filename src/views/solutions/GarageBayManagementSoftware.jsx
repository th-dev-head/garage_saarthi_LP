import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import GBMSHero from "../../components/solutions/garage-bay-management/GBMSHero";
import GBMSProblemROI from "../../components/solutions/garage-bay-management/GBMSProblemROI";
import GBMSWorkflow from "../../components/solutions/garage-bay-management/GBMSWorkflow";
import GBMSVisualHighlight from "../../components/solutions/garage-bay-management/GBMSVisualHighlight";
import GBMSWorkshopTypes from "../../components/solutions/garage-bay-management/GBMSWorkshopTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import GBMSFAQ from "../../components/solutions/garage-bay-management/GBMSFAQ";
import GBMSFinalCTA from "../../components/solutions/garage-bay-management/GBMSFinalCTA";

export default function GarageBayManagementSoftware() {
  return (
    <PageLayout>
      <GBMSHero />
      <GBMSProblemROI />
      <GBMSWorkflow />
      <GBMSWorkshopTypes />
      <GBMSVisualHighlight bgClass="bg-slate-50" />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <GBMSFAQ />
      <GBMSFinalCTA />
    </PageLayout>
  );
}
