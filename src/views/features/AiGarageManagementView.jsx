import React from "react";
import PageLayout from "@/src/components/common/PageLayout";
import AiHero from "@/src/components/features/ai/AiHero";
import VideoEmbedSection from "@/src/components/common/VideoEmbedSection";
import { getVideosBySlugs } from "@/src/data/videosData";
import AiCapabilities from "@/src/components/features/ai/AiCapabilities";
import AiQuestionsShowcase from "@/src/components/features/ai/AiQuestionsShowcase";
import AiRoleBenefits from "@/src/components/features/ai/AiRoleBenefits";
import AiHowItWorks from "@/src/components/features/ai/AiHowItWorks";
import AiConnectedModules from "@/src/components/features/ai/AiConnectedModules";
import AiWorkspaceModules from "@/src/components/features/ai/AiWorkspaceModules";
import CloudAccessCommon from "@/src/components/common/CloudAccessCommon";
import TestimonialsGrid from "@/src/components/common/TestimonialsGrid";
import AiFAQ from "@/src/components/features/ai/AiFAQ";
import AiFinalCTA from "@/src/components/features/ai/AiFinalCTA";

export default function AiGarageManagementView() {
  const aiVideos = getVideosBySlugs(["ai-assistance-tutorial"]);

  return (
    <PageLayout>
      <AiHero />
      <VideoEmbedSection
        videos={aiVideos}
        badge="AI Video Tutorial"
        heading="Watch How to Use GarageSaarthi AI Assistant"
        subheading="See how workshop owners ask natural-language questions over live job cards, dues, and stock alerts — available in English and Hindi."
        bgClass="bg-slate-50"
      />
      <AiCapabilities />
      <AiQuestionsShowcase />
      <AiRoleBenefits />
      <AiHowItWorks />
      <AiConnectedModules />
      <AiWorkspaceModules bgClass="bg-slate-50" />
      <CloudAccessCommon bgClass="bg-white" />
      <TestimonialsGrid bgClass="bg-slate-50" />
      <AiFAQ />
      <AiFinalCTA />
    </PageLayout>
  );
}
