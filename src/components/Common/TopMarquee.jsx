import React from "react";
import { FaBuilding, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

// Change these to your own details
const NAME = "Your Company Name";
const ADDRESS = "Shop No. 1, Main Road, Pimpri, Pune 411018";
const PHONE = "+91 98765 43210";

const items = [
  { icon: FaBuilding, text: NAME },
  { icon: FaMapMarkerAlt, text: ADDRESS },
  {
    icon: FaPhoneAlt,
    text: PHONE,
    href: `tel:${PHONE.replace(/\s/g, "")}`,
  },
];

// One full set of details. It is rendered twice for a seamless loop.
const Group = ({ copy }) => (
  <ul
    className="marquee-group flex min-w-full shrink-0 items-center justify-around"
    aria-hidden={copy || undefined}
  >
    {items.map(({ icon: Icon, text, href }) => (
      <li
        key={text}
        className="flex items-center gap-2 whitespace-nowrap px-6 sm:px-10"
      >
        <Icon className="text-[#f7941d]" aria-hidden="true" />
        {href ? (
          <a href={href} tabIndex={copy ? -1 : 0} className="hover:underline">
            {text}
          </a>
        ) : (
          <span>{text}</span>
        )}
      </li>
    ))}
  </ul>
);

const TopMarquee = () => (
  <div className="marquee flex w-full overflow-hidden bg-[#0f2157] py-2 text-xs font-medium text-white sm:text-sm">
    <style>{`
      @keyframes marquee-scroll {
        from { transform: translateX(0); }
        to   { transform: translateX(-100%); }
      }
      .marquee-group { animation: marquee-scroll 25s linear infinite; }
      .marquee:hover .marquee-group,
      .marquee:focus-within .marquee-group { animation-play-state: paused; }

      @media (prefers-reduced-motion: reduce) {
        .marquee { overflow-x: auto; }
        .marquee-group { animation: none; }
        .marquee-group[aria-hidden="true"] { display: none; }
      }
    `}</style>

    <Group />
    <Group copy />
  </div>
);

export default TopMarquee;