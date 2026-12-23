import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import IHero from "../../components/features/inventory/IHero";
import IVisualHighlight from "../../components/features/inventory/IVisualHighlight";
import IDefinition from "../../components/features/inventory/IDefinition";
import IPaperVsDigital from "../../components/features/inventory/IPaperVsDigital";
import ICoreCapabilities from "../../components/features/inventory/ICoreCapabilities";
import ILocationManagement from "../../components/features/inventory/ILocationManagement";
import IBarcodeManagement from "../../components/features/inventory/IBarcodeManagement";
import IGodownTransfers from "../../components/features/inventory/IGodownTransfers";
import IUsageTracking from "../../components/features/inventory/IUsageTracking";
import ISpareParts from "../../components/features/inventory/ISpareParts";
import IWorkflow from "../../components/features/inventory/IWorkflow";
import IWorkshopTypes from "../../components/features/inventory/IWorkshopTypes";
import CloudAccessCommon from "../../components/common/CloudAccessCommon";
import TestimonialsGrid from "../../components/common/TestimonialsGrid";
import IFAQ from "../../components/features/inventory/IFAQ";
import IFinalCTA from "../../components/features/inventory/IFinalCTA";

export default function InventoryManagementFeature() {
  return (
    <PageLayout>
      <IHero />
      <IDefinition />
      <IPaperVsDigital />
      <ICoreCapabilities />
      <ILocationManagement />
      <IBarcodeManagement />
      <IVisualHighlight bgClass="bg-slate-50" />
      <IGodownTransfers />
      <IUsageTracking />
      <ISpareParts />
      <IWorkflow />
      <IWorkshopTypes />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <IFAQ className="bg-white" />
      <IFinalCTA />
    </PageLayout>
  );
}
