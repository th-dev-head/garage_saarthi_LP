import PageLayout from "@/src/components/common/PageLayout";
import React from 'react';
import Hero from '../components/Hero';
import ProductDefinition from '../components/ProductDefinition';
import DashboardFeatures from '../components/DashboardFeatures';
import DemoVideoSection from "../components/DemoVideoSection";
import VideoEmbedSection from "@/src/components/common/VideoEmbedSection";
import { getVideosBySlugs } from "@/src/data/videosData";
import IndustrialBenefits from "../components/IndustrialBenefits";
import DigitalOperations from "../components/DigitalOperations";
import SmartDashboard from "../components/SmartDashboard";
import AiAssistancePromo from "../components/AiAssistancePromo";
import MultiBranchPromo from "../components/MultiBranchPromo";
import CustomerRetentionPromo from "../components/CustomerRetentionPromo";
import StaffManagementPromo from "../components/StaffManagementPromo";
import FinancePromo from "../components/FinancePromo";
import AppPromotion from "../components/AppPromotion";
import WhyGarageSaarthi from "../components/WhyGarageSaarthi";
import ReviewSection from "../components/ReviewSection";
import PricingCTA from "../components/PricingCTA";
import FAQSection from "../components/FAQSection";
import FinalCTA from "../components/FinalCTA";
import ContactSection from "../components/ContactSection";

const Home = ({ showGettingStartedVideos = false }) => {
  const gettingStartedVideos = showGettingStartedVideos
    ? getVideosBySlugs(["create-account-free-trial", "how-to-login"])
    : [];

  return (
    <PageLayout className="bg-white">
      <Hero />
      {showGettingStartedVideos ? (
        <VideoEmbedSection
          videos={gettingStartedVideos}
          badge="Getting Started"
          heading="Create Your Account & Login in Minutes"
          subheading="Watch step-by-step setup and login tutorials in English or Hindi right after downloading the app."
          bgClass="bg-slate-50"
          showTabs
        />
      ) : (
        <DashboardFeatures />
      )}
      <IndustrialBenefits />
      <DigitalOperations />
      <SmartDashboard />
      <AiAssistancePromo bgClass="bg-slate-50" />
      <DemoVideoSection bgClass="bg-white" />
      <MultiBranchPromo />
      <CustomerRetentionPromo />
      <StaffManagementPromo />
      <FinancePromo />
      <AppPromotion />
      <WhyGarageSaarthi />
      <ReviewSection />
      <PricingCTA />
      <FAQSection />
      <FinalCTA />
      <ContactSection />
    </PageLayout>
  );
};

export default Home;
