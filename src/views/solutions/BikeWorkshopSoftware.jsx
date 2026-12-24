import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

// Section Components
import BWHero from "../../components/solutions/bike-workshop/BWHero";
import BWDefinition from "../../components/solutions/bike-workshop/BWDefinition";
import BWJobCards from "../../components/solutions/bike-workshop/BWJobCards";
import BWVisualHighlight from "../../components/solutions/bike-workshop/BWVisualHighlight";
import BWCustomerVehicle from "../../components/solutions/bike-workshop/BWCustomerVehicle";
import BWInventory from "../../components/solutions/bike-workshop/BWInventory";
import BWBillingFinance from "../../components/solutions/bike-workshop/BWBillingFinance";
import BWServiceAlerts from "../../components/solutions/bike-workshop/BWServiceAlerts";
import BWStaff from "../../components/solutions/bike-workshop/BWStaff";
import BWDashboardReports from "../../components/solutions/bike-workshop/BWDashboardReports";
import BWCloudAccess from "../../components/solutions/bike-workshop/BWCloudAccess";
import BWBusinessType from "../../components/solutions/bike-workshop/BWBusinessType";
import BWComparison from "../../components/solutions/bike-workshop/BWComparison";
import BWWhyUs from "../../components/solutions/bike-workshop/BWWhyUs";
import BWTestimonials from "../../components/solutions/bike-workshop/BWTestimonials";
import BWPricing from "../../components/solutions/bike-workshop/BWPricing";
import BWFAQ from "../../components/solutions/bike-workshop/BWFAQ";
import BWFinalCTA from "../../components/solutions/bike-workshop/BWFinalCTA";

export default function BikeWorkshopSoftware() {
  return (
    <PageLayout>
      <BWHero />
      <BWDefinition />
      <BWJobCards />
      <BWVisualHighlight bgClass="bg-slate-50" />
      <BWCustomerVehicle bgClass="bg-white" />
      <BWInventory bgClass="bg-slate-50" />
      <BWBillingFinance bgClass="bg-white" />
      <BWServiceAlerts bgClass="bg-slate-50" />
      <BWStaff bgClass="bg-white" />
      <BWDashboardReports />
      <BWCloudAccess />
      <BWBusinessType />
      <BWComparison />
      <BWWhyUs />
      <BWTestimonials />
      <BWPricing />
      <BWFAQ />
      <BWFinalCTA />
    </PageLayout>
  );
}
