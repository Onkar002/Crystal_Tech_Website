import React, { useEffect, useState } from "react";

import { aluminiumProfiles } from "../data/aluminiumProfiles.js";
import Geminiimg from "../../assets/Geminiimg.png";

// ==========================================
// PRODUCT IMAGE COMPONENT
// ==========================================

const ProductImage = ({ product, className = "" }) => {
  const imagePath = product.image || `/Geminiimg/${product.slug}.png`;

  const handleError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = Geminiimg;
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-t-2xl bg-gray-50 p-4 ${className}`}
    >
      <img
        src={imagePath}
        alt={product.name}
        loading="lazy"
        onError={handleError}
        className="max-h-full max-w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
      />
    </div>
  );
};

// ==========================================
// PRODUCT DETAIL POPUP (MODAL)
// ==========================================

const ProductPopup = ({ product, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Lock body scroll while popup is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (!product) return null;

  const width = product.dimensions?.width;
  const height = product.dimensions?.height;
  const weightPerMeter = product.specs?.weightPerMeter;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow transition hover:bg-orange-500 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* SCROLLABLE CONTENT */}
        <div className="overflow-y-auto">
          {/* IMAGE */}
          <div className="flex h-64 w-full items-center justify-center bg-gray-50 p-6 sm:h-72">
            <img
              src={product.image || `/Geminiimg/${product.slug}.png`}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = Geminiimg;
              }}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* DETAILS */}
          <div className="p-6 sm:p-8">
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-orange-500">
              Aluminium Profile
            </span>

            <h2
              id="popup-title"
              className="text-xl font-bold text-[#23469B] sm:text-2xl"
            >
              {product.name}
            </h2>

            {/* QUICK SPECS */}
            {width && height && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
                <span className="rounded bg-gray-100 px-2 py-1">
                  {width}×{height} mm
                </span>
                {product.dimensions?.slotWidth && (
                  <span className="rounded bg-gray-100 px-2 py-1">
                    Slot {product.dimensions.slotWidth} mm
                  </span>
                )}
                {weightPerMeter && weightPerMeter !== "—" && (
                  <span className="rounded bg-gray-100 px-2 py-1">
                    {weightPerMeter}
                  </span>
                )}
              </div>
            )}

            {/* DESCRIPTION */}
            {product.description && (
              <p className="mt-4 text-sm leading-6 text-gray-600">
                {product.description}
              </p>
            )}

            {/* DETAILED SPECIFICATIONS */}
            <div className="mt-5 space-y-2 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
              {product.finish && (
                <SpecRow label="Finish" value={product.finish} />
              )}
              {product.dimensions?.wallThickness && (
                <SpecRow
                  label="Wall"
                  value={`${product.dimensions.wallThickness} mm`}
                />
              )}
              {product.dimensions?.bore && product.dimensions.bore !== "—" && (
                <SpecRow label="Bore" value={product.dimensions.bore} />
              )}
              {weightPerMeter && weightPerMeter !== "—" && (
                <SpecRow label="Weight/m" value={weightPerMeter} />
              )}
              {product.specs?.quantityPerBox &&
                product.specs.quantityPerBox !== "—" && (
                  <SpecRow
                    label="Qty/Box"
                    value={product.specs.quantityPerBox}
                  />
                )}
              {product.specs?.weightPerBox &&
                product.specs.weightPerBox !== "—" && (
                  <SpecRow
                    label="Weight/Box"
                    value={product.specs.weightPerBox}
                  />
                )}
              {product.specs?.momentOfInertia &&
                product.specs.momentOfInertia !== "—" && (
                  <SpecRow
                    label="Inertia"
                    value={product.specs.momentOfInertia}
                  />
                )}
              {product.specs?.profileSurface &&
                product.specs.profileSurface !== "—" && (
                  <SpecRow
                    label="Surface"
                    value={product.specs.profileSurface}
                  />
                )}
              {product.specs?.application && (
                <SpecRow
                  label="Application"
                  value={product.specs.application}
                />
              )}
            </div>

            {/* FEATURES LIST */}
            {product.features?.length > 0 && (
              <div className="mt-5">
                <h3 className="mb-2 text-sm font-semibold text-[#23469B]">
                  Features
                </h3>
                <ul className="space-y-1.5 text-sm text-gray-600">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const AluminiumProfile = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* PAGE HEADER */}
        <div className="mb-10">
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[2px] text-orange-500">
            Our Product Range
          </span>

          <h1 className="text-3xl font-bold text-[#23469B] sm:text-4xl lg:text-5xl">
            Aluminium Profiles
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-gray-500">
            Explore our range of industrial aluminium extrusion profiles
            designed for machinery, automation, workstations and industrial
            applications.
          </p>

          <div className="mt-5 h-1 w-20 rounded-full bg-orange-500" />
        </div>

        {/* CATEGORY HEADER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#23469B] sm:text-2xl">
              Aluminium Profile
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select a product to explore details.
            </p>
          </div>

          <span className="rounded-full bg-orange-50 px-5 py-3 text-sm font-semibold text-orange-600">
            {aluminiumProfiles.length} Products
          </span>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aluminiumProfiles.map((product, index) => {
            const width = product.dimensions?.width;
            const height = product.dimensions?.height;
            const weightPerMeter = product.specs?.weightPerMeter;

            return (
              <button
                type="button"
                key={product.slug}
                onClick={() => setSelectedProduct(product)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#23469B] hover:shadow-xl"
              >
                {/* PRODUCT IMAGE */}
                <ProductImage product={product} className="h-52 w-full" />

                {/* PRODUCT DETAILS */}
                <div className="flex flex-1 flex-col border-t border-gray-100 p-5">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Aluminium Profile {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="min-h-[3rem] text-base font-bold leading-6 text-[#23469B] transition-colors duration-300 group-hover:text-orange-500">
                    {product.name}
                  </h3>

                  {/* QUICK SPECS */}
                  {width && height && (
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500">
                      <span className="rounded bg-gray-100 px-2 py-1">
                        {width}×{height} mm
                      </span>

                      {product.dimensions?.slotWidth && (
                        <span className="rounded bg-gray-100 px-2 py-1">
                          Slot {product.dimensions.slotWidth} mm
                        </span>
                      )}

                      {weightPerMeter && weightPerMeter !== "—" && (
                        <span className="rounded bg-gray-100 px-2 py-1">
                          {weightPerMeter}
                        </span>
                      )}
                    </div>
                  )}

                  {/* DETAILED SPECIFICATIONS */}
                  <div className="mt-4 space-y-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
                    {product.finish && (
                      <SpecRow label="Finish" value={product.finish} />
                    )}
                    {product.dimensions?.wallThickness && (
                      <SpecRow
                        label="Wall"
                        value={`${product.dimensions.wallThickness} mm`}
                      />
                    )}
                    {product.dimensions?.bore &&
                      product.dimensions.bore !== "—" && (
                        <SpecRow label="Bore" value={product.dimensions.bore} />
                      )}
                    {weightPerMeter && weightPerMeter !== "—" && (
                      <SpecRow label="Weight/m" value={weightPerMeter} />
                    )}
                    {product.specs?.quantityPerBox &&
                      product.specs.quantityPerBox !== "—" && (
                        <SpecRow
                          label="Qty/Box"
                          value={product.specs.quantityPerBox}
                        />
                      )}
                    {product.specs?.weightPerBox &&
                      product.specs.weightPerBox !== "—" && (
                        <SpecRow
                          label="Weight/Box"
                          value={product.specs.weightPerBox}
                        />
                      )}
                    {product.specs?.momentOfInertia &&
                      product.specs.momentOfInertia !== "—" && (
                        <SpecRow
                          label="Inertia"
                          value={product.specs.momentOfInertia}
                        />
                      )}
                    {product.specs?.profileSurface &&
                      product.specs.profileSurface !== "—" && (
                        <SpecRow
                          label="Surface"
                          value={product.specs.profileSurface}
                        />
                      )}
                    {product.specs?.application && (
                      <SpecRow
                        label="Application"
                        value={product.specs.application}
                      />
                    )}
                  </div>

                  {/* FEATURES LIST */}
                  {product.features?.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-gray-600">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* DESCRIPTION */}
                  {product.description && (
                    <p className="mt-3 text-xs leading-5 text-gray-500">
                      {product.description}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PRODUCT DETAIL POPUP */}
      {selectedProduct && (
        <ProductPopup
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};

// ==========================================
// SMALL HELPER FOR SPEC ROWS
// ==========================================

const SpecRow = ({ label, value }) => (
  <div className="flex justify-between gap-3">
    <span className="font-medium text-gray-500">{label}:</span>
    <span className="text-right text-gray-800">{value}</span>
  </div>
);

export default AluminiumProfile;