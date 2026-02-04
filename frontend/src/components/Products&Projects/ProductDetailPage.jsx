import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { products } from "./data/products";
import { COMPANY_NAME } from "../../config/site";

const ACCENT = "#f97316"; // Orange accent

export default function ProductDetailPage() {
  const navigate = useNavigate();
  const { slug, typeSlug } = useParams(); // Retrieves both main product slug and type slug
  const location = useLocation();
  
  // State for Sidebar Accordions
  const [expandedMenus, setExpandedMenus] = useState({});

  // 1. Find the Main Product
  const productIndex = products.findIndex((p) => p.slug === slug);
  const parentProduct = productIndex !== -1 ? products[productIndex] : null;

  // 2. Find the Subtype (if typeSlug exists in URL)
  const activeType =
    parentProduct && typeSlug && parentProduct.types
      ? parentProduct.types.find((t) => t.slug === typeSlug)
      : null;

  // 3. Determine what data to display (Main Product OR Subtype)
  const displayData = activeType || parentProduct;
  const isSubtypeView = !!activeType;

  // Auto-expand sidebar if the current product has types
  useEffect(() => {
    if (parentProduct && parentProduct.types) {
      setExpandedMenus((prev) => ({
        ...prev,
        [parentProduct.slug]: true,
      }));
    }
  }, [parentProduct?.slug]);

  // Handle "Product Not Found"
  if (!parentProduct || (typeSlug && !activeType)) {
    const goBack = () => {
      const returnTo = (location && location.state && location.state.returnTo) || '/#products-section';
      const delay = (location && location.state && location.state.scrollDelay) || 80;
      navigate(returnTo, { state: { scrollDelay: delay } });
    };

    return (
      <main className="min-h-screen bg-[#f6f7fb] py-10">
        <div className="mx-auto w-full max-w-3xl px-4">
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm px-6 py-8 text-center">
            <h2 className="text-xl font-semibold text-slate-900">Product not found</h2>
            <p className="mt-3 text-sm text-slate-600">We couldn't find the product you requested.</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center rounded-md bg-[#ff7a00] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#ff8b1f]"
              >
                Back to Products
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Toggle Sidebar Dropdown
  const toggleMenu = (e, productSlug) => {
    e.stopPropagation(); // Prevent navigating when clicking the arrow
    setExpandedMenus((prev) => ({
      ...prev,
      [productSlug]: !prev[productSlug],
    }));
  };

  // Navigation Helpers
  const goBackToProducts = () => {
    const returnTo = (location && location.state && location.state.returnTo) || '/#products-section';
    const delay = (location && location.state && location.state.scrollDelay) || 80;
    navigate(returnTo, { state: { scrollDelay: delay } });
  };

  const goToParentProduct = () => {
    navigate(`/product/${parentProduct.slug}`, { state: location.state });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simple Previous/Next logic (Only works for top-level products currently)
  const goToProduct = (offset) => {
    const newIndex = (productIndex + offset + products.length) % products.length;
    const target = products[newIndex];
    navigate(`/product/${target.slug}`, { state: location.state });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Destructure data for display (Handles both Parent and Type data structures)
  const {
    name,
    capacity_label, // Likely only on parent
    image_url,
    full_description, // Parent uses full_description
    overview, // Subtypes usually use overview
    keyFeatures = [],
    technicalSpecs = [],
    applications = [],
    safetyFeatures = [],
    types = [], // Only parent has types
  } = displayData;

  const description = full_description || overview;

  return (
    <main className="min-h-screen bg-[#f6f7fb] py-6 md:py-8 lg:py-10">
      <div className="mx-auto w-full max-w-6xl px-4 lg:px-0">
        {/* Top Back Link */}
        <div className="mb-5 flex items-center gap-4">
          <button
            type="button"
            onClick={goBackToProducts}
            className="flex items-center gap-1 text-xs md:text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            <span className="text-lg leading-none">&#8249;</span>
            <span>All Products</span>
          </button>
          
          {isSubtypeView && (
            <>
              <span className="text-slate-300">/</span>
              <button
                type="button"
                onClick={goToParentProduct}
                className="flex items-center gap-1 text-xs md:text-sm text-slate-500 hover:text-slate-700 transition-colors"
              >
                <span>{parentProduct.name}</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile product/type navigator (visible on small screens) */}
        <div className="lg:hidden mb-4">
          <div className="overflow-x-auto pb-2">
            <ul className="flex gap-2 px-2">
              {products.map((item) => (
                <li key={item.id} className="flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${item.slug}`, { state: location.state })}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      item.slug === parentProduct.slug && !isSubtypeView
                        ? "bg-orange-50 text-orange-600"
                        : "bg-white text-slate-600 shadow-sm hover:shadow"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* If parent has types, show a small types scroller for mobile */}
          {parentProduct && parentProduct.types && parentProduct.types.length > 0 && (
            <div className="mt-3 px-2">
              <div className="text-xs font-semibold text-slate-700 mb-2">Types</div>
              <div className="overflow-x-auto">
                <ul className="flex gap-2">
                  {parentProduct.types.map((t) => (
                    <li key={t.id} className="flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => navigate(`/product/${parentProduct.slug}/${t.slug}`, { state: location.state })}
                        className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          typeSlug === t.slug
                            ? "bg-orange-50 text-orange-600"
                            : "bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {t.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Main Grid Layout */}
        <div className="grid gap-6 lg:grid-cols-[240px,minmax(0,1fr)] items-start">
          
          {/* --- SIDEBAR --- */}
          <aside className="self-start lg:sticky lg:top-24 rounded-3xl bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100 hidden lg:block">
            <div className="border-b border-slate-100 px-6 py-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Our Products
              </h3>
            </div>
            <nav className="py-2">
              <ul className="space-y-1 overflow-auto max-h-[70vh] px-2 custom-scrollbar">
                {products.map((item) => {
                  const hasSubtypes = item.types && item.types.length > 0;
                  const isParentActive = item.slug === parentProduct.slug;
                  const isExpanded = expandedMenus[item.slug];

                  return (
                    <li key={item.id} className="select-none">
                      <div className="flex items-center justify-between px-3 py-1">
                        {/* Product Link */}
                        <button
                          type="button"
                          onClick={() => navigate(`/product/${item.slug}`, { state: location.state })}
                          className={`flex-1 text-left px-3 py-2 text-xs md:text-sm rounded-md transition-colors ${
                            isParentActive && !isSubtypeView
                              ? "bg-orange-50 text-orange-600 font-semibold"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {item.name}
                        </button>

                        {/* Dropdown Arrow (if types exist) */}
                        {hasSubtypes && (
                          <button
                            onClick={(e) => toggleMenu(e, item.slug)}
                            className="p-2 text-slate-400 hover:text-slate-600"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                            >
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </button>
                        )}
                      </div>

                      {/* Subtypes List (Dropdown) */}
                      {hasSubtypes && isExpanded && (
                        <ul className="ml-4 pl-3 border-l border-slate-100 space-y-1 mb-2">
                          {item.types.map((t) => {
                            const isTypeActive = typeSlug === t.slug;
                            return (
                              <li key={t.id}>
                                <button
                                  type="button"
                                  onClick={() => navigate(`/product/${item.slug}/${t.slug}`, { state: location.state })}
                                  className={`block w-full text-left px-3 py-1.5 text-xs transition-colors rounded-md ${
                                    isTypeActive
                                      ? "text-orange-600 bg-orange-50 font-medium"
                                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                                  }`}
                                >
                                  {t.name}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* --- MAIN CONTENT --- */}
          <section 
            // Key change forces React to re-trigger animations when switching between Parent/Subtype
            key={location.pathname} 
            className="rounded-3xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 px-6 py-6 md:px-9 md:py-8 animate-fade-in-up"
          >
            {/* Header */}
            <header className="pb-4 border-b border-slate-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl md:text-2xl lg:text-3xl font-extrabold text-slate-900">
                  {name}
                </h1>
                {isSubtypeView && (
                   <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                     Type of {parentProduct.name}
                   </span>
                )}
              </div>

              {/* Show Capacity only if available (usually Parent product) */}
              {capacity_label && !isSubtypeView && (
                <p className="mt-4 text-sm md:text-base font-semibold text-slate-500">
                  CAPACITY: <span className="text-[#ff7a00] text-lg md:text-xl font-bold">{capacity_label}</span>
                </p>
              )}

              {image_url && (
                <div className="mt-6 h-64 md:h-[26rem] lg:h-[32rem] rounded-3xl bg-slate-50 overflow-hidden relative border border-slate-100">
                  <div className="absolute top-3 left-3 z-10 rounded-full bg-black bg-opacity-60 px-3 py-1 text-white text-xs font-semibold">
                    {COMPANY_NAME}
                  </div>
                    <div className="h-full w-full">
                      <img
                        src={image_url}
                        alt={name}
                        className="h-full w-full object-cover object-center rounded-lg"
                      />
                    </div>
                </div>
              )}
            </header>

            {/* Description */}
            <section className="mt-7">
              <h2 className="text-sm md:text-base font-semibold text-slate-900">
                {isSubtypeView ? "Overview" : "Product Description"}
              </h2>
              <p className="mt-2 text-xs md:text-sm leading-relaxed text-slate-600 max-w-4xl">
                {description}
              </p>
            </section>

            {/* Key Features */}
            {keyFeatures.length > 0 && (
              <section className="mt-7">
                <h2 className="text-sm md:text-base font-semibold text-slate-900">
                  Key Features
                </h2>
                <div className="mt-3 grid gap-y-2 gap-x-12 md:grid-cols-2">
                  {keyFeatures.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs md:text-sm text-slate-700"
                    >
                      <span
                        className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
                        style={{
                          backgroundColor: "rgba(249,115,22,0.1)",
                          color: ACCENT,
                        }}
                      >
                        ✓
                      </span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Safety Features (Usually Parent) */}
            {safetyFeatures && safetyFeatures.length > 0 && (
              <section className="mt-7">
                <h2 className="text-sm md:text-base font-semibold text-slate-900">
                  Safety Features
                </h2>
                <div className="mt-3 grid gap-y-2 gap-x-12 md:grid-cols-2">
                  {safetyFeatures.map((sfeat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs md:text-sm text-slate-700"
                    >
                      <span
                        className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
                        style={{
                          backgroundColor: "rgba(239,68,68,0.08)",
                          color: "#ef4444",
                        }}
                      >
                        ⚠
                      </span>
                      <span>{sfeat}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Technical Specifications */}
            {technicalSpecs.length > 0 && (
              <section className="mt-7">
                <h2 className="text-xl md:text-base font-semibold text-slate-900">
                  Technical Specifications
                </h2>

                <div className="mt-3 rounded-2xl bg-[#f5f7fb] px-4 py-3 md:px-5 md:py-4">
                  <div className="grid gap-y-3 md:grid-cols-2 gap-x-8">
                    {technicalSpecs.map((spec, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-[2px] text-xs font-semibold text-slate-400 min-w-[16px]">
                          {index + 1}. 
                        </span>
                        <span className="text-xs md:text-sm text-slate-700">
                          {spec}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Applications */}
            {applications.length > 0 && (
              <section className="mt-7">
                <h2 className="text-sm md:text-base font-semibold text-slate-900">
                  Applications
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-full px-3 py-1 text-[11px] md:text-xs font-semibold"
                      style={{
                        backgroundColor: "rgba(249,115,22,0.08)",
                        color: ACCENT,
                      }}
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* --- TYPES SECTION (Only visible on Parent Product View) --- */}
            {!isSubtypeView && types && types.length > 0 && (
              <section className="mt-10 pt-6 border-t border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  Available Types
                </h2>
                <p className="text-sm text-slate-500 mb-4">Select a specific type for more details:</p>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {types.map((t) => (
                      <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-shadow">
                        {t.image_url ? (
                          <div className="h-32 w-full overflow-hidden rounded-lg mb-3 flex items-center justify-center bg-slate-50 border border-slate-100">
                            <img src={t.image_url} alt={t.name} className="max-h-full w-full object-contain" />
                          </div>
                        ) : (
                          <div className="h-32 w-full rounded-lg mb-3 bg-slate-50 flex items-center justify-center text-slate-300">
                             No Image
                          </div>
                        )}
                        <h3 className="text-sm font-bold text-slate-900 truncate">{t.name}</h3>
                        <p className="mt-1 text-xs text-slate-500 line-clamp-2">{t.overview}</p>
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => navigate(`/product/${slug}/${t.slug}`, { state: location.state })}
                            className="w-full inline-flex justify-center items-center rounded-md border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 hover:bg-orange-100 transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Bottom actions */}
            <div className="mt-9 border-t border-slate-100 pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105"
                style={{ backgroundColor: ACCENT }}
              >
                Enquire Now
              </button>

              <div className="flex items-center justify-between gap-6 text-xs text-slate-500">
                {!isSubtypeView && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToProduct(-1)}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      <span className="text-lg leading-none pb-0.5">&#8249;</span>
                      <span>Previous</span>
                    </button>
                    <div className="h-4 w-px bg-slate-200"></div>
                    <button
                      type="button"
                      onClick={() => goToProduct(1)}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      <span>Next</span>
                      <span className="text-lg leading-none pb-0.5">&#8250;</span>
                    </button>
                  </>
                )}
                
                {isSubtypeView && (
                   <button
                   type="button"
                   onClick={goToParentProduct}
                   className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                 >
                   <span className="text-lg leading-none pb-0.5">&#8249;</span>
                   <span>Back to {parentProduct.name}</span>
                 </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}