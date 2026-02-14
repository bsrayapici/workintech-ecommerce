import React from "react";
import Hero from "../components/hero/Hero";
import EditorsPick from "../components/editorsPick/EditorsPick";
import BestSeller from "../components/bestSeller/BestSeller";



const Home = () => {
  return (
    <div>
      <Hero />
      <EditorsPick />
      <BestSeller />
    </div>
  );
};

export default Home;