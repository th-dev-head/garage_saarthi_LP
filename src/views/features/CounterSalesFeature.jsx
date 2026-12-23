import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import CSHero from "../../components/features/counter-sales/CSHero";
import CSDefinition from "../../components/features/counter-sales/CSDefinition";
import CSPaperVsDigital from "../../components/features/counter-sales/CSPaperVsDigital";
import CSCoreCapabilities from "../../components/features/counter-sales/CSCoreCapabilities";
import CSWorkflow from "../../components/features/counter-sales/CSWorkflow";
import CSWorkshopTypes from "../../components/features/counter-sales/CSWorkshopTypes";
import CSVisualHighlight from "../../components/features/counter-sales/CSVisualHighlight";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import CSFAQ from "../../components/features/counter-sales/CSFAQ";
import CSFinalCTA from "../../components/features/counter-sales/CSFinalCTA";

export default function CounterSalesFeature() {
  return (
    <PageLayout>
      <CSHero />
      <CSDefinition />
      <CSPaperVsDigital />
      <CSCoreCapabilities />
      <CSWorkflow />
      <CSWorkshopTypes />
      <CSVisualHighlight bgClass="bg-slate-50" />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <CSFAQ />
      <CSFinalCTA />
    </PageLayout>
  );
}
