import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import tables from "../../assets/tables.jpg";
import linearMotion from "../../assets/linear-motion.jpg";
import accessories from "../../assets/accessories.jpg";
import profiles from "../../assets/profiles.jpg";

const products = [
  
  { name: "Aluminium Profiles", image: profiles, description: "Strong modular profiles for frames and structures." },
  { name: "Aluminium Profile Accessories", image: accessories, description: "Brackets, hinges, handles and fasteners for profile frames." },
  { name: "Assembly / ESD Safe Tables", image: tables, description: "Sturdy workstations for assembly and ESD safe work." },
  { name: "Linear Motion Products", image: linearMotion, description: "Guideways and blocks for smooth, precise movement." },
  
  
];

const Products = () => (
  <div className="theme-bg theme-text min-h-screen">
    <section className="bg-[#0f2157] text-white border-b-4 border-[#f7941d] px-6 py-16 text-center">
      <h1 className="text-4xl md:text-5xl font-bold">Our Products</h1>
      <p className="mt-4 text-blue-100">
        Explore our range of industrial products and components.
      </p>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {products.map(({ name, image, description }) => (
          <article
            key={name}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#f7941d] bg-white dark:bg-[#0f2157] hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <div className="aspect-square bg-white overflow-hidden">
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <h2 className="bg-[#f7941d] text-[#0f2157] text-center font-bold uppercase px-4 py-4 min-h-[80px] flex items-center justify-center">
              {name}
            </h2>

            <div className="flex flex-col flex-1 p-5 text-center">
              <p className="theme-muted text-sm leading-6 flex-1">{description}</p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center justify-center gap-2 bg-[#0f2157] dark:bg-white text-white dark:text-[#0f2157] hover:bg-[#1f3f94] dark:hover:bg-blue-100 rounded-lg py-3 font-semibold transition-colors"
              >
                Enquire Now <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);

export default Products;