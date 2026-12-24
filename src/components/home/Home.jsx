
import React from "react";
import { ArrowRight, Settings, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Settings,
      title: "Quality Products",
      description: "Precision-engineered industrial components.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable Solutions",
      description: "Products designed for dependable performance.",
    },
    {
      icon: Truck,
      title: "Fast Support",
      description: "Dedicated assistance for your requirements.",
    },
  ];

  return (
    <div className="theme-bg theme-text">
      <section className="theme-section px-6 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-600 font-semibold mb-4">
            WELCOME TO CRYSTAL TECH
          </p>

          <h1 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
            Precision Industrial Products for Modern Industries
          </h1>

          <p className="theme-muted max-w-2xl mt-6 text-lg leading-8">
            Discover quality aluminium profiles, linear motion systems
            and industrial engineering components.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/products"
              className="bg-blue-600 text-white px-7 py-3 rounded-lg
              inline-flex items-center gap-2 hover:bg-blue-700"
            >
              Explore Products <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="border theme-border px-7 py-3 rounded-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Crystal Tech?
        </h2>

        <div className="grid md:grid-cols-3 gap-7">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="theme-card rounded-xl p-8">
                <Icon size={35} className="text-blue-600 mb-5" />
                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="theme-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
