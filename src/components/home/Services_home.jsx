import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle, Cog, Cylinder, Frame,
  Mail, MapPin, Phone, Table2, Wrench, Zap,
} from "lucide-react";

const services = [
  {
    icon: Frame,
    title: "Aluminium Profiles",
    description: "T-slot and V-slot profiles from 20×20 upwards, including wide sections up to 80×160.",
  },
  {
    icon: Wrench,
    title: "Profile Accessories",
    description: "End caps, T-nuts, screws, brackets, connectors, hinges, handles and levelling bases.",
  },
  {
    icon: Cog,
    title: "Linear Motion Products",
    description: "Linear bearings, shaft supports, guideways, ball screws and ball screw support units.",
  },
  {
    icon: Cylinder,
    title: "Chrome Rods",
    description: "Hard chrome and induction chrome rods for linear motion applications.",
  },
  {
    icon: Table2,
    title: "Assembly Tables",
    description: "Aluminium profile based work tables for assembly operations.",
  },
  {
    icon: Zap,
    title: "ESD Safe Workstations",
    description: "Workbenches for areas where static-sensitive parts are handled.",
  },
];

const reasons = [
  "Established in 2019",
  "Manufacturer, wholesaler and trader",
  "Products inspected to maintain quality",
  "Profiles, accessories and motion parts from one source",
];

const phones = ["+91 91681 69106", "+91 93736 13692"];
const emails = ["crystaltech83@gmail.com", "crystaltech13@gmail.com"];

const button =
  "inline-flex items-center gap-2 rounded-lg bg-[#f7941d] px-6 py-3 font-bold text-[#0f2157] transition-colors hover:bg-[#ffab47]";

function Services_home() {
  return (
    <main className="theme-bg theme-text w-full">
      <section className="border-b-4 border-[#f7941d] bg-[#0f2157] px-5 py-16 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-[#f7941d]">What We Do</p>
        <h1 className="mt-3 text-3xl font-bold md:text-5xl">Our Services</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
          Manufacturing, wholesale and trading of aluminium profiles, linear motion
          products and industrial workstations.
        </p>
        <Link to="/contact" className={`${button} mt-7`}>
          Get In Touch <ArrowRight size={18} />
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold md:text-3xl">What We Offer</h2>
        <span className="mt-3 block h-1 w-16 bg-[#f7941d]" />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-[#f7941d]/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-900"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7941d]/15 text-[#f7941d]">
                <Icon size={26} />
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#0f2157] dark:text-white">{title}</h3>
              <p className="mt-2 flex-1 leading-7 text-gray-600 dark:text-gray-300">{description}</p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-[#c26a00] hover:underline dark:text-[#f7941d]"
              >
                Enquire Now <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0f2157] px-5 py-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Why Choose Us</h2>
            <ul className="mt-6 space-y-4">
              {reasons.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="shrink-0 text-[#f7941d]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <address className="space-y-4 rounded-2xl bg-white/10 p-6 not-italic">
            <h2 className="text-xl font-bold">Contact Us</h2>
            <p className="flex items-start gap-3">
              <MapPin className="shrink-0 text-[#f7941d]" />
              Yogita Heights, SR No 8/3, Ground Floor, Near Yogesh Washing Centre, Benkar
              Mala, Pari Company Road, Dhayari, Pune, Maharashtra 411041
            </p>
            {phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-[#f7941d]">
                <Phone className="shrink-0 text-[#f7941d]" /> {phone}
              </a>
            ))}
            {emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="flex items-center gap-3 break-all hover:text-[#f7941d]">
                <Mail className="shrink-0 text-[#f7941d]" /> {email}
              </a>
            ))}
          </address>
        </div>
      </section>
    </main>
  );
}

export default Services_home;