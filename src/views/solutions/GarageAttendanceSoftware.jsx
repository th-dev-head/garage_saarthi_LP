import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import GAHero from "../../components/solutions/garage-attendance/GAHero";
import GADefinition from "../../components/solutions/garage-attendance/GADefinition";
import GAFeatures from "../../components/solutions/garage-attendance/GAFeatures";
import GASelfieAttendance from "../../components/solutions/garage-attendance/GASelfieAttendance";
import GAMechanicTracking from "../../components/solutions/garage-attendance/GAMechanicTracking";
import GAWorkshopTypes from "../../components/solutions/garage-attendance/GAWorkshopTypes";
import GAWorkflow from "../../components/solutions/garage-attendance/GAWorkflow";
import GAVisualHighlight from "../../components/solutions/garage-attendance/GAVisualHighlight";
import GAManualVsSystem from "../../components/solutions/garage-attendance/GAManualVsSystem";
import GAMultiBranch from "../../components/solutions/garage-attendance/GAMultiBranch";
import GAWebMobile from "../../components/solutions/garage-attendance/GAWebMobile";
import GAEcosystem from "../../components/solutions/garage-attendance/GAEcosystem";
import GAWhySaarthi from "../../components/solutions/garage-attendance/GAWhySaarthi";
import GAPricing from "../../components/solutions/garage-attendance/GAPricing";
import GAFAQ from "../../components/solutions/garage-attendance/GAFAQ";
import GAFinalCTA from "../../components/solutions/garage-attendance/GAFinalCTA";

export default function GarageAttendanceSoftware() {
  return (
    <PageLayout>
      <GAHero />
      <GADefinition />
      <GAFeatures />
      <GASelfieAttendance bgClass="bg-white" />
      <GAMechanicTracking bgClass="bg-slate-50" />
      <GAWorkshopTypes bgClass="bg-white" />
      <GAWorkflow bgClass="bg-slate-50" />
      <GAVisualHighlight bgClass="bg-white" />
      <GAManualVsSystem bgClass="bg-slate-50" />
      <GAMultiBranch bgClass="bg-white" />
      <GAWebMobile bgClass="bg-slate-50" />
      <GAEcosystem bgClass="bg-white" />
      <GAWhySaarthi bgClass="bg-slate-50" />
      <GAPricing bgClass="bg-white" />
      <GAFAQ className="bg-slate-50" />
      <GAFinalCTA />
    </PageLayout>
  );
}
