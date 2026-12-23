'use client';

import PageLayout from "@/src/components/common/PageLayout";
import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import PricingHeader from '../components/pricing/PricingHeader';
import PricingTabs from '../components/pricing/PricingTabs';
import PricingCard from '../components/pricing/PricingCard';
import PricingWalletTopup from '../components/pricing/PricingWalletTopup';
import PricingComparisonTable from '../components/pricing/PricingComparisonTable';
import PricingFeaturesLayout from '../components/pricing/PricingFeaturesLayout';
import PricingAccordionFeatures from '../components/pricing/PricingAccordionFeatures';
import LifetimeInterestModal from '../components/pricing/LifetimeInterestModal';
import InternationalPricingSection from '../components/pricing/InternationalPricingSection';
import { subscriptionApi } from '../api/subscription';

export default function PricingPage() {
  const [plans, setPlans] = useState([]);
  const [creditPlans, setCreditPlans] = useState([]);
  const [aiCreditPlans, setAiCreditPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [publicPricing, setPublicPricing] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(() => {
    try {
      return localStorage.getItem("gs_lp_country") || "";
    } catch {
      return "";
    }
  });

  const handleCountryChange = (countryCode) => {
    setSelectedCountry(countryCode);
    try {
      localStorage.setItem("gs_lp_country", countryCode);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      try {
        const [publicResp, plansData, creditsData, aiCreditsData] = await Promise.all([
          subscriptionApi.getPublicPricing(selectedCountry || undefined),
          subscriptionApi.getActivePlans(),
          subscriptionApi.getActiveCreditPlans(),
          subscriptionApi.getActiveAiCreditPlans()
        ]);

        if (publicResp?.success && publicResp.data) {
          setPublicPricing(publicResp.data);
        }

        if (plansData.success) {
          const sorted = plansData.data.sort((a, b) => {
            if (a.name.toLowerCase().includes("life")) return 1;
            if (b.name.toLowerCase().includes("life")) return -1;
            return a.durationMonths - b.durationMonths;
          });
          setPlans(sorted);
          const popularPlan = sorted.find(p => p.isPopular);
          setSelectedPlanId(popularPlan?._id || sorted[0]?._id);
        }
        if (creditsData.success) {
          setCreditPlans(creditsData.data);
        }
        if (aiCreditsData.success) {
          setAiCreditPlans(aiCreditsData.data);
        }
      } catch (error) {
        console.error("Error fetching pricing data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedCountry]);

  const displayPlans = useMemo(() => {
    if (plans.length === 0 || !selectedPlanId) return [];
    const idx = plans.findIndex(p => p._id === selectedPlanId);
    if (idx === -1) return plans.slice(0, 3);
    const total = plans.length;
    return [plans[(idx - 1 + total) % total], plans[idx], plans[(idx + 1) % total]];
  }, [plans, selectedPlanId]);

  return (
    <PageLayout className="bg-white">
        {publicPricing && publicPricing.market !== "india" ? (
          <>
            <InternationalPricingSection
              pricingData={publicPricing}
              selectedCountry={selectedCountry || publicPricing.countryCode}
              onCountryChange={handleCountryChange}
              onOpenEnterpriseModal={() => setIsModalOpen(true)}
            />
            <LifetimeInterestModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
            />
          </>
        ) : (
        <>
        <div className=" mx-auto">
          <PricingHeader />

          <PricingTabs 
            plans={plans} 
            selectedPlanId={selectedPlanId} 
            setSelectedPlanId={setSelectedPlanId} 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center container mx-auto px-4">
            {displayPlans.map((plan) => (
              <PricingCard 
                key={plan._id} 
                plan={plan} 
                isTarget={plan._id === selectedPlanId} 
                onContactUs={() => setIsModalOpen(true)}
              />
            ))}
          </div>

          <div className="text-center mt-8 md:mt-10 mb-2 px-4 flex flex-col items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100/90 px-4 py-1.5 rounded-full border border-slate-200/80 shadow-xs">
              📌 Note: All listed prices are excluding GST. Applicable taxes will be calculated at checkout.
            </span>
            <Link
              href="/uae/pricing/"
              className="text-xs font-semibold text-[#B02E0C] hover:underline"
            >
              Running a workshop in the UAE? View plans in AED →
            </Link>
          </div>

          <PricingWalletTopup 
            creditPlans={creditPlans}
            aiCreditPlans={aiCreditPlans}
            handleBuyNow={() => setIsModalOpen(true)}
          />

          <PricingComparisonTable plans={plans} />
          
          <PricingFeaturesLayout 
          className="bg-[#F6F6F6]"
           />
          
          <PricingAccordionFeatures
           />
        </div>
      <LifetimeInterestModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
        </>
        )}
    </PageLayout>
  );
}
