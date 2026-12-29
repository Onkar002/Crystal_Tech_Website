import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";

import crystal from "../../assets/crystal_tech_logo.png";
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
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const categoryHref = (category) =>
  `/products?category=${encodeURIComponent(category)}`;

// Defined outside Navbar so it is not recreated on every render
const ThemeButton = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label="Toggle dark and light mode"
    title={theme === "dark" ? "Light Mode" : "Dark Mode"}
    className="flex items-center justify-center w-10 h-10 rounded-full
    bg-gray-100 dark:bg-white/10
    border border-gray-200 dark:border-white/15
    text-[#1f3f94] dark:text-[#f7941d]
    hover:scale-105 transition duration-300"
  >
    {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
  </button>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Separate states so the desktop and mobile menus don't interfere
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const navRef = useRef(null);
  const openedByHover = useRef(false);

  const { theme, toggleTheme } = useTheme();

  const closeMenus = () => {
    openedByHover.current = false;
    setIsOpen(false);
    setDesktopProductsOpen(false);
    setMobileProductsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const linkClass = `text-sm xl:text-base font-medium
    text-[#1f3f94] dark:text-blue-100 hover:text-[#f7941d] transition`;

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full
      bg-white dark:bg-[#0f2157]
      border-b-4 border-[#f7941d]
      shadow-sm transition-colors duration-300"
    >
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between min-h-[76px] lg:min-h-[85px]">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0" onClick={closeMenus}>
            <img
              src={crystal}
              alt="Crystal Technology logo"
              className="h-14 w-auto object-contain rounded-md  dark:p-1"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            <a href="/" className={linkClass}>
              Home
            </a>

            {/* Products: no "relative" here, so the panel centres on the navbar */}
            <div
              className="flex items-center h-[85px]"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  openedByHover.current = true;
                  setDesktopProductsOpen(true);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  openedByHover.current = false;
                  setDesktopProductsOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() =>
                  // A click must not close a menu that hover just opened
                  setDesktopProductsOpen((prev) =>
                    openedByHover.current ? true : !prev
                  )
                }
                className={`flex items-center gap-1.5 ${linkClass}`}
                aria-expanded={desktopProductsOpen}
              >
                Products
                <ChevronDown
                  size={17}
                  className={`transition-transform duration-300 ${
                    desktopProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {desktopProductsOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2
                  w-[min(94vw,1250px)]
                  bg-white dark:bg-[#0f2157]
                  border border-gray-100 dark:border-white/10
                  shadow-2xl rounded-b-xl"
                >
                  <div className="p-4 sm:p-6">
                    <div className="mb-5">
                      <h2 className="text-xl sm:text-2xl font-semibold text-[#1f3f94] dark:text-white">
                        All Categories
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Explore our complete range of industrial products.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 xl:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto pr-2">
                      {categories.map((category) => (
                        <a
                          key={category}
                          href={categoryHref(category)}
                          onClick={closeMenus}
                          className="flex items-center min-h-10
                          bg-gray-100 dark:bg-white/10
                          text-[#1f3f94] dark:text-blue-100
                          hover:bg-[#1f3f94] hover:text-white dark:hover:bg-[#f7941d] dark:hover:text-[#0f2157]
                          text-sm px-3 py-2.5 rounded-md transition duration-200"
                        >
                          {category}
                        </a>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-200 dark:border-white/15">
                      <a
                        href="/products"
                        onClick={closeMenus}
                        className="text-[#1f3f94] dark:text-[#f7941d] font-semibold text-sm hover:underline"
                      >
                        View All Products →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={linkClass}>
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <ThemeButton theme={theme} onToggle={toggleTheme} />
            <a
              href="/contact"
              className="inline-flex items-center justify-center
              bg-[#f7941d] text-[#0f2157] px-5 xl:px-6 py-3
              rounded-full text-sm font-semibold hover:bg-[#ffab47] transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeButton theme={theme} onToggle={toggleTheme} />
            <button
              type="button"
              onClick={() => {
                setIsOpen((prev) => !prev);
                setMobileProductsOpen(false);
              }}
              className="p-2 text-gray-800 dark:text-white hover:text-[#f7941d]"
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
          className="lg:hidden bg-white dark:bg-[#0f2157]
          border-t border-gray-100 dark:border-white/10 shadow-lg"
        >
          <div className="max-h-[calc(100dvh-76px)] overflow-y-auto px-5 sm:px-8 py-5">
            <div className="flex flex-col gap-1">
              <a
                href="/"
                onClick={closeMenus}
                className="py-3 font-medium text-[#1f3f94] dark:text-blue-100
                hover:text-[#f7941d] border-b border-gray-100 dark:border-white/10"
              >
                Home
              </a>

              {/* Mobile Products */}
              <div className="border-b border-gray-100 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between
                  py-3 font-medium text-[#1f3f94] dark:text-blue-100 hover:text-[#f7941d]"
                  aria-expanded={mobileProductsOpen}
                >
                  Products
                  <ChevronDown
                    size={19}
                    className={`transition-transform duration-300 ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileProductsOpen && (
                  <div className="pb-4">
                    <h3 className="text-base font-semibold text-[#1f3f94] dark:text-white mb-3">
                      All Categories
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[55vh] overflow-y-auto pr-1">
                      {categories.map((category) => (
                        <a
                          key={category}
                          href={categoryHref(category)}
                          onClick={closeMenus}
                          className="bg-gray-100 dark:bg-white/10
                          text-[#1f3f94] dark:text-blue-100
                          text-xs sm:text-sm p-3 rounded-md
                          hover:bg-[#1f3f94] hover:text-white dark:hover:bg-[#f7941d] dark:hover:text-[#0f2157] transition"
                        >
                          {category}
                        </a>
                      ))}
                    </div>

                    <a
                      href="/products"
                      onClick={closeMenus}
                      className="inline-block mt-4 text-[#1f3f94] dark:text-[#f7941d] font-semibold text-sm"
                    >
                      View All Products →
                    </a>
                  </div>
                )}
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenus}
                  className="py-3 font-medium text-[#1f3f94] dark:text-blue-100
                  hover:text-[#f7941d] border-b border-gray-100 dark:border-white/10"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/contact"
                onClick={closeMenus}
                className="mt-4 bg-[#f7941d] text-[#0f2157] text-center
                px-5 py-3 rounded-full font-semibold hover:bg-[#ffab47] transition"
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