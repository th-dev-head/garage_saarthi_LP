"use client";

import { useRouter } from 'next/navigation';
import { FaArrowRight } from "react-icons/fa";
import DemoImg from '../assets/icons/garagesaarthi-dashboard-preview.webp';
import MockupBg from '../assets/icons/workshop-dashboard-mockup-bg.webp';
import Button from './common/Button';

const SmartDashboard = () => {
  const router = useRouter();

  return (
    <section
      id="showcase"
      className="py-10 px-4"
      style={{
        backgroundImage: `url(${MockupBg})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-2xl md:text-4xl font-bold text-text-dark mb-4">
          See What’s Happening in Your Garage from <span className="relative inline-block">One Smart Dashboard.<span className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full bg-[linear-gradient(90deg,#B02E0C_0%,#FF643C_100%)]"></span></span>
        </h2>

        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mb-8">
          Get centralized visibility into key workshop metrics: active job cards, revenue trends, pending payment collections, and employee working hours.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-3 mb-6">
          <Button
            variant="hero"
            className="!px-8"
            onClick={() => {
              router.push("/features/workshop-management-dashboard/");
            }}
          >
            Explore Dashboard
            <FaArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="secondary"
            className="!px-6"
            onClick={() => {
              router.push("/features/ai/");
            }}
          >
            Explore AI Copilot
            <FaArrowRight className="w-3.5 h-3.5 ml-2" />
          </Button>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <img src={DemoImg} alt="Garage management dashboard in GarageSaarthi" className="w-full h-auto" loading="lazy" width={1200} height={675} />
        </div>
      </div>
    </section>
  );
};

export default SmartDashboard;
