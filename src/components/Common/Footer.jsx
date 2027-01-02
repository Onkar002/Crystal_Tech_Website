import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import crystal from "../../assets/crystal_tech_logo.png";
import FloatingSocials from "./FloatingSocials";
import { Phone, ArrowUpRight } from "lucide-react";

const WHATSAPP = "919876543210";
const MESSAGE = "Hello Crystal Technology, I would like to know more about your products.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`;

const columns = [
  {
    title: "Pages",
    links: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Events", href: "/events" },
      { name: "Blogs", href: "/blogs" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Socials",
    // Replace "#" with your real profile URLs
    links: [
      { name: "Facebook", href: "#" },
      { name: "Instagram", href: "#" },
      { name: "Twitter", href: "#" },
      { name: "LinkedIn", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const FooterColumn = ({ title, links }) => (
  <nav aria-label={title}>
    <h3 className="text-base font-bold text-[#0f2157] dark:text-white">{title}</h3>
    <span className="mt-3 mb-6 block h-[3px] w-8 rounded-full bg-[#f7941d]" />
    <ul className="space-y-3.5">
      {links.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            className="group inline-flex items-center text-[15px] text-[#0f2157]/70 dark:text-white/70 hover:text-[#f7941d] dark:hover:text-[#f7941d] transition-colors duration-300"
          >
            <span className="h-[2px] w-0 bg-[#f7941d] transition-all duration-300 group-hover:w-4 group-hover:mr-2" />
            {link.name}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => (
  <>
    <footer className="relative overflow-hidden bg-white dark:bg-[#0f2157] border-b-4 border-[#f7941d]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 pt-16">
        {/* Call to action band */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0f2157] dark:bg-white px-7 py-10 sm:px-12 flex flex-col md:flex-row md:items-center md:justify-between gap-7">
          <span className="absolute inset-y-0 left-0 w-2 bg-[#f7941d]" />
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white dark:text-[#0f2157]">
              Looking for the right technology?
            </h2>
            <p className="mt-2 text-white/70 dark:text-[#0f2157]/70">
              Talk to our team about our products.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#f7941d] px-7 py-4 font-bold text-[#0f2157] shadow-lg shadow-[#f7941d]/30 transition-transform duration-300 hover:-translate-y-1"
          >
            <FaWhatsapp className="text-xl" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Brand and link columns */}
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-8 gap-y-12 py-16">
          <div className="col-span-2 lg:col-span-1">
            <a href="/" className="inline-block rounded-xl dark:bg-white dark:px-4 dark:py-3">
              <img src={crystal} alt="Crystal Technology" className="h-12 w-auto object-contain" />
            </a>
            <p className="mt-6 max-w-xs leading-relaxed text-[#0f2157]/70 dark:text-white/70">
              Get in touch with Crystal Technology to learn more about what we offer.
            </p>
          </div>

          {columns.map((column) => (
            <FooterColumn key={column.title} {...column} />
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-[#0f2157]/10 dark:border-white/15 py-6 text-center sm:text-left text-sm text-[#0f2157]/60 dark:text-white/60">
          © {new Date().getFullYear()} Crystal Technology. All rights reserved.
        </div>

        {/* Large brand watermark */}
        <div aria-hidden="true" className="flex justify-center overflow-hidden pb-5 select-none pointer-events-none">
          <span className="whitespace-nowrap text-[clamp(34px,10.5vw,150px)] font-extrabold leading-none tracking-[-0.06em] text-[#0f2157]/[0.06] dark:text-white/[0.07]">
            Crystal Technology
          </span>
        </div>
      </div>
    </footer>

    {/* Floating Call Button */}

{/* Premium Floating Call Button */}

   <a
      href="tel:+919168169106"
      aria-label="Call Crystal Technology"
      title="Call Crystal Technology"
      className="group fixed z-[999]
        right-[calc(1rem+env(safe-area-inset-right,0px))]
        bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))]
        sm:right-[calc(1.75rem+env(safe-area-inset-right,0px))]
        sm:bottom-[calc(6rem+env(safe-area-inset-bottom,0px))]
        flex items-center gap-0 sm:gap-3
        rounded-full border border-white/40
        bg-gradient-to-r from-[#f7941d] to-[#ffad42]
        p-1.5 sm:py-2 sm:pl-3 sm:pr-5
        shadow-[0_8px_30px_rgba(247,148,29,0.30)]
        backdrop-blur-xl
        transition-all duration-500 ease-out
        hover:-translate-y-1 hover:scale-105
        hover:shadow-[0_12px_35px_rgba(247,148,29,0.45)]
        active:scale-95
        focus-visible:outline focus-visible:outline-4
        focus-visible:outline-offset-2 focus-visible:outline-[#0f2157]
        motion-reduce:transition-none motion-reduce:hover:transform-none
        print:hidden"
    >
      {/* Phone icon */}
      <span
        className="relative flex h-11 w-11 shrink-0 items-center justify-center
          rounded-full bg-[#0f2157] text-white shadow-lg
          transition-transform duration-300
          group-hover:rotate-12 group-hover:scale-105"
      >
        <Phone className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2.5} />
        <span
          className="absolute right-1 top-1 h-2.5 w-2.5
            rounded-full border-2 border-[#0f2157] bg-green-400"
        />
      </span>

      {/* Text: hidden on phones */}
      <span className="hidden sm:flex flex-col whitespace-nowrap leading-tight">
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0f2157]/80">
          Need Assistance?
        </span>
        <span className="mt-0.5 text-sm lg:text-base font-extrabold tracking-wide text-[#0f2157]">
          Call Us Now
        </span>
      </span>

      {/* Arrow: hidden on phones */}
      <span
        className="ml-1 hidden sm:block text-[#0f2157]
          transition-transform duration-300 group-hover:translate-x-1"
      >
        <ArrowUpRight size={18} />
      </span>
    </a>


    {/* Floating WhatsApp button */}
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[999] flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110 active:scale-95"
    >
      <FaWhatsapp className="text-2xl sm:text-3xl" />
    </a>

    <FloatingSocials />
  </>
);

export default Footer;