import PageLayout from "@/src/components/common/PageLayout";
import React from "react";

import MBHero from "../../components/solutions/multi-branch/MBHero";
import MBVisualHighlight from "../../components/solutions/multi-branch/MBVisualHighlight";
import MBDefinition from "../../components/solutions/multi-branch/MBDefinition";
import MBCentralized from "../../components/solutions/multi-branch/MBCentralized";
import MBOperations from "../../components/solutions/multi-branch/MBOperations";
import MBCentralVisibility from "../../components/solutions/multi-branch/MBCentralVisibility";
import MBBranchReports from "../../components/solutions/multi-branch/MBBranchReports";
import MBUserRoleManagement from "../../components/solutions/multi-branch/MBUserRoleManagement";
import MBChainsFranchises from "../../components/solutions/multi-branch/MBChainsFranchises";
import MBWebMobile from "../../components/solutions/multi-branch/MBWebMobile";
import MBWorkflowComparison from "../../components/solutions/multi-branch/MBWorkflowComparison";
import MBScaling from "../../components/solutions/multi-branch/MBScaling";
import MBWhySaarthi from "../../components/solutions/multi-branch/MBWhySaarthi";
import MBProductProof from "../../components/solutions/multi-branch/MBProductProof";
import MBCustomerProof from "../../components/solutions/multi-branch/MBCustomerProof";
import MBFreeTrial from "../../components/solutions/multi-branch/MBFreeTrial";
import MBFAQ from "../../components/solutions/multi-branch/MBFAQ";
import MBFinalCTA from "../../components/solutions/multi-branch/MBFinalCTA";

export default function MultiBranchGarageSoftware() {
  return (
    <PageLayout>
      <MBHero />
      <MBDefinition />
      <MBCentralized />
      <MBVisualHighlight bgClass="bg-white" />
      <MBOperations />
      <MBCentralVisibility />
      <MBBranchReports />
      <MBUserRoleManagement />
      <MBChainsFranchises />
      <MBWebMobile />
      <MBWorkflowComparison />
      <MBScaling />
      <MBWhySaarthi />
      <MBProductProof />
      <MBCustomerProof />
      <MBFreeTrial />
      <MBFAQ />
      <MBFinalCTA />
    </PageLayout>
  );
}
