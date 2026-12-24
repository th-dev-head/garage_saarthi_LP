import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

// Section Components
import CDHero from "../../components/solutions/car-detailing/CDHero";
import CDDefinition from "../../components/solutions/car-detailing/CDDefinition";
import CDOperations from "../../components/solutions/car-detailing/CDOperations";
import CDVisualHighlight from "../../components/solutions/car-detailing/CDVisualHighlight";
import CDJobCards from "../../components/solutions/car-detailing/CDJobCards";
import CDCustomerVehicle from "../../components/solutions/car-detailing/CDCustomerVehicle";
import CDCRM from "../../components/solutions/car-detailing/CDCRM";
import CDBillingFinance from "../../components/solutions/car-detailing/CDBillingFinance";
import CDInventory from "../../components/solutions/car-detailing/CDInventory";
import CDServiceAlerts from "../../components/solutions/car-detailing/CDServiceAlerts";
import CDStaff from "../../components/solutions/car-detailing/CDStaff";
import CDDashboardReports from "../../components/solutions/car-detailing/CDDashboardReports";
import CDMultiBranch from "../../components/solutions/car-detailing/CDMultiBranch";
import CDCloudAccess from "../../components/solutions/car-detailing/CDCloudAccess";
import CDWhyUs from "../../components/solutions/car-detailing/CDWhyUs";
import CDTestimonials from "../../components/solutions/car-detailing/CDTestimonials";
import CDPricing from "../../components/solutions/car-detailing/CDPricing";
import CDFAQ from "../../components/solutions/car-detailing/CDFAQ";
import CDFinalCTA from "../../components/solutions/car-detailing/CDFinalCTA";

export default function CarDetailingSoftware() {
  return (
    <PageLayout>
      <CDHero />
      <CDDefinition />
      <CDOperations />
      <CDVisualHighlight bgClass="bg-slate-50" />
      <CDJobCards bgClass="bg-white" />
      <CDCustomerVehicle bgClass="bg-slate-50" />
      <CDCRM bgClass="bg-white" />
      <CDBillingFinance bgClass="bg-slate-50" />
      <CDInventory bgClass="bg-white" />
      <CDServiceAlerts bgClass="bg-slate-50" />
      <CDStaff bgClass="bg-white" />
      <CDDashboardReports bgClass="bg-slate-50" />
      <CDMultiBranch />
      <CDCloudAccess />
      <CDWhyUs />
      <CDTestimonials />
      <CDPricing />
      <CDFAQ />
      <CDFinalCTA />
    </PageLayout>
  );
}
