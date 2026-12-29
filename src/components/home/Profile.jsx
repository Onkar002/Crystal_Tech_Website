import React from "react";
import { ArrowRight, Mail, Phone, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
// 1. Put the photo in src/assets, then uncomment the next line
 import profile4 from "../../assets/profile/profile4.jpeg";

const owner = {
  photo: profile4, // 2. change null to ownerPhoto
  name: "Miss Vijaya",
  role: "Founder, Crystal Technology Pune",
  emails: ["crystaltech13@gmail.com", "crystaltech83@gmail.com"],
  phone: "+91 9168169106",
  intro: [
    "Welcome to Crystal Technology. We supply aluminium profiles, automation systems and precision-engineered industrial components.",
    "My aim is simple: understand what each customer is building and help them choose the right parts for it.",
  ],
  quote: "Good engineering starts with listening to the customer.",
};

const contactClass =
  "inline-flex items-center gap-3 min-w-0 hover:text-[#f7941d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f7941d] transition-colors";
const iconClass =
  "w-10 h-10 shrink-0 rounded-full bg-[#f7941d]/15 text-[#f7941d] flex items-center justify-center";

const Profile = () => (
  <main className="theme-bg theme-text overflow-hidden">
    <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
      {/* LEFT: description */}
      <div className="min-w-0">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-[#0f2157] dark:text-white">
          {owner.name}
        </h1>
        <span className="block w-16 h-1 bg-[#f7941d] mt-4" />
        <p className="mt-4 text-lg font-semibold text-[#1f3f94] dark:text-[#f7941d]">
          {owner.role}
        </p>

        {owner.intro.map((text) => (
          <p key={text} className="theme-muted mt-5 text-lg leading-8 max-w-xl">
            {text}
          </p>
        ))}

        <blockquote className="mt-8 border-l-4 border-[#f7941d] pl-5 text-xl font-medium max-w-xl">
          “{owner.quote}”
        </blockquote>

        {/* Contact details: one link per line */}
        <div className="mt-8 flex flex-col items-start gap-4">
          {owner.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className={contactClass}>
              <span className={iconClass}>
                <Mail size={18} />
              </span>
              <span className="min-w-0 break-all">{email}</span>
            </a>
          ))}

          <a href={`tel:${owner.phone.replace(/\s/g, "")}`} className={contactClass}>
            <span className={iconClass}>
              <Phone size={18} />
            </span>
            <span>{owner.phone}</span>
          </a>
        </div>

        <Link
          to="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#f7941d] text-[#0f2157] hover:bg-[#ffab47] px-7 py-4 rounded-lg font-bold transition-colors"
        >
          Get In Touch <ArrowRight size={18} />
        </Link>
      </div>

      {/* RIGHT: photo */}
      <div className="relative w-full max-w-md mx-auto lg:ml-auto lg:mr-0 pr-4 pb-4">
        <div className="absolute inset-0 top-8 left-8 rounded-[2rem] rounded-tl-none bg-[#0f2157] border-b-8 border-r-8 border-[#f7941d]" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-br-none border-2 border-[#f7941d] bg-white">
          {owner.photo ? (
            <img
              src={owner.photo}
              alt={`${owner.name}, ${owner.role}`}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#0f2157]">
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