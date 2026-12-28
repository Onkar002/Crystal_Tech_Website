import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Settings, ShieldCheck, Truck, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./HomeColors.css"; // keep after Home.css
import slideimg1 from "../../assets/slideimg1.png";
import slideimg2 from "../../assets/slideimg2.png";
import slideimg3 from "../../assets/slideimg3.jpg";
import slideimg4 from "../../assets/slideimg4.png";
import slide5 from "../../assets/slide5.jpg";

const slides = [
  { image: slideimg1, title: "Precision Engineering for Modern Industries", description: "Discover high-quality aluminium profiles, automation systems and precision-engineered industrial components." },
  { image: slideimg2, title: "Advanced Industrial Manufacturing Solutions", description: "Reliable industrial components designed to improve productivity, precision and performance." },
  { image: slideimg3, title: "Build Better with Aluminium Profiles", description: "Explore durable aluminium extrusion profiles for machine frames, workstations and industrial applications." },
  { image: slideimg4, title: "Precision Components. Powerful Performance.", description: "Innovative engineering components for modern automation and industrial applications." },
  { image: slide5, title: "Your Partner in Industrial Innovation", description: "From linear motion systems to industrial accessories, find dependable solutions for every requirement." },
];

const features = [
  { icon: Settings, title: "Quality Products", description: "Precision-engineered aluminium profiles and industrial components built for excellent performance." },
  { icon: ShieldCheck, title: "Reliable Solutions", description: "Dependable products and solutions designed to meet modern industrial requirements." },
  { icon: Truck, title: "Fast Support", description: "Dedicated customer assistance to help you find the right products for your applications." },
];

const DELAY = 5000;

const Home = () => {
  const [current, setCurrent] = useState(0);
  const startX = useRef(null);
  const total = slides.length;
  const go = (step) => setCurrent((p) => (p + step + total) % total);

  // Auto scroll. The timer restarts whenever the slide changes.
  useEffect(() => {
    const timer = setTimeout(() => setCurrent((p) => (p + 1) % total), DELAY);
    return () => clearTimeout(timer);
  }, [current, total]);

  const onTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };

  return (
    <main className="theme-bg theme-text overflow-hidden">
      <section
        className="sl"
        aria-roledescription="carousel"
        aria-label="Crystal Technology highlights"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((s, i) => {
          // Position: -1 is left, 0 is on screen, 1 is right
          const pos = ((i - current + total + 2) % total) - 2;
          return (
          <div
            key={s.title}
            className={`sl-slide ${pos === 0 ? "on" : ""} ${Math.abs(pos) > 1 ? "far" : ""}`}
            style={{ transform: `translateX(${pos * 100}%)` }}
            aria-hidden={pos !== 0}
          >
            <img src={s.image} alt="" />
            <div className="sl-content">
              <h1>{s.title}</h1>
              <p>{s.description}</p>
              <div className="sl-actions">
                <Link to="/products" className="sl-btn sl-btn-main">Explore Products <ArrowRight size={18} /></Link>
                <Link to="/contact" className="sl-btn sl-btn-line">Contact Us</Link>
              </div>
            </div>
          </div>
          );
        })}

        <button type="button" className="sl-arrow sl-prev" onClick={() => go(-1)} aria-label="Previous slide"><ChevronLeft size={22} /></button>
        <button type="button" className="sl-arrow sl-next" onClick={() => go(1)} aria-label="Next slide"><ChevronRight size={22} /></button>

        <div className="sl-dots">
          {slides.map((s, i) => (
            <button type="button" key={s.title} className={i === current ? "on" : ""} onClick={() => setCurrent(i)} aria-label={`Go to slide ${i + 1}`} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0f2157] dark:text-white">Engineering Quality You Can Trust</h2>
          <span className="block w-16 h-1 bg-[#f7941d] mx-auto mt-5" />
          <p className="theme-muted mt-5 leading-8">We deliver quality industrial products and reliable engineering solutions to support modern industries.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="group rounded-2xl p-8 bg-white dark:bg-[#0f2157] border border-[#f7941d] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-[#f7941d]/15 text-[#f7941d] mb-7 group-hover:bg-[#f7941d] group-hover:text-[#0f2157] transition-all">
                <Icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#0f2157] dark:text-white">{title}</h3>
              <p className="theme-muted leading-7">{description}</p>
              <Link to="/products" className="inline-flex items-center gap-2 text-[#0f2157] dark:text-[#f7941d] font-semibold mt-7">Learn More <ArrowRight size={17} /></Link>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#0f2157] border-2 border-[#f7941d] px-7 py-14 md:px-14 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">Looking for the Right Industrial Solution?</h2>
            <p className="text-blue-100 mt-4 leading-7">Connect with our team and discover the right products for your industrial requirements.</p>
          </div>
          <Link to="/contact" className="shrink-0 inline-flex items-center gap-3 bg-[#f7941d] text-[#0f2157] hover:bg-white px-8 py-4 rounded-lg font-bold">Get In Touch <ArrowRight size={19} /></Link>
        </div>
      </section>
    </main>
  );
};

export default Home;