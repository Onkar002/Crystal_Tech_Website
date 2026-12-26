import React, { useState, useRef } from "react";
import { ArrowRight, Settings, ShieldCheck, Truck, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./HomeColors.css"; // keep after Home.css
import slide1 from "../../assets/slide1.jpg";
import slide2 from "../../assets/slide2.jpg";
import slide3 from "../../assets/slide3.jpg";
import slide4 from "../../assets/slide4.jpg";
import slide5 from "../../assets/slide5.jpg";

const slides = [
  { image: slide1, name: "Precision engineering", title: "Precision Engineering for Modern Industries", description: "Discover high-quality aluminium profiles, automation systems and precision-engineered industrial components." },
  { image: slide2, name: "Manufacturing", title: "Advanced Industrial Manufacturing Solutions", description: "Reliable industrial components designed to improve productivity, precision and performance." },
  { image: slide3, name: "Aluminium profiles", title: "Build Better with Aluminium Profiles", description: "Explore durable aluminium extrusion profiles for machine frames, workstations and industrial applications." },
  { image: slide4, name: "Automation parts", title: "Precision Components. Powerful Performance.", description: "Innovative engineering components for modern automation and industrial applications." },
  { image: slide5, name: "Linear motion", title: "Your Partner in Industrial Innovation", description: "From linear motion systems to industrial accessories, find dependable solutions for every requirement." },
];

const features = [
  { icon: Settings, title: "Quality Products", description: "Precision-engineered aluminium profiles and industrial components built for excellent performance." },
  { icon: ShieldCheck, title: "Reliable Solutions", description: "Dependable products and solutions designed to meet modern industrial requirements." },
  { icon: Truck, title: "Fast Support", description: "Dedicated customer assistance to help you find the right products for your applications." },
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const startX = useRef(null);
  const total = slides.length;
  const go = (step) => setCurrent((p) => (p + step + total) % total);

  const onTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };

  return (
    <main className="theme-bg theme-text overflow-hidden">
      <section
        className={`hero ${paused || hover ? "is-paused" : ""}`}
        aria-roledescription="carousel"
        aria-label="Crystal Technology highlights"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((s, i) => (
          <img key={i} src={s.image} alt="" className={`hero-bg ${i === current ? "on" : ""}`} />
        ))}

        <div className="hero-inner">
          <div className="hero-copy" key={current}>
            <h1>{slides[current].title}</h1>
            <p>{slides[current].description}</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-main">Explore Products <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn-ghost">Contact Us</Link>
            </div>
          </div>

          <div
            className="deck"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
            onPointerLeave={() => setHover(false)}
          >
            {slides.map((s, i) => {
              const pos = (i - current + total) % total;
              return (
                <button
                  key={i}
                  type="button"
                  className={`card pos-${pos}`}
                  onClick={() => setCurrent(i)}
                  tabIndex={pos < 3 ? 0 : -1}
                  aria-hidden={pos > 2}
                  aria-label={`Show ${s.name}`}
                >
                  <img src={s.image} alt={s.title} />
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hero-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slider" : "Pause slider"}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide"><ChevronRight size={20} /></button>
          <div className="rail">
            {slides.map((s, i) => (
              <button type="button" key={i} onClick={() => setCurrent(i)} aria-label={`Go to ${s.name}`} className={i < current ? "done" : ""}>
                {i === current && <i key={current} onAnimationEnd={() => go(1)} />}
              </button>
            ))}
          </div>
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