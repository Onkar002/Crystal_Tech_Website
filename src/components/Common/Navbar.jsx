
import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";

import logo from "../../assets/logo.png";
import { useTheme } from "../../context/ThemeContext";

const categories = [
  "Linear Bearings",
  "Ball Screws",
  "Flexible Shaft Couplings",
  "Aluminium Profiles",
  "Jaw Couplings",
  "Pivot Hinges",
  "Rod Ends",
  "Assembly Table",
  "Track Roller",
  "Leveling Pad",
  "Linear Guideway",
  "Aluminum Section",
  "Linear Bush Bearings",
  "Ball Screw Support",
  "Sliding Table",
  "Caster Wheels",
  "Bolts",
  "Allen Bolt",
  "Angle Brackets",
  "Linear Motion System",
  "Plastic Handles",
  "Round Head Bolts",
  "Plastic End Caps",
  "Corner Bracket",
  "Nylon Casters",
  "Aluminium Accessories",
  "PU Casters",
  "Four Wheel Caster",
  "Linear Motion Bush",
  "THK Screws",
  "Door Hinges",
  "Square Nuts",
  "Lead Screw",
  "Ball Screw Actuators",
  "Linear Shaft",
  "Ratchet Handle",
  "Slide Rail",
  "Industrial Aluminium Profile",
  "Hard Chrome Plates",
  "Guide Block",
  "ESD Workstations",
  "Pivot Bracket",
  "Hammer Nuts",
  "Hiwin Ball Screws",
  "Aluminium Hand Wheel",
  "Heavy Duty Casters",
  "Aluminum Connectors",
  "T-nut",
  "Base Plates",
  "Linear Slides",
  "Rod End Bearings",
  "T Bolt",
  "Linear Bush",
  "Bakelite Knobs",
  "Guide Rail",
  "Industrial Workstation",
  "Hard Chrome Shaft",
  "T-Bolt Clamps",
  "Precision Locknut",
  "Plastic Door Handles",
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const menuRef = useRef(null);

  const { theme, toggleTheme } = useTheme();

  const closeMenus = () => {
    setIsOpen(false);
    setProductOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setProductOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const ThemeButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark and light mode"
      title={theme === "dark" ? "Light Mode" : "Dark Mode"}
      className="flex items-center justify-center w-10 h-10 rounded-full
      bg-gray-100 dark:bg-gray-800
      border border-gray-200 dark:border-gray-700
      text-gray-800 dark:text-yellow-400
      hover:scale-105 transition duration-300"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );

  return (
    <nav
      className="sticky top-0 z-50 w-full
      bg-white dark:bg-gray-950
      border-b border-gray-100 dark:border-gray-800
      shadow-sm transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between min-h-[76px] lg:min-h-[85px]">

          {/* Logo */}
          <a
            href="/"
            className="flex items-center shrink-0"
            onClick={closeMenus}
          >
            <img
              src={logo}
              alt="Crystal Tech Logo"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            <a
              href="/"
              className="text-sm xl:text-base font-medium
              text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
            >
              Home
            </a>

            {/* Products */}
            <div
              className="relative flex items-center h-[85px]"
              ref={menuRef}
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductOpen((prev) => !prev)}
                className="flex items-center gap-1.5 text-sm xl:text-base
                font-medium text-gray-700 dark:text-gray-200
                hover:text-blue-600 transition"
                aria-expanded={productOpen}
              >
                Products
                <ChevronDown
                  size={17}
                  className={`transition-transform duration-300 ${
                    productOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2
                  w-[min(94vw,1250px)]
                  bg-white dark:bg-gray-900
                  border border-gray-100 dark:border-gray-800
                  shadow-2xl rounded-b-xl"
                >
                  <div className="p-4 sm:p-6">
                    <div className="mb-5">
                      <h2 className="text-xl sm:text-2xl font-semibold
                      text-gray-900 dark:text-white">
                        All Categories
                      </h2>

                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Explore our complete range of industrial products.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4
                    gap-2 sm:gap-3 max-h-[65vh] overflow-y-auto pr-2">
                      {categories.map((category) => (
                        <a
                          key={category}
                          href={`/products?category=${encodeURIComponent(category)}`}
                          onClick={closeMenus}
                          className="flex items-center min-h-10
                          bg-gray-100 dark:bg-gray-800
                          text-gray-700 dark:text-gray-200
                          hover:bg-blue-600 hover:text-white
                          text-xs sm:text-sm px-3 py-2.5
                          rounded-md transition duration-200"
                        >
                          {category}
                        </a>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <a
                        href="/products"
                        onClick={closeMenus}
                        className="text-blue-600 font-semibold text-sm hover:underline"
                      >
                        View All Products →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Other Links */}
            {navLinks.slice(1).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm xl:text-base font-medium
                text-gray-700 dark:text-gray-200
                hover:text-blue-600 transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <ThemeButton />

            <a
              href="/contact"
              className="inline-flex items-center justify-center
              bg-blue-600 text-white px-5 xl:px-6 py-3
              rounded-full text-sm font-semibold
              hover:bg-blue-700 transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeButton />

            <button
              type="button"
              onClick={() => {
                setIsOpen((prev) => !prev);
                setProductOpen(false);
              }}
              className="p-2 text-gray-800 dark:text-white hover:text-blue-600"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={27} /> : <Menu size={27} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          className="lg:hidden bg-white dark:bg-gray-950
          border-t border-gray-100 dark:border-gray-800 shadow-lg"
        >
          <div className="max-h-[calc(100vh-76px)] overflow-y-auto px-5 sm:px-8 py-5">
            <div className="flex flex-col gap-1">

              <a
                href="/"
                onClick={closeMenus}
                className="py-3 font-medium text-gray-700 dark:text-gray-200
                hover:text-blue-600 border-b border-gray-100 dark:border-gray-800"
              >
                Home
              </a>

              {/* Mobile Products */}
              <div className="border-b border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setProductOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between
                  py-3 font-medium text-gray-700 dark:text-gray-200
                  hover:text-blue-600"
                  aria-expanded={productOpen}
                >
                  Products
                  <ChevronDown
                    size={19}
                    className={`transition-transform duration-300 ${
                      productOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {productOpen && (
                  <div className="pb-4">
                    <h3 className="text-base font-semibold
                    text-gray-900 dark:text-white mb-3">
                      All Categories
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2
                    max-h-[55vh] overflow-y-auto pr-1">
                      {categories.map((category) => (
                        <a
                          key={category}
                          href={`/products?category=${encodeURIComponent(category)}`}
                          onClick={closeMenus}
                          className="bg-gray-100 dark:bg-gray-800
                          text-gray-700 dark:text-gray-200
                          text-xs sm:text-sm p-3 rounded-md
                          hover:bg-blue-600 hover:text-white transition"
                        >
                          {category}
                        </a>
                      ))}
                    </div>

                    <a
                      href="/products"
                      onClick={closeMenus}
                      className="inline-block mt-4 text-blue-600 font-semibold text-sm"
                    >
                      View All Products →
                    </a>
                  </div>
                )}
              </div>

              {/* Other Links */}
              {navLinks.slice(1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenus}
                  className="py-3 font-medium text-gray-700 dark:text-gray-200
                  hover:text-blue-600 border-b border-gray-100 dark:border-gray-800"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/contact"
                onClick={closeMenus}
                className="mt-4 bg-blue-600 text-white text-center
                px-5 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
