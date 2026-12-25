import React from "react";
import { ArrowRight, Mail, Phone, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
// 1. Put the photo in src/assets, then uncomment the next line
// import ownerPhoto from "../../assets/owner.jpg";

const owner = {
  photo: null, // 2. change null to ownerPhoto
  name: "[Owner Name]",
  role: "Founder, Crystal Tech",
  email: "owner@example.com",
  phone: "+91 00000 00000",
  intro: [
    "Welcome to Crystal Tech. We supply aluminium profiles, automation systems and precision-engineered industrial components.",
    "My aim is simple: understand what each customer is building and help them choose the right parts for it.",
  ],
  quote: "Good engineering starts with listening to the customer.",
};

const Profile = () => (
  <main className="theme-bg theme-text overflow-hidden">
    <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
      {/* LEFT: description */}
      <div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          {owner.name}
        </h1>
        <p className="mt-3 text-lg font-semibold text-blue-600">{owner.role}</p>

        {owner.intro.map((text) => (
          <p key={text} className="theme-muted mt-5 text-lg leading-8 max-w-xl">{text}</p>
        ))}

        <blockquote className="mt-8 border-l-4 border-blue-600 pl-5 text-xl font-medium max-w-xl">
          “{owner.quote}”
        </blockquote>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8">
          <a href={`mailto:${owner.email}`} className="inline-flex items-center gap-2 hover:text-blue-600 break-all">
            <Mail size={18} className="text-blue-600 shrink-0" /> {owner.email}
          </a>
          <a href={`tel:${owner.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-blue-600">
            <Phone size={18} className="text-blue-600 shrink-0" /> {owner.phone}
          </a>
        </div>

        <Link
          to="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-lg font-semibold transition"
        >
          Get In Touch <ArrowRight size={18} />
        </Link>
      </div>

      {/* RIGHT: photo */}
      <div className="relative w-full max-w-md mx-auto lg:ml-auto lg:mr-0 pr-4 pb-4">
        <div className="absolute inset-0 top-8 left-8 rounded-[2rem] rounded-tl-none bg-gradient-to-br from-blue-600 to-blue-950" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-br-none border theme-border bg-slate-200">
          {owner.photo ? (
            <img
              src={owner.photo}
              alt={`${owner.name}, ${owner.role}`}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-slate-500">
              <UserRound size={80} />
              <span>Owner photo</span>
            </div>
          )}
        </div>
      </div>
    </section>
  </main>
);

export default Profile;