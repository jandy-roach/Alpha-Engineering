// src/components/ProductsSection.jsx

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { products as productsData } from "./data/products";
import { COMPANY_NAME } from "../../config/site";

const ACCENT = "#ff7a00";
const AUTO_SLIDE_INTERVAL = 5000; 

export default function ProductsSection() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState(productsData);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  const totalProducts = products.length;
  const currentFeaturedProduct = products[0] || null;
  const firstSlug = products && totalProducts > 0 ? products[0].slug : "";

  const goToNextProduct = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setProducts((prev) => {
        const newProducts = [...prev];
        const first = newProducts.shift();
        newProducts.push(first);
        return newProducts;
      });
      setAnimationKey((prev) => prev + 1);
      setIsTransitioning(false);
    }, 600);
  }, [isTransitioning]);

  const goToPreviousProduct = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setProducts((prev) => {
        const newProducts = [...prev];
        const last = newProducts.pop();
        newProducts.unshift(last);
        return newProducts;
      });
      setAnimationKey((prev) => prev + 1);
      setIsTransitioning(false);
    }, 600);
  };

  useEffect(() => {
    if (totalProducts <= 1) return;
    const intervalId = setInterval(goToNextProduct, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(intervalId);
  }, [totalProducts, goToNextProduct]);

  useEffect(() => {
    if (location.hash === "#products-section") {
      const el = document.getElementById("products-section");
      if (el) {
        const doScroll = () => {
          const header = document.querySelector("nav") || document.querySelector("header");
          const offset = header ? header.offsetHeight + 12 : 80;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        };
        const delay = (location.state && location.state.scrollDelay) || 0;
        if (delay > 0) {
          const id = setTimeout(doScroll, delay);
          return () => clearTimeout(id);
        } else {
          doScroll();
        }
      }
    }
  }, [location.hash]);

  if (!currentFeaturedProduct) {
    return null;
  }

  const { name, short_description, capacity_label, image_url, slug } = currentFeaturedProduct;

  return (
    // CHANGED: Reduced padding from py-12/py-16 to py-8/py-10
    <section id="products-section" className="bg-white py-8 md:py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-0">
        
        {/* Section Heading */}
        {/* CHANGED: Reduced margin-bottom from mb-10 to mb-6 */}
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            <span className="text-[#ff7a00]">Products</span> We Manufacture
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-500 font-medium">
            Performance, Safety &amp; Durability — Designed In
          </p>
        </div>

        {/* Featured Product */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goToPreviousProduct}
            disabled={isTransitioning}
            className="hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-slate-100 transition-all hover:bg-slate-50 hover:text-[#ff7a00] hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            <span className="-translate-x-[2px] text-2xl pb-1">&#8249;</span>
          </button>

          {/* Main Card */}
          <div className="flex-1 overflow-hidden px-1 py-2">
            <div
              key={animationKey}
              className="group relative rounded-[2rem] bg-slate-50 border border-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] p-2 animate-fade-in-up cursor-pointer hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300"
              onClick={() => navigate(`/product/${slug}`, { state: { returnTo: `${location.pathname}${location.hash || '#products-section'}`, scrollDelay: 80 } })}
            >
              <div className="grid gap-6 md:grid-cols-[1fr,1.6fr] items-stretch">
                
                {/* Left Content */}
                <div className="flex flex-col justify-center px-6 py-6 md:pl-10 md:pr-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50">
                      <span className="text-xl">⚙️</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                      {name}
                    </h3>
                  </div>

                  <p className="text-sm md:text-[0.95rem] leading-relaxed text-slate-600 mb-4">
                    {short_description}
                  </p>

                  <div className="mt-auto">
                     <p className="text-sm md:text-base font-bold text-[#ff7a00]">
                        Capacity: {capacity_label || "As per requirement"}
                     </p>
                  </div>
                </div>

                {/* Right Image Container */}
                <div className="relative h-64 md:h-[24rem] lg:h-[26rem] w-full overflow-hidden rounded-[1.7rem]">
                   <div className="absolute top-4 left-4 z-20 bg-[#1a1a1a] px-3 py-1.5 rounded-md shadow-lg">
                      <span className="text-white text-[11px] md:text-xs font-bold tracking-wide">
                        {COMPANY_NAME}
                      </span>
                   </div>

                   <img
                      src={image_url}
                      alt={name}
                      className="h-full w-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                   />
                   <div className="absolute inset-0 ring-1 ring-black/5 rounded-[1.7rem] pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goToNextProduct}
            disabled={isTransitioning}
            className="hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-slate-100 transition-all hover:bg-slate-50 hover:text-[#ff7a00] hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            <span className="translate-x-[2px] text-2xl pb-1">&#8250;</span>
          </button>
        </div>

        {/* Mobile Navigation Arrows */}
        <div className="flex md:hidden justify-center gap-4 mt-2">
           <button onClick={goToPreviousProduct} className="h-10 w-10 flex items-center justify-center rounded-full bg-white shadow border border-slate-100 text-slate-500">
             <span className="-translate-x-[1px] text-xl">&#8249;</span>
           </button>
           <button onClick={goToNextProduct} className="h-10 w-10 flex items-center justify-center rounded-full bg-white shadow border border-slate-100 text-slate-500">
             <span className="translate-x-[1px] text-xl">&#8250;</span>
           </button>
        </div>

        {/* Other Products Grid */}
        {/* CHANGED: Reduced margin-top from mt-12/16 to mt-8 */}
        <div className="mt-8">
          <div className="overflow-hidden">
            <div 
              className="grid gap-3 md:gap-5 grid-cols-2 md:grid-cols-4"
              style={{
                opacity: isTransitioning ? 0.6 : 1,
                transition: "opacity 0.4s ease-out"
              }}
            >
              {products &&
                products.slice(1, 5).map((p) => (
                  <div
                    key={p.id}
                    className="group relative overflow-hidden rounded-xl bg-white shadow-[0_5px_15px_rgba(0,0,0,0.03)] border border-slate-50 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    onClick={() => navigate(`/product/${p.slug}`, { state: { returnTo: `${location.pathname}${location.hash || '#products-section'}`, scrollDelay: 80 } })}
                  >
                    <div className="h-32 md:h-40 w-full overflow-hidden relative bg-slate-100">
                      <div className="absolute top-2 left-2 z-10 bg-[#1a1a1a] px-2 py-0.5 rounded text-white text-[10px] font-bold">
                        {COMPANY_NAME}
                      </div>
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="px-3 py-2 md:px-4 md:py-3">
                      <h4 className="text-xs md:text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-[#ff7a00] transition-colors">
                        {p.name}
                      </h4>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* See more button */}
          {/* CHANGED: Reduced margin-top from mt-10 to mt-6 */}
          <div className="mt-6 flex justify-center md:justify-end">
            <button
              type="button"
              onClick={() => navigate(`/product/${firstSlug}`, { state: { returnTo: `${location.pathname}${location.hash || '#products-section'}`, scrollDelay: 80 } })}
              className="group flex items-center gap-2 rounded-full border border-[#ff7a00] bg-transparent px-6 py-2 text-xs md:text-sm font-bold uppercase tracking-wide text-[#ff7a00] hover:bg-[#ff7a00] hover:text-white transition-all duration-300 shadow-sm"
            >
              View All Products
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 20px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}