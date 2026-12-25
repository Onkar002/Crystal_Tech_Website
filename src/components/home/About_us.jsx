import React, { useState } from "react";
import { Target, Eye, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import workImage from "../../assets/slide3.jpg";

const values = [
  { icon: Target, title: "Our Mission", description: "To provide reliable industrial products and engineering solutions." },
  { icon: Eye, title: "Our Vision", description: "To become a trusted partner for industrial component requirements." },
  { icon: Award, title: "Our Values", description: "Quality, customer satisfaction and continuous improvement." },
];

// Cross-section of a T-slot aluminium profile
const PROFILE =
  "M10 10H78V28H60V38L85 63H115L140 38V28H122V10H190V78H172V60H162L137 85V115L162 140H172V122H190V190H122V172H140V162L115 137H85L60 162V172H78V190H10V122H28V140H38L63 115V85L38 60H28V78H10Z";

const About_us = () => {
  const [active, setActive] = useState(0);
  const { icon: Icon, title, description } = values[active];

  return (
    <main className="theme-bg theme-text overflow-hidden">
      {/* HERO */}
      <section className="bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-none">
              About Crystal Tech
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100 max-w-xl">
              Learn about our approach to industrial products and engineering solutions.
            </p>
          </div>
          <svg viewBox="0 0 200 200" aria-hidden="true" className="md:col-span-2 w-56 sm:w-72 lg:w-80 mx-auto drop-shadow-2xl motion-safe:animate-[spin_40s_linear_infinite]">
            <path d={PROFILE} className="fill-blue-600/30 stroke-blue-200" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="100" cy="100" r="12" className="fill-blue-950 stroke-blue-200" strokeWidth="2" />
          </svg>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative pb-4 pr-4">
          <div className="absolute inset-0 top-6 left-6 border-2 border-blue-600 rounded-3xl" />
          <img src={workImage} alt="Crystal Tech industrial products" className="relative w-full aspect-[4/3] object-cover rounded-3xl rounded-tl-none shadow-xl" />
        </div>
        <div>
          <h2 className="text-3xl md:text-5xl font-bold">Who We Are</h2>
          <p className="theme-muted mt-6 text-lg leading-9">
            Crystal Tech focuses on industrial components, aluminium profiles and precision motion products. We aim to support businesses with suitable products and dependable service.
          </p>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="theme-card border theme-border rounded-3xl overflow-hidden grid md:grid-cols-5">
          <div className="md:col-span-2 flex flex-col">
            {values.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex items-center gap-4 text-left px-7 py-7 text-xl font-bold border-b theme-border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-400 ${
                  active === i ? "bg-blue-600 text-white pl-10" : "hover:pl-10"
                }`}
              >
                <item.icon size={26} />
                {item.title}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="md:col-span-3 relative min-h-[280px] flex flex-col justify-center p-8 md:p-14">
            <Icon size={220} className="absolute -right-8 -bottom-8 text-blue-600/10" aria-hidden="true" />
            <h3 className="relative text-blue-600 font-semibold text-lg">{title}</h3>
            <p className="relative mt-4 text-2xl md:text-4xl font-semibold leading-snug">{description}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <h2 className="text-2xl md:text-3xl font-bold">Tell us what you are building.</h2>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About_us;