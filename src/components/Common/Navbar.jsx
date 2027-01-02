import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";

import { Link } from "react-router-dom";
import crystal from "../../assets/crystal_tech_logo.png";
import { useTheme } from "../../context/ThemeContext";

// ======================================================
// PRODUCT CATEGORIES (from Crystal Technology Catalogue)
// ======================================================

const aluminiumProfileSubcategories = [
  { name: "Profile 15x120", slug: "profile-15x120", href: "/aluminiumprofile" },
  { name: "Profile 20x20 T-Slot", slug: "profile-20x20-t-slot", href: "/aluminiumprofile" },
  { name: "Profile 20x20 V-Slot", slug: "profile-20x20-v-slot", href: "/aluminiumprofile" },
  { name: "Profile 20x20 V-Slot (Black)", slug: "profile-20x20-v-slot-black", href: "/aluminiumprofile" },
  { name: "Profile 20x40 T-Slot", slug: "profile-20x40-t-slot", href: "/aluminiumprofile" },
  { name: "Profile 20x40 V-Slot", slug: "profile-20x40-v-slot", href: "/aluminiumprofile" },
  { name: "Profile 20x40 V-Slot (Black)", slug: "profile-20x40-v-slot-black", href: "/aluminiumprofile" },
  { name: "Profile 20x60 T-Slot", slug: "profile-20x60-t-slot", href: "/aluminiumprofile" },
  { name: "Profile 20x80 T-Slot", slug: "profile-20x80-t-slot", href: "/aluminiumprofile" },
  { name: "Profile 30×30 M", slug: "profile-30x30-m", href: "/aluminiumprofile" },
  { name: "Profile 30×30 C.R.", slug: "profile-30x30-cr", href: "/aluminiumprofile" },
  { name: "Profile 30×30 R", slug: "profile-30x30-r", href: "/aluminiumprofile" },
  { name: "Profile 30×30 2C", slug: "profile-30x30-2c", href: "/aluminiumprofile" },
  { name: "Profile 30×30 Square", slug: "profile-30x30-square", href: "/aluminiumprofile" },
  { name: "Profile 40×40 L", slug: "profile-40x40-l", href: "/aluminiumprofile" },
  { name: "Profile 40×40 M", slug: "profile-40x40-m", href: "/aluminiumprofile" },
  { name: "Profile 40×40 M Square", slug: "profile-40x40-m-square", href: "/aluminiumprofile" },
  { name: "Profile 40×40 R", slug: "profile-40x40-r", href: "/aluminiumprofile" },
  { name: "Profile 40×40 (1-Slot)", slug: "profile-40x40-1-slot", href: "/aluminiumprofile" },
  { name: "Profile 40×40 (2-Slot)", slug: "profile-40x40-2-slot", href: "/aluminiumprofile" },
  { name: "Profile 40×40 (3-Slot)", slug: "profile-40x40-3-slot", href: "/aluminiumprofile" },
  { name: "Profile 40×40", slug: "profile-40x40", href: "/aluminiumprofile" },
  { name: "Profile 40×40 H Square", slug: "profile-40x40-h-square", href: "/aluminiumprofile" },
  { name: "Profile 40×80 M", slug: "profile-40x80-m", href: "/aluminiumprofile" },
  { name: "Profile 40×80 H Extra", slug: "profile-40x80-h-extra", href: "/aluminiumprofile" },
  { name: "Profile 40×80 M Square", slug: "profile-40x80-m-square", href: "/aluminiumprofile" },
  { name: "Profile 40×120", slug: "profile-40x120", href: "/aluminiumprofile" },
  { name: "Profile 40×160", slug: "profile-40x160", href: "/aluminiumprofile" },
  { name: "Profile 45×45 M", slug: "profile-45x45-m", href: "/aluminiumprofile" },
  { name: "Profile 45×90", slug: "profile-45x90", href: "/aluminiumprofile" },
  { name: "Profile 45 R", slug: "profile-45-r", href: "/aluminiumprofile" },
  { name: "Profile 50×50", slug: "profile-50x50", href: "/aluminiumprofile" },
  { name: "Profile 60×60 (4-Slot)", slug: "profile-60x60-4-slot", href: "/aluminiumprofile" },
  { name: "Profile 60×60 (8-Slot)", slug: "profile-60x60-8-slot", href: "/aluminiumprofile" },
  { name: "Profile 80×80", slug: "profile-80x80", href: "/aluminiumprofile" },
  { name: "Profile 80×120", slug: "profile-80x120", href: "/aluminiumprofile" },
  { name: "Profile 80×160", slug: "profile-80x160", href: "/aluminiumprofile" },
  { name: "Profile 90×90", slug: "profile-90x90", href: "/aluminiumprofile" },
];

const aluminiumProfileAccessoriesSubcategories = [
  { name: "Endcap", slug: "endcap", href: "/aluminiumprofile" },
  { name: "T-SLOT / COVER STRIP", slug: "t-slot-cover-strip", href: "/aluminiumprofile" },
  { name: "SLIDING T - NUT", slug: "sliding-t-nut", href: "/aluminiumprofile" },
  { name: "BIG SIZE T - NUT", slug: "big-size-t-nut", href: "/aluminiumprofile" },
  { name: "TOP LOADING T - NUT / HAMMER T - NUT", slug: "top-loading-t-nut", href: "/aluminiumprofile" },
  { name: "SPRING T - NUT", slug: "spring-t-nut", href: "/aluminiumprofile" },
  { name: "DIAMOND T - NUT", slug: "diamond-t-nut", href: "/aluminiumprofile" },
  { name: "ALLEN SCREW", slug: "allen-screw", href: "/aluminiumprofile" },
  { name: "ALLEN CSK SCREW", slug: "allen-csk-screw", href: "/aluminiumprofile" },
  { name: "ROUND / BUTTON HEAD SCREW", slug: "round-button-head-screw", href: "/aluminiumprofile" },
  { name: "T BOLT & FLANGE NUT", slug: "t-bolt-flange-nut", href: "/aluminiumprofile" },
  { name: "ANCHOR CONNECTOR", slug: "anchor-connector", href: "/aluminiumprofile" },
  { name: "INNER BRACKET", slug: "inner-bracket", href: "/aluminiumprofile" },
  { name: "ANGLE BRACKET", slug: "angle-bracket", href: "/aluminiumprofile" },
];

const categories = [
  {
    id: "aluminium-profile",
    name: "Aluminium Profile",
    description: "Industrial aluminium extrusion profiles",
    subcategories: aluminiumProfileSubcategories,
  },
  {
    id: "aluminium-profile-accessories",
    name: "Aluminium Profile Accessories",
    description: "Connectors, brackets, fasteners & mounting hardware",
    subcategories: aluminiumProfileAccessoriesSubcategories,
  },
  {
    id: "linear-motion-products",
    name: "Linear Motion Products",
    description: "Linear guide rails, blocks & motion components",
    subcategories: [
      { name: "Linear Motion Products", slug: "linear-motion-products", href: "/products/linear-motion-products" },
    ],
  },
  {
    id: "hard-chrome-rods",
    name: "Hard Chrome & Induction Chrome Rods",
    description: "Precision chrome-plated and induction-hardened rods",
    subcategories: [
      { name: "Hard Chrome Rods", slug: "hard-chrome-rods", href: "/products/hard-chrome-rods" },
      { name: "Induction Chrome Rods", slug: "induction-chrome-rods", href: "/products/induction-chrome-rods" },
    ],
  },
  {
    id: "assembly-esd-tables",
    name: "Assembly Tables & ESD Safe Workstations",
    description: "Assembly tables and ESD-safe workbenches",
    subcategories: [
      { name: "Assembly Tables", slug: "assembly-tables", href: "/products/assembly-tables" },
      { name: "ESD Safe Workstations", slug: "esd-safe-workstations", href: "/products/esd-safe-workstations" },
    ],
  },
];

// ======================================================
// NAVIGATION LINKS
// ======================================================

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

// ======================================================
// HELPER: build product link
// ======================================================

const getProductLink = (product) => {
  if (product.href) return product.href;
  return `/products/${product.slug}`;
};

// ======================================================
// THEME BUTTON
// ======================================================

const ThemeButton = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label="Toggle dark and light mode"
    title={theme === "dark" ? "Light Mode" : "Dark Mode"}
    className="
      flex items-center justify-center
      w-10 h-10 rounded-full
      bg-gray-100 dark:bg-white/10
      border border-gray-200 dark:border-white/15
      text-[#1f3f94] dark:text-[#f7941d]
      hover:scale-105 transition duration-300
    "
  >
    {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
  </button>
);

// ======================================================
// NAVBAR COMPONENT
// ======================================================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(categories[0].id);

  const navRef = useRef(null);
  const openedByHover = useRef(false);

  const { theme, toggleTheme } = useTheme();

  // ====================================================
  // CLOSE MENUS
  // ====================================================

  const closeMenus = () => {
    openedByHover.current = false;
    setIsOpen(false);
    setDesktopProductsOpen(false);
    setMobileProductsOpen(false);
    setMobileCategoryOpen(categories[0].id);
  };

  // ====================================================
  // CLICK OUTSIDE & ESCAPE
  // ====================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // ====================================================
  // LINK STYLES
  // ====================================================

  const linkClass = `
    text-sm xl:text-base font-medium
    text-[#1f3f94] dark:text-blue-100
    hover:text-[#f7941d]
    transition duration-200
  `;

  // ====================================================
  // DESKTOP PRODUCTS DROPDOWN
  // ====================================================

  const activeCategoryData = categories.find(
    (category) => category.id === activeCategory,
  );

  // ====================================================
  // GO TO ALUMINIUM PROFILE PAGE
  // ====================================================

  const handleViewAllProducts = () => {
    closeMenus();
  };

  return (
    <nav
      ref={navRef}
      className="
        sticky top-0 z-50 w-full
        bg-white dark:bg-[#0f2157]
        border-b-4 border-[#f7941d]
        shadow-sm transition-colors duration-300
      "
    >
      {/* ================================================
          MAIN NAVBAR
      ================================================= */}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between min-h-[76px] lg:min-h-[85px]">
          {/* LOGO */}

          <Link
            to="/"
            className="flex items-center shrink-0"
            onClick={closeMenus}
          >
            <img
              src={crystal}
              alt="Crystal Technology"
              className="h-14 w-auto object-contain rounded-md dark:p-1"
            />
          </Link>

          {/* ============================================
              DESKTOP NAVIGATION
          ============================================ */}

          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            <Link to="/" className={linkClass}>
              Home
            </Link>

            {/* PRODUCTS */}

            <div
              className="flex items-center h-[85px]"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  openedByHover.current = true;
                  setDesktopProductsOpen(true);
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                  openedByHover.current = false;
                  setDesktopProductsOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (openedByHover.current) {
                    openedByHover.current = false;
                    setDesktopProductsOpen(true);
                  } else {
                    setDesktopProductsOpen((prev) => !prev);
                  }
                }}
                className={`flex items-center gap-1.5 ${linkClass}`}
                aria-expanded={desktopProductsOpen}
                aria-haspopup="true"
                aria-controls="desktop-products-menu"
              >
                Products
                <ChevronDown
                  size={17}
                  className={`
                    transition-transform duration-300
                    ${desktopProductsOpen ? "rotate-180" : ""}
                  `}
                />
              </button>

              {/* ========================================
                  MEGA DROPDOWN
              ======================================== */}

              {desktopProductsOpen && (
                <div
                  id="desktop-products-menu"
                  role="menu"
                  className="
                    absolute top-full left-1/2
                    -translate-x-1/2
                    w-[min(94vw,1100px)]
                    bg-white dark:bg-[#0f2157]
                    border border-gray-200 dark:border-white/10
                    shadow-2xl rounded-b-2xl
                    overflow-hidden
                  "
                >
                  <div className="w-full  p-5 sm:p-7">
                    {/* HEADER */}

                    <div className="mb-6">
                      <h2
                        className="
                        text-xl sm:text-2xl font-bold
                        text-[#1f3f94] dark:text-white
                      "
                      >
                        Our Products
                      </h2>

                      <p
                        className="
                        text-sm text-gray-500
                        dark:text-gray-400 mt-1
                      "
                      >
                        Explore our industrial aluminium profiles and solutions.
                      </p>
                    </div>

                    {/* MAIN CONTENT */}

                    <div
                      className="
                      grid grid-cols-[280px_1fr]
                      gap-6
                    "
                    >
                      {/* LEFT MAIN CATEGORY */}

                      <div
                        className="
                        border-r border-gray-200
                        dark:border-white/10 pr-5
                      "
                      >
                        <p
                          className="
                          text-xs font-bold uppercase
                          tracking-widest
                          text-gray-400 mb-4
                        "
                        >
                          Main Categories
                        </p>

                        {categories.map((category) => (
                          <button
                            type="button"
                            key={category.id}
                            onMouseEnter={() => setActiveCategory(category.id)}
                            onClick={() => setActiveCategory(category.id)}
                            className={`
                              w-full flex items-center
                              gap-3 p-3 rounded-xl
                              text-left transition duration-200
                              ${
                                activeCategory === category.id
                                  ? "bg-[#1f3f94] text-white shadow-md"
                                  : "bg-gray-50 dark:bg-white/5 text-gray-800 dark:text-blue-100 hover:bg-blue-50 dark:hover:bg-white/10"
                              }
                            `}
                          >
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm font-semibold">
                                {category.name}
                              </h3>

                              <p
                                className={`
                                text-xs mt-1
                                ${
                                  activeCategory === category.id
                                    ? "text-blue-100"
                                    : "text-gray-500 dark:text-gray-400"
                                }
                              `}
                              >
                                {category.subcategories.length} Products
                              </p>
                            </div>

                            <ChevronRight size={18} />
                          </button>
                        ))}
                      </div>

                      {/* RIGHT SUBCATEGORIES */}

                      <div>
                        <div
                          className="
                          flex items-center justify-between
                          gap-3 mb-4
                        "
                        >
                          <div>
                            <h3
                              className="
                              text-lg font-bold
                              text-[#1f3f94] dark:text-white
                            "
                            >
                              {activeCategoryData?.name}
                            </h3>

                            <p
                              className="
                              text-xs text-gray-500
                              dark:text-gray-400 mt-1
                            "
                            >
                              Select a product to explore details.
                            </p>
                          </div>

                          <span
                            className="
                            text-xs font-semibold
                            bg-orange-100 text-orange-700
                            px-3 py-2 rounded-full
                          "
                          >
                            {activeCategoryData?.subcategories.length} Items
                          </span>
                        </div>

                        <div
                          className="
                          grid grid-cols-2 xl:grid-cols-3
                          gap-3 max-h-[420px]
                          overflow-y-auto pr-2
                        "
                        >
                          {activeCategoryData?.subcategories.map((product) => (
                            <Link
                              key={product.slug}
                              to={getProductLink(product)}
                              onClick={closeMenus}
                              className="
                                  group/product
                                  border border-gray-200
                                  dark:border-white/10
                                  rounded-xl overflow-hidden
                                  bg-white dark:bg-white/5
                                  hover:border-[#f7941d]
                                  hover:shadow-lg
                                  transition duration-300
                                "
                            >
                              {/* PRODUCT NAME */}

                              <div className="p-3">
                                <h4
                                  className="
                                    text-sm font-semibold
                                    text-[#1f3f94]
                                    dark:text-blue-100
                                    group-hover/product:text-[#f7941d]
                                    transition
                                  "
                                >
                                  {product.name}
                                </h4>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* FOOTER */}

                    <div
                      className="
                      mt-6 pt-4
                      border-t border-gray-200
                      dark:border-white/10
                      flex justify-between items-center
                    "
                    >
                      <p
                        className="
                        text-xs text-gray-500
                        dark:text-gray-400
                      "
                      >
                        Quality Aluminium Profiles & Industrial Solutions
                      </p>

                      <Link
                        to="/aluminiumprofile"
                        onClick={handleViewAllProducts}
                        className="
                          text-sm font-bold
                          text-[#1f3f94]
                          dark:text-[#f7941d]
                          hover:underline
                        "
                      >
                        View All Products →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* OTHER NAV LINKS */}

            {navLinks.map((link) => (
              <Link key={link.name} to={link.href} className={linkClass}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* ============================================
              DESKTOP ACTIONS
          ============================================ */}

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <ThemeButton theme={theme} onToggle={toggleTheme} />

            <Link
              to="/contact"
              className="
                inline-flex items-center justify-center
                bg-[#f7941d] text-[#0f2157]
                px-5 xl:px-6 py-3
                rounded-full text-sm font-semibold
                hover:bg-[#ffab47] transition
              "
            >
              Get Started
            </Link>
          </div>

          {/* ============================================
              MOBILE ACTIONS
          ============================================ */}

          <div className="flex lg:hidden items-center gap-3">
            <ThemeButton theme={theme} onToggle={toggleTheme} />

            <button
              type="button"
              onClick={() => {
                setIsOpen((prev) => !prev);
                setMobileProductsOpen(false);
                setMobileCategoryOpen(categories[0].id);
              }}
              className="
                p-2 text-gray-800 dark:text-white
                hover:text-[#f7941d]
              "
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={27} /> : <Menu size={27} />}
            </button>
          </div>
        </div>
      </div>

      {/* ================================================
          MOBILE NAVIGATION
      ================================================= */}

      {isOpen && (
        <div
          className="
          lg:hidden
          bg-white dark:bg-[#0f2157]
          border-t border-gray-100
          dark:border-white/10 shadow-lg
        "
        >
          <div
            className="
            max-h-[calc(100dvh-76px)]
            overflow-y-auto
            px-5 sm:px-8 py-5
          "
          >
            <div className="flex flex-col gap-1">
              {/* HOME */}

              <Link
                to="/"
                onClick={closeMenus}
                className="
                  py-3 font-medium
                  text-[#1f3f94] dark:text-blue-100
                  hover:text-[#f7941d]
                  border-b border-gray-100
                  dark:border-white/10
                "
              >
                Home
              </Link>

              {/* ========================================
                  MOBILE PRODUCTS
              ======================================== */}

              <div
                className="
                border-b border-gray-100
                dark:border-white/10
              "
              >
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="
                    w-full flex items-center
                    justify-between py-3
                    font-medium
                    text-[#1f3f94] dark:text-blue-100
                    hover:text-[#f7941d]
                  "
                  aria-expanded={mobileProductsOpen}
                >
                  Products
                  <ChevronDown
                    size={19}
                    className={`
                      transition-transform duration-300
                      ${mobileProductsOpen ? "rotate-180" : ""}
                    `}
                  />
                </button>

                {/* MOBILE CATEGORY LIST */}

                {mobileProductsOpen && (
                  <div className="pb-4">
                    <p
                      className="
                      text-xs font-bold uppercase
                      tracking-widest
                      text-gray-400 mb-3
                    "
                    >
                      Product Categories
                    </p>

                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="
                          mb-3 border border-gray-200
                          dark:border-white/10
                          rounded-xl overflow-hidden
                        "
                      >
                        {/* MAIN CATEGORY */}

                        <button
                          type="button"
                          onClick={() =>
                            setMobileCategoryOpen((prev) =>
                              prev === category.id ? "" : category.id,
                            )
                          }
                          className="
                            w-full flex items-center
                            gap-3 p-3
                            bg-gray-50 dark:bg-white/5
                            text-[#1f3f94]
                            dark:text-blue-100
                          "
                        >
                          <span
                            className="
                            flex-1 text-left
                            text-sm font-semibold
                          "
                          >
                            {category.name}
                          </span>

                          <ChevronDown
                            size={18}
                            className={`
                              transition-transform duration-300
                              ${
                                mobileCategoryOpen === category.id
                                  ? "rotate-180"
                                  : ""
                              }
                            `}
                          />
                        </button>

                        {/* SUBCATEGORIES */}

                        {mobileCategoryOpen === category.id && (
                          <div
                            className="
                            p-2 space-y-2
                            bg-white dark:bg-[#142b68]
                          "
                          >
                            {category.subcategories.map((product) => (
                              <Link
                                key={product.slug}
                                to={getProductLink(product)}
                                onClick={closeMenus}
                                className="
                                    flex items-center gap-3
                                    p-2 rounded-lg
                                    border border-gray-100
                                    dark:border-white/10
                                    hover:bg-blue-50
                                    dark:hover:bg-white/10
                                    transition
                                  "
                              >
                                <div className="flex-1">
                                  <h4
                                    className="
                                      text-sm font-semibold
                                      text-[#1f3f94]
                                      dark:text-blue-100
                                    "
                                  >
                                    {product.name}
                                  </h4>

                                  <span
                                    className="
                                      text-xs text-[#f7941d]
                                    "
                                  >
                                    View Product →
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    <Link
                      to="/aluminiumprofile"
                      onClick={handleViewAllProducts}
                      className="
                        inline-block mt-2
                        text-[#1f3f94]
                        dark:text-[#f7941d]
                        font-semibold text-sm
                      "
                    >
                      View All Products →
                    </Link>
                  </div>
                )}
              </div>

              {/* OTHER LINKS */}

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMenus}
                  className="
                    py-3 font-medium
                    text-[#1f3f94] dark:text-blue-100
                    hover:text-[#f7941d]
                    border-b border-gray-100
                    dark:border-white/10
                  "
                >
                  {link.name}
                </Link>
              ))}

              {/* GET STARTED */}

              <Link
                to="/contact"
                onClick={closeMenus}
                className="
                  mt-4 bg-[#f7941d]
                  text-[#0f2157] text-center
                  px-5 py-3 rounded-full
                  font-semibold
                  hover:bg-[#ffab47] transition
                "
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;