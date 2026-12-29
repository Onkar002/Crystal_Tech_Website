import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";

import tables from "../../assets/tables.jpg";
import linearMotion from "../../assets/linear-motion.jpg";
import accessories from "../../assets/accessories.jpg";
import profiles from "../../assets/profiles.jpg";
import rod from "../../assets/rod.jpg";
import linear from "../../assets/linear.jpg";
import Rolled_ball_screw from"../../assets/Rolled_ball_screw.jpg";

const AUTO_SCROLL_DELAY = 3000; // milliseconds between slides

const defaultProducts = [
  {
    category: "Industrial Workstations",
    name: "Assembly / ESD Safe Tables",
    image: tables,
    description:
      "Sturdy workstations designed for assembly operations and ESD-safe industrial working environments.",
  },
  {
    category: "Precision Components",
    name: "Linear Motion Products",
    image: linearMotion,
    description:
      "High-quality linear guideways and blocks for smooth, accurate and precise movement.",
  },
  {
    category: "Industrial Accessories",
    name: "Aluminium Profile Accessories",
    image: accessories,
    description:
      "Brackets, hinges, handles and fasteners for aluminium profile frames and industrial structures.",
  },
  {
    category: "Structural Systems",
    name: "Aluminium Profiles",
    image: profiles,
    description:
      "Strong modular aluminium profiles for industrial frames, machine structures and workstations.",
  },
  {
    category: "Aluminium Materials",
    name: "Aluminium Round Rods",
    image: rod,
    description:
      "High-quality aluminium round rods for durable and lightweight industrial applications.",
  },
  {
    category: "Linear Components",
    name: "Linear Bearings",
    image: linear,
    description:
      "High-precision linear bearings for smooth and low-friction linear motion.",
  },
  {
    category: "BALL SCREWS",
    name: "ROLLED BALL SCREW & NUT",
    image:Rolled_ball_screw,
    description:
      "High-precision ball screws designed for smooth, accurate and efficient linear motion in CNC machines and industrial automation systems..",
  },
];

const controlClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-[#f7941d] text-[#0f2157] transition-colors hover:bg-[#ffab47]";

const ProductCard = ({ product, onOpenChange }) => {
  const dialogRef = useRef(null);
  const { category, name, image, description } = product;

  const open = () => {
    dialogRef.current.showModal();
    document.body.style.overflow = "hidden";
    onOpenChange(true);
  };

  const close = () => dialogRef.current.close();

  const handleClosed = () => {
    document.body.style.overflow = "";
    onOpenChange(false);
  };

  // Unlock page scrolling if the user leaves while the popup is open
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="flex h-[600px] w-[78vw] max-w-[320px] shrink-0 snap-start">
      <button
        type="button"
        onClick={open}
        className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#f7941d]/60 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-900"
      >
        <span className="block aspect-[4/3] w-full bg-white p-4">
          <img
            src={image}
            alt=""
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </span>

        <span className="flex w-full flex-1 flex-col border-t-4 border-[#f7941d] p-5">
          <span className="text-sm font-medium text-[#c26a00] dark:text-[#f7941d]">
            {category}
          </span>
          <span className="mt-1 min-h-[3.5rem] text-xl font-bold leading-7 text-[#0f2157] dark:text-white">
            {name}
          </span>
          <span className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {description}
          </span>
          <span className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#0f2157] py-3 font-semibold text-white transition-colors group-hover:bg-[#1f3f94]">
            View details <ArrowRight size={18} />
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleClosed}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={name}
        className="m-auto max-h-[90vh] w-[92vw] max-w-2xl overflow-y-auto rounded-2xl bg-white p-0 text-[#0f2157] backdrop:bg-black/70 dark:bg-neutral-900 dark:text-white"
      >
        <div className="p-5 md:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close popup"
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0f2157] text-white hover:bg-[#1f3f94]"
          >
            <X size={22} />
          </button>

          <p className="font-semibold text-[#c26a00] dark:text-[#f7941d]">{category}</p>
          <h3 className="mt-1 text-2xl font-bold md:text-3xl">{name}</h3>

          <div className="mt-5 h-64 rounded-xl bg-white p-4 md:h-80">
            <img src={image} alt={name} loading="lazy" className="h-full w-full object-contain" />
          </div>

          <p className="mt-5 leading-7 text-gray-600 dark:text-gray-300">{description}</p>

          <Link
            to="/contact"
            onClick={close}
            className="mt-6 inline-flex items-center gap-3 rounded-lg bg-[#f7941d] px-7 py-3 font-bold text-[#0f2157] hover:bg-[#ffab47]"
          >
            Enquire Now <ArrowRight size={20} />
          </Link>
        </div>
      </dialog>
    </div>
  );
};

const Product_us = ({ products = defaultProducts }) => {
  const trackRef = useRef(null);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const paused = !playing || hovered || focused || touching || dialogOpen;

  // Move one card; wrap around at either end
  const move = (direction) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;

    const step = el.firstElementChild.offsetWidth + 20; // 20 = gap-5
    const max = el.scrollWidth - el.clientWidth;

    if (direction > 0 && el.scrollLeft >= max - 2) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && el.scrollLeft <= 2) {
      el.scrollTo({ left: max, behavior: "smooth" });
    } else {
      el.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => move(1), AUTO_SCROLL_DELAY);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="w-full bg-gray-50 py-12 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl">
        <header className="px-5 md:px-10">
          <h2 className="text-3xl font-bold text-[#0f2157] dark:text-white md:text-4xl">
            Our Products
          </h2>
          <span className="mt-3 block h-1 w-16 bg-[#f7941d]" />
        </header>

        <div
          ref={trackRef}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          onTouchStart={() => setTouching(true)}
          onTouchEnd={() => setTouching(false)}
          onTouchCancel={() => setTouching(false)}
          className="flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-6 [scrollbar-width:none] md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <ProductCard key={product.name} product={product} onOpenChange={setDialogOpen} />
          ))}
        </div>

        <div className="flex justify-end gap-3 px-5 md:px-10">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause auto scrolling" : "Start auto scrolling"}
            className={controlClass}
          >
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button type="button" onClick={() => move(-1)} aria-label="Previous products" className={controlClass}>
            <ArrowLeft size={22} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next products" className={controlClass}>
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Product_us;