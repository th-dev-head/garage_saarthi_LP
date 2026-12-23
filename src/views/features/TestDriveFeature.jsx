import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import TDHero from "../../components/features/test-drive/TDHero";
import TDDefinition from "../../components/features/test-drive/TDDefinition";
import TDPaperVsDigital from "../../components/features/test-drive/TDPaperVsDigital";
import TDCoreCapabilities from "../../components/features/test-drive/TDCoreCapabilities";
import TDVisualHighlight from "../../components/features/test-drive/TDVisualHighlight";
import TDWorkflow from "../../components/features/test-drive/TDWorkflow";
import TDInteractiveDemo from "../../components/features/test-drive/TDInteractiveDemo";
import TDWorkshopTypes from "../../components/features/test-drive/TDWorkshopTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import TDFAQ from "../../components/features/test-drive/TDFAQ";
import TDFinalCTA from "../../components/features/test-drive/TDFinalCTA";

export default function TestDriveFeature() {
  return (
    <PageLayout>
      <TDHero />
      <TDDefinition />
      <TDPaperVsDigital />
      <TDCoreCapabilities />
      <TDVisualHighlight bgClass="bg-slate-50" />
      <TDWorkflow bgClass="bg-white" />
      <TDInteractiveDemo bgClass="bg-slate-50" />
      <TDWorkshopTypes bgClass="bg-white" />
      <CloudAccessCommon bgClass="bg-slate-50" />
      <TestimonialsGrid bgClass="bg-white" />
      <TDFAQ className="bg-slate-50" />
      <TDFinalCTA />
    </PageLayout>
  );
}
