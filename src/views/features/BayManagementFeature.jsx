import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import BayHero from "../../components/features/bay-management/BayHero";
import BayDefinition from "../../components/features/bay-management/BayDefinition";
import BayCapabilities from "../../components/features/bay-management/BayCapabilities";
import BayStatusAndTypes from "../../components/features/bay-management/BayStatusAndTypes";
import BayVisualHighlight from "../../components/features/bay-management/BayVisualHighlight";
import BayComparisonAndIntegrations from "../../components/features/bay-management/BayComparisonAndIntegrations";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import BayFAQ from "../../components/features/bay-management/BayFAQ";
import BayFinalCTA from "../../components/features/bay-management/BayFinalCTA";

export default function BayManagementFeature() {
  return (
    <PageLayout>
      <BayHero />
      <BayDefinition />
      <BayCapabilities />
      <BayStatusAndTypes />
      <BayVisualHighlight bgClass="bg-slate-50" />
      <BayComparisonAndIntegrations />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <BayFAQ />
      <BayFinalCTA />
    </PageLayout>
  );
}
