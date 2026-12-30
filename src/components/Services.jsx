import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cog, Cylinder, Frame, Table2, Wrench, Zap } from "lucide-react";
import Header2 from "../assets/headerimg/Header2.jpg";

const services = [
  { icon: Frame, title: "Aluminium Profiles", text: "T-slot and V-slot profiles from 20×20 upwards, including wide sections up to 80×160." },
  { icon: Wrench, title: "Profile Accessories", text: "End caps, T-nuts, screws, brackets, connectors, hinges, handles and levelling bases." },
  { icon: Cog, title: "Linear Motion Products", text: "Linear bearings, shaft supports, guideways, ball screws and support units." },
  { icon: Cylinder, title: "Chrome Rods", text: "Hard chrome and induction chrome rods for linear motion applications." },
  { icon: Table2, title: "Assembly Tables", text: "Work tables for assembly operations." },
  { icon: Zap, title: "ESD Safe Workstations", text: "Workbenches for areas where static-sensitive parts are handled." },
];

const ranges = [
  { name: "Induction Rods", models: "6 mm to 100 mm diameter" },
  { name: "Linear Bearings", models: "LM, LMF, LMK, LMH and SC series" },
  { name: "Shaft Supports", models: "SBR, SK and SHF series" },
  { name: "Linear Guideways", models: "HGH, HGW and MGN series" },
  { name: "Ball Screws & Nuts", models: "FSKW, SSVW, FSIN and FSIW series" },
  { name: "Support Units", models: "BK and BF series" },
];

const Services = () => (
  <main className="theme-bg theme-text min-h-screen">
    {/* Header with background image */}
    <section className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-b-4 border-[#f7941d] bg-[#0f2157] px-6 py-16 text-center text-white lg:min-h-[420px]">
      <img
        src={Header2}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Dark blue overlay so the text stays readable */}
      <div className="absolute inset-0 bg-[#0f2157]/70" />

      <div className="relative">
        <h1 className="text-3xl font-bold md:text-5xl">Our Services</h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
          Manufacturer, wholesaler and trader of aluminium profiles, linear motion
          products and industrial workstations since 2019.
        </p>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ icon: Icon, title, text }) => (
        <article
          key={title}
          className="rounded-2xl border border-[#f7941d]/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f7941d]/15 text-[#f7941d]">
            <Icon size={24} />
          </span>
          <h2 className="mt-4 text-xl font-bold text-[#0f2157] dark:text-white">{title}</h2>
          <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">{text}</p>
        </article>
      ))}
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-16">
      <h2 className="text-2xl font-bold">Linear Motion Range</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ranges.map(({ name, models }) => (
          <li key={name} className="rounded-xl border-t-4 border-[#f7941d] bg-white p-5 shadow-sm dark:bg-neutral-900">
            <h3 className="font-bold text-[#0f2157] dark:text-white">{name}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{models}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Please confirm current availability and specifications before ordering.
      </p>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#f7941d] px-7 py-3 font-bold text-[#0f2157] hover:bg-[#ffab47]">
          Discuss your requirement <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </main>
);

export default Services;