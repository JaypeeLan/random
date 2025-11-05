"use client";
import React, { useState } from "react";
import Image from "next/image";

type TabType = "businesses" | "users" | "creators" | null;

interface TabConfig {
  id: TabType;
  label: string;
  title: React.ReactNode;
  description: string;
  buttonText: string;
  image: string;
  subtitle?: string;
}

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>(null);

  const tabs: TabConfig[] = [
    {
      id: "businesses",
      label: "For Businesses",
      title: (
        <>
          <span className="inline-block rounded-full py-2 px-4  text-[#515ACD] border-2 border-[#515ACD]">
            Sell More,
          </span>{" "}
          <span className="text-gray-900">Do Less,</span>
          <br />
          <span className="text-gray-900">Build Loyalty</span>
        </>
      ),
      description:
        "Focus on your craft, We'll do the Rest.<br/>Get Discovered by Communities, Get Paid & Get your<br/>products Delivered - All in one Place.",
      buttonText: "Get a Business Account",
      image: "/landing-bg-business.png",
    },
    {
      id: "users",
      label: "For Users",
      title: (
        <>
          <span className="text-gray-900">Find a Brand</span>
          <br />
          <span className="inline-block rounded-full py-2 px-4  text-[#515ACD] border-2 border-[#515ACD]">
            You Can Trust
          </span>
        </>
      ),
      description:
        "Connect with Verified Brands, Transact with Confidence, and experience a seamless shopping experience on Buntu.",
      buttonText: "Get the Free App",
      image: "/landing-bg-users.png",
    },
    {
      id: "creators",
      label: "For Creators",
      title: (
        <>
          <span className="inline-block rounded-full py-2 px-4  text-[#515ACD] border-2 border-[#515ACD]">
            Shape the Future
          </span>{" "}
          <span className="text-gray-900">of</span>
          <br />
          <span className="text-gray-900">Commerce in Africa</span>
        </>
      ),
      description:
        "Join thousands of creators shaping the future of commerce in Africa and get paid with our creator rewards program",
      buttonText: "Join now",
      image: "/landing-bg-creators.png",
    },
  ];

  const defaultContent: TabConfig = {
    id: null,
    label: "",
    title: (
      <>
        <span className="inline-block rounded-full py-2 px-4  text-[#515ACD] border-2 border-[#515ACD]">
          Social Selling
        </span>{" "}
        <span className="text-gray-900">made</span>
        <br />
        <span className="text-gray-900">simple for everyone</span>
      </>
    ),
    description:
      "Dive into a new and exciting world of digital commerce designed for you and your community with Buntu",
    buttonText: "Get the Free App",
    image: "/landing-bg-one.png",
  };

  const content = activeTab
    ? tabs.find((t) => t.id === activeTab)!
    : defaultContent;

  const renderDescription = (text: string) => {
    return text.split("<br/>").map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i < text.split("<br/>").length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <section className="px-4 md:px-6 absolute w-full bottom-[12%] md:bottom-0  flex flex-col justify-center pb-4 md:pb-0">
      <div className="max-w-4xl mx-auto text-center flex-grow">
        <h1
          key={`title-${activeTab}`}
          className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 animate-fadeIn"
        >
          {content.title}
        </h1>

        {content.subtitle && (
          <p
            key={`subtitle-${activeTab}`}
            className="text-lg md:text-[22px] text-[#28354D] mb-4 md:mb-6 animate-fadeIn max-w-[600px] mx-auto"
          >
            {content.subtitle}
          </p>
        )}

        <p
          key={`desc-${activeTab}`}
          className="text-lg md:text-[22px] text-[#28354D] font-medium mb-6 md:mb-8 animate-fadeIn max-w-[600px] mx-auto leading-relaxed"
        >
          {renderDescription(content.description)}
        </p>

        <button className="cursor-pointer bg-[#515ACD] text-white px-6 md:px-8 py-3 md:py-4 rounded-[60px] text-base md:text-lg font-medium transition-all duration-300 animate-fadeIn">
          {content.buttonText}
        </button>
      </div>

      <div className="mt-8 md:mt-auto flex justify-center relative">
        <div className="relative w-full max-w-2xl">
          <div className="absolute inset-0 bg-purple-200 rounded-full blur-3xl opacity-40 scale-150"></div>
          <div className="relative">
            <img
              key={content.image}
              src={content.image}
              alt="Hero"
              className="w-full max-w-[650px] h-[250px] md:h-[400px] object-contain animate-fadeIn mx-auto"
            />

            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10 backdrop-blur-md rounded-[48px] p-1.5 md:p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-btn px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium whitespace-nowrap cursor-pointer text-xs md:text-base
                ${activeTab === tab.id ? "active scale-105" : ""}
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
