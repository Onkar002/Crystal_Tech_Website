
import React from "react";
import { Target, Eye, Award } from "lucide-react";

const About = () => {
  const values = [
    { icon: Target, title: "Our Mission", description: "To provide reliable industrial products and engineering solutions." },
    { icon: Eye, title: "Our Vision", description: "To become a trusted partner for industrial component requirements." },
    { icon: Award, title: "Our Values", description: "Quality, customer satisfaction and continuous improvement." },
  ];

  return (
    <div className="theme-bg theme-text min-h-screen">
      <section className="theme-section text-center px-6 py-20">
        <h1 className="text-4xl font-bold">About Crystal Tech</h1>
        <p className="theme-muted mt-4 max-w-2xl mx-auto">
          Learn about our approach to industrial products and engineering solutions.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl font-bold mb-5">Who We Are</h2>
          <p className="theme-muted leading-8">
            Crystal Tech focuses on industrial components, aluminium profiles
            and precision motion products. We aim to support businesses with
            suitable products and dependable service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="theme-card p-8 rounded-xl">
                <Icon size={35} className="text-blue-600 mb-5" />
                <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                <p className="theme-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default About;
