import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import CRMHero from "../../components/features/crm/CRMHero";
import CRMDefinition from "../../components/features/crm/CRMDefinition";
import CRMPaperVsDigital from "../../components/features/crm/CRMPaperVsDigital";
import CRMCoreCapabilities from "../../components/features/crm/CRMCoreCapabilities";
import CRMVisualHighlight from "../../components/features/crm/CRMVisualHighlight";
import CRMWorkflow from "../../components/features/crm/CRMWorkflow";
import CRMRetention from "../../components/features/crm/CRMRetention";
import CRMWorkshopTypes from "../../components/features/crm/CRMWorkshopTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import CRMFAQ from "../../components/features/crm/CRMFAQ";
import CRMFinalCTA from "../../components/features/crm/CRMFinalCTA";

export default function CRMLeadManagementFeature() {
  return (
    <PageLayout>
      <CRMHero />
      <CRMDefinition />
      <CRMPaperVsDigital />
      <CRMCoreCapabilities />
      <CRMVisualHighlight bgClass="bg-slate-50" />
      <CRMWorkflow bgClass="bg-white" />
      <CRMRetention bgClass="bg-slate-50" />
      <CRMWorkshopTypes bgClass="bg-white" />
      <CloudAccessCommon bgClass="bg-slate-50" />
      <TestimonialsGrid bgClass="bg-white" />
      <CRMFAQ className="bg-slate-50" />
      <CRMFinalCTA />
    </PageLayout>
  );
}
