
import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function TopScrolling() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className={`
        group fixed bottom-7 left-5 z-[999]
        flex h-14 w-14 items-center justify-center
        rounded-full
        border border-white/40
        bg-gradient-to-br from-[#ffad42] via-[#f7941d] to-[#e8750c]
        text-[#0f2157]
        shadow-[0_8px_25px_rgba(247,148,29,0.35)]
        backdrop-blur-md
        transition-all duration-500 ease-out
        hover:-translate-y-2
        hover:scale-110
        hover:shadow-[0_12px_35px_rgba(247,148,29,0.55)]
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-4
        focus-visible:ring-[#f7941d]/40
        ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-5 scale-75 opacity-0"
        }
      `}
    >
      {/* Animated top arrow */}
      <ArrowUp
        size={27}
        strokeWidth={2.8}
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />

      {/* Bottom decorative line */}
      <span className="absolute bottom-2.5 h-[2px] w-4 rounded-full bg-[#0f2157]/40 transition-all duration-300 group-hover:w-6" />
    </button>
  );
}

export default TopScrolling;
