import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import JCMHero from "../../components/features/job-card-management/JCMHero";
import JCMDefinition from "../../components/features/job-card-management/JCMDefinition";
import JCMPaperVsDigital from "../../components/features/job-card-management/JCMPaperVsDigital";
import JCMCoreCapabilities from "../../components/features/job-card-management/JCMCoreCapabilities";
import JCMDetails from "../../components/features/job-card-management/JCMDetails";
import JCMVisualHighlight from "../../components/features/job-card-management/JCMVisualHighlight";
import JCMMechanicClocking from "../../components/features/job-card-management/JCMMechanicClocking";
import JCMStaffPrivacy from "../../components/features/job-card-management/JCMStaffPrivacy";
import JCMResolutionAudit from "../../components/features/job-card-management/JCMResolutionAudit";
import JCMTeamChatActivity from "../../components/features/job-card-management/JCMTeamChatActivity";
import JCMWorkflow from "../../components/features/job-card-management/JCMWorkflow";
import JCMWorkshopTypes from "../../components/features/job-card-management/JCMWorkshopTypes";
import JCMWorkshopOperations from "../../components/features/job-card-management/JCMWorkshopOperations";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import JCMFAQ from "../../components/features/job-card-management/JCMFAQ";
import JCMFinalCTA from "../../components/features/job-card-management/JCMFinalCTA";

export default function JobCardManagementFeature() {
  return (
    <PageLayout>
      <JCMHero />
      <JCMDefinition />
      <JCMPaperVsDigital />
      <JCMCoreCapabilities />
      <JCMDetails />
      <JCMVisualHighlight bgClass="bg-white" />
      <JCMMechanicClocking />
      <JCMStaffPrivacy bgClass="bg-slate-50" />
      <JCMResolutionAudit bgClass="bg-white" />
      <JCMTeamChatActivity bgClass="bg-slate-50" />
      <JCMWorkflow bgClass="bg-white" />
      <JCMWorkshopTypes bgClass="bg-slate-50" />
      <JCMWorkshopOperations bgClass="bg-white" />
      <CloudAccessCommon bgClass="bg-slate-50" />
      <TestimonialsGrid bgClass="bg-white" />
      <JCMFAQ className="bg-slate-50" />
      <JCMFinalCTA bgClass="bg-white" />
    </PageLayout>
  );
}
