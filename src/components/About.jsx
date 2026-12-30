import React from "react";
import { Link } from "react-router-dom";
import { Eye, Target, CheckCircle2, ArrowRight } from "lucide-react";
import Header1 from "../assets/headerimg/Header1.jpg";

const products = [
  "Aluminium Profiles",
  "Aluminium Accessories",
  "Linear Motion Products",
  "Hard Chrome Rods",
  "Assembly Tables",
  "ESD Safe Workbenches",
];

const statements = [
  {
    icon: Eye,
    title: "Our Vision",
    text: "Empowering innovation through precision engineering, our aluminium profile and accessories manufacturing company envisions a future where seamless integration and sustainable solutions redefine industries worldwide, driving progress and prosperity.",
  },
  {
    icon: Target,
    title: "Our Mission",
    text: "Our mission is to deliver high-quality aluminium profiles and accessories, tailored to meet diverse industry needs. We strive for excellence in innovation, sustainability and customer satisfaction, driving growth and success.",
  },
];

function About() {
  return (
    <main className="theme-bg theme-text">
      {/* Page heading with background image */}
      <section
        className="relative bg-[#0f2157] bg-cover bg-center text-white border-b-4 border-[#f7941d] px-6 py-24 lg:py-32"
        style={{ backgroundImage: `url(${Header1})` }}
      >
        {/* Dark blue overlay so the text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2157]/95 via-[#0f2157]/75 to-[#0f2157]/30" />

        <div className="relative max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold">About Crystal Technology</h1>
          <p className="mt-4 text-blue-100 max-w-2xl leading-7">
            Manufacturer, wholesaler and trader of industrial products since 2019.
          </p>
        </div>
      </section>

      {/* Company */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-[#0f2157] dark:text-white">About Company</h2>
          <span className="block w-16 h-1 bg-[#f7941d] mt-3 mb-6" />
          <p className="theme-muted leading-8">
            Established in 2019, Crystal Technology is a distinguished
            manufacturer, wholesaler and trader of aluminium profiles,
            accessories, linear motion products, hard chrome rods, assembly
            tables, ESD safe workbenches and more.
          </p>
          <p className="theme-muted leading-8 mt-4">
            Our products are acclaimed in the industry for their precision and
            are offered to clients in standard forms. Each one is strictly
            inspected to maintain its quality.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0f2157] border-b-8 border-[#f7941d] p-8 shadow-xl">
          <h3 className="text-xl font-bold text-[#f7941d] mb-6">What We Offer</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {products.map((name) => (
              <li key={name} className="flex items-center gap-3 text-white text-sm">
                <CheckCircle2 size={20} className="shrink-0 text-[#f7941d]" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-8">
        {statements.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            className={`rounded-2xl p-8 ${
              i === 0 ? "bg-[#f7941d] text-[#0f2157]" : "bg-[#0f2157] text-white"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                i === 0 ? "bg-[#0f2157] text-white" : "bg-[#f7941d] text-[#0f2157]"
              }`}
            >
              <Icon size={28} />
            </div>
            <h2 className="text-2xl font-bold mt-5">{title}</h2>
            <p className="leading-8 mt-3">{text}</p>
          </article>
        ))}
      </section>

      {/* Contact */}
      <section className="bg-[#0f2157] border-t-4 border-[#f7941d] px-6 py-14 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Looking for the right product?
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#f7941d] text-[#0f2157] px-8 py-4 rounded-lg font-bold hover:bg-[#ffab47] transition-colors"
        >
          Get In Touch <ArrowRight size={19} />
        </Link>
      </section>
    </main>
  );
}

export default About;