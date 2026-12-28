import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: FaFacebookF,
    color: "hover:bg-[#1877F2]",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: FaInstagram,
    color:
      "hover:bg-gradient-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5]",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/",
    icon: FaTwitter,
    color: "hover:bg-[#1DA1F2]",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedinIn,
    color: "hover:bg-[#0A66C2]",
  },
];

const FloatingSocials = () => {
  return (
    // hidden on mobile, visible from 768px (md) and up
    <div
      className="
        hidden md:flex
        fixed right-0 top-1/3 -translate-y-1/2
        z-[999]
        flex-col
        gap-1.5 lg:gap-2
        p-1 lg:p-1.5
        bg-white/20 backdrop-blur-md
        border border-r-0 border-gray-100
        rounded-l-2xl
        shadow-xl
      "
    >
      {socials.map(({ name, href, icon: Icon, color }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={`
            group relative
            flex items-center justify-center
            w-9 h-9 lg:w-11 lg:h-11 xl:w-12 xl:h-12
            rounded-lg lg:rounded-xl
            bg-[#f7941d] text-white
            ${color}
            transition-all duration-300
            hover:scale-110 hover:-translate-x-1
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0f2157]
          `}
        >
          <Icon className="text-base lg:text-lg xl:text-xl" />

          {/* Tooltip */}
          <span
            className="
              pointer-events-none
              absolute right-full mr-3
              px-3 py-2
              rounded-lg
              bg-[#0f2157] text-white
              text-xs font-medium whitespace-nowrap
              opacity-0 invisible
              group-hover:opacity-100 group-hover:visible
              group-focus-visible:opacity-100 group-focus-visible:visible
              transition-all duration-300
            "
          >
            {name}
          </span>
        </a>
      ))}
    </div>
  );
};

export default FloatingSocials;