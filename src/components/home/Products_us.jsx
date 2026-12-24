
import React from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const products = [
    { name: "Aluminium Profiles", description: "Strong modular aluminium framing solutions." },
    { name: "Linear Bearings", description: "Smooth and precise linear movement." },
    { name: "Ball Screws", description: "Precision motion transmission components." },
    { name: "Jaw Couplings", description: "Reliable mechanical power transmission." },
    { name: "Linear Guideways", description: "Accurate and stable guided movement." },
    { name: "Caster Wheels", description: "Industrial mobility solutions." },
    { name: "Assembly Tables", description: "Flexible industrial workstation systems." },
    { name: "Industrial Accessories", description: "Components for industrial applications." },
  ];

  return (
    <div className="theme-bg theme-text min-h-screen">
      <section className="theme-section px-6 py-20 text-center">
        <h1 className="text-4xl font-bold">Our Products</h1>
        <p className="theme-muted mt-4">
          Explore our range of industrial products and components.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="theme-card rounded-xl p-6 hover:-translate-y-1 transition"
            >
              <div className="h-36 theme-section rounded-lg mb-5 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-3xl">
                  CT
                </span>
              </div>

              <h2 className="font-semibold text-lg">{product.name}</h2>
              <p className="theme-muted text-sm mt-3">
                {product.description}
              </p>

              <Link
                to="/contact"
                className="inline-block mt-5 text-blue-600 font-semibold"
              >
                Enquire Now →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
