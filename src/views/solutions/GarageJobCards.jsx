import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import GJCHero from "../../components/solutions/garage-job-cards/GJCHero";
import GJCDefinition from "../../components/solutions/garage-job-cards/GJCDefinition";
import GJCWorkflow from "../../components/solutions/garage-job-cards/GJCWorkflow";
import GJCPaperVsDigital from "../../components/solutions/garage-job-cards/GJCPaperVsDigital";
import GJCWorkOrders from "../../components/solutions/garage-job-cards/GJCWorkOrders";
import GJCMechanicClocking from "../../components/solutions/garage-job-cards/GJCMechanicClocking";
import GJCBusinessType from "../../components/solutions/garage-job-cards/GJCBusinessType";
import GJCCustomerVehicle from "../../components/solutions/garage-job-cards/GJCCustomerVehicle";
import GJCInventoryBilling from "../../components/solutions/garage-job-cards/GJCInventoryBilling";
import GJCVisualHighlight from "../../components/solutions/garage-job-cards/GJCVisualHighlight";
import GJCCloudAccess from "../../components/solutions/garage-job-cards/GJCCloudAccess";
import GJCBenefits from "../../components/solutions/garage-job-cards/GJCBenefits";
import GJCProductContext from "../../components/solutions/garage-job-cards/GJCProductContext";
import GJCAdvanceOperations from "../../components/solutions/garage-job-cards/GJCAdvanceOperations";
import GJCCustomerProof from "../../components/solutions/garage-job-cards/GJCCustomerProof";
import GJCFreeTrial from "../../components/solutions/garage-job-cards/GJCFreeTrial";
import GJCFAQ from "../../components/solutions/garage-job-cards/GJCFAQ";
import GCFinalCTA from "../../components/solutions/garage-job-cards/GCFinalCTA";

export default function GarageJobCards() {
  return (
    <PageLayout>
      <GJCHero />
      <GJCDefinition />
      <GJCWorkflow />
      <GJCPaperVsDigital />
      <GJCWorkOrders />
      <GJCMechanicClocking bgClass="bg-white" />
      <GJCBusinessType />
      <GJCCustomerVehicle />
      <GJCInventoryBilling />
      <GJCVisualHighlight bgClass="bg-white" />
      <GJCCloudAccess bgClass="bg-slate-50" />
      <GJCBenefits bgClass="bg-white" />
      <GJCProductContext bgClass="bg-slate-50" />
      <GJCAdvanceOperations bgClass="bg-white" />
      <GJCCustomerProof bgClass="bg-slate-50" />
      <GJCFreeTrial bgClass="bg-white" />
      <GJCFAQ className="bg-slate-50" />
      <GCFinalCTA />
    </PageLayout>
  );
}
