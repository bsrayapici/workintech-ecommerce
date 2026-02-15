import React from "react";
import Hero from "../components/hero/Hero";
import EditorsPick from "../components/editorsPick/EditorsPick";
import BestSeller from "../components/bestSeller/BestSeller";
import VitaClassicProduct from "../components/vitaClassicProduct/VitaClassicProduct";
import PromoSection from "../components/promo/PromoSection";
import FeaturedPosts from "../components/posts/FeaturedPosts";






const Home = () => {
  return (
    <div>
      <Hero />
      <EditorsPick />
      <BestSeller />
      <VitaClassicProduct />
      <PromoSection />
      <FeaturedPosts />
    </div>
  );
};

export default Home;