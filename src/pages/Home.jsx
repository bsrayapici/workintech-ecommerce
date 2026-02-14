import React from "react";
import Hero from "../components/hero/Hero";
import EditorsPick from "../components/editorsPick/EditorsPick";
import BestSeller from "../components/bestSeller/BestSeller";
import VitaClassicProduct from "../components/vitaClassicProduct/VitaClassicProduct";





const Home = () => {
  return (
    <div>
      <Hero />
      <EditorsPick />
      <BestSeller />
      <VitaClassicProduct />
    </div>
  );
};

export default Home;