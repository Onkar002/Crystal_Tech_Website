import React from "react";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import crystal from "../../assets/crystal_tech_logo.png";

// Replace these with your real details
const EMAIL = "info@example.com";
const PHONE = "+91 98765 43210";
const WHATSAPP = "919876543210"; // country code + number, digits only
const ADDRESS = "Pune, Maharashtra, India";
const MESSAGE = "Hello Crystal Technology, I would like a quote.";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const products = [
  "Aluminium Profiles",
  "Linear Bearings",
  "Ball Screws",
  "Linear Guideway",
  "Aluminium Accessories",
];

const contacts = [
  { icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, text: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: MapPin, text: ADDRESS },
];

// Logo colours: blue #1f3f94, orange #f7941d
const linkClass = "text-blue-100 hover:text-[#f7941d] transition-colors";

const Column = ({ title, children }) => (
  <div>
    <h3 className="text-base font-semibold text-white">{title}</h3>
    <span className="block w-10 h-0.5 bg-[#f7941d] mt-2 mb-5" />
    {children}
  </div>
);

const Footer = () => (
  <>
    <footer className="bg-[#0f2157] text-white">
      {/* Call to action */}
      <div className="bg-[#f7941d] text-[#0f2157]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold">Need a part for your machine?</h2>
            <p className="mt-1 text-sm font-medium">
              Send us your size and quantity, and ask for a quote.
            </p>
          </div>
          <a
            href="/contact"
            className="self-start md:self-auto bg-[#1f3f94] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#0f2157] transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 py-14">
          <div>
            {/* White card keeps the blue lettering readable */}
            <a href="/" className="inline-block  rounded-lg p-3">
              <img src={crystal} alt="Crystal Technology logo" className="h-16 w-auto object-contain" />
            </a>
            <p className="text-blue-100 text-sm leading-7 mt-4 max-w-xs">
              Your trusted partner for industrial products, precision
              components and engineering solutions.
            </p>
          </div>

          <Column title="Quick Links">
            <ul className="space-y-3 text-sm">
              {quickLinks.map(({ name, href }) => (
                <li key={name}>
                  <a href={href} className={linkClass}>{name}</a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Our Products">
            <ul className="space-y-3 text-sm">
              {products.map((name) => (
                <li key={name}>
                  <a href={`/products?category=${encodeURIComponent(name)}`} className={linkClass}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Contact Us">
            <ul className="space-y-4 text-sm">
              {contacts.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-white/10 text-[#f7941d]">
                    <Icon size={16} />
                  </span>
                  {href ? (
                    <a href={href} className={`${linkClass} break-all`}>{text}</a>
                  ) : (
                    <span className="text-blue-100">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </Column>
        </div>

        {/* Extra bottom padding so the WhatsApp button does not cover content */}
        <div className="border-t border-white/15 pt-6 pb-24 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-200 text-sm text-center">
            © {new Date().getFullYear()} Crystal Technology. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`flex items-center gap-2 text-sm ${linkClass}`}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>

    {/* Floating WhatsApp button */}
    <a
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25d366] text-white shadow-lg hover:scale-110 transition-transform focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
    >
      <FaWhatsapp size={32} />
    </a>
  </>
);

export default Footer;