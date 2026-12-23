import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import HistHero from "../../components/features/service-history/HistHero";
import HistDefinition from "../../components/features/service-history/HistDefinition";
import HistPaperVsDigital from "../../components/features/service-history/HistPaperVsDigital";
import HistCoreCapabilities from "../../components/features/service-history/HistCoreCapabilities";
import HistVisualHighlight from "../../components/features/service-history/HistVisualHighlight";
import HistWorkflow from "../../components/features/service-history/HistWorkflow";
import HistAccessRecords from "../../components/features/service-history/HistAccessRecords";
import HistServiceAlerts from "../../components/features/service-history/HistServiceAlerts";
import HistWorkshopTypes from "../../components/features/service-history/HistWorkshopTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import HistFAQ from "../../components/features/service-history/HistFAQ";
import HistFinalCTA from "../../components/features/service-history/HistFinalCTA";

export default function VehicleServiceHistoryFeature() {
  return (
    <PageLayout>
      <HistHero />
      <HistDefinition />
      <HistPaperVsDigital />
      <HistCoreCapabilities />
      <HistVisualHighlight bgClass="bg-slate-50" />
      <HistWorkflow bgClass="bg-white" />
      <HistAccessRecords bgClass="bg-slate-50" />
      <HistServiceAlerts bgClass="bg-white" />
      <HistWorkshopTypes bgClass="bg-slate-50" />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <HistFAQ />
      <HistFinalCTA />
    </PageLayout>
  );
}
