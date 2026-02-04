import React from "react";
import Hero from "./Hero";
import ProductsSection from "./ProductsSection";
import ResultsSection from "./results/ResultsSection";
import SuccessStories from "./SuccessStories";
import ClientReview from "./ClientReviewSection";
import GallerySection from "./GallerySection";

const ProjectsAndProductsPage = () => {
  return (
    <div className="w-full">
      <Hero />
      <ProductsSection />
      <ResultsSection />
      <SuccessStories />
      <ClientReview />
      <GallerySection />
      
    </div>
  );
};

export default ProjectsAndProductsPage;
