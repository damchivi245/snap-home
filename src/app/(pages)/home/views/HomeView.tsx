"use client";
import React from "react";
import HeroSection from "../components/sections/HeroSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import DiscoverSection from "../components/sections/DiscoverSection";
import ActionSection from "../components/sections/ActionSection";

const HomeView = () => {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <DiscoverSection />
      <ActionSection />
    </div>
  );
};

export default HomeView;
