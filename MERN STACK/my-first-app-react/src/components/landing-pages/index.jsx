import React from "react";

import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/herosection";
import { FeaturesSection } from "./components/featuressection";
import { CategoriesSection } from "./components/categoriessection";
import { ChooseUs } from "./components/chooseus";

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ChooseUs />
      <CategoriesSection />
      <FeaturesSection />
    </div>
  );
}
