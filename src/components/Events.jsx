import React, { useState } from "react";
import { CalendarDays, MapPin, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import image1 from "../assets/slide1.jpg";
import image2 from "../assets/slide2.jpg";
import image3 from "../assets/slide3.jpg";
import image4 from "../assets/slide4.jpg";

// SAMPLE EVENTS: replace with your real ones. Date format is YYYY-MM-DD.
const events = [
  { title: "Aluminium Profile Workshop", type: "Workshop", date: "2027-01-22", time: "11:00 AM – 2:00 PM", venue: "[Venue, City]", image: image3, text: "Hands-on session on selecting and assembling aluminium profiles." },
  { title: "Industrial Automation Expo", type: "Exhibition", date: "2027-02-18", time: "10:00 AM – 6:00 PM", venue: "[Venue, City]", image: image2, text: "Visit our stall to see profiles, connectors and linear motion parts." },
  { title: "Linear Motion Product Demo", type: "Demo", date: "2027-03-12", time: "3:00 PM – 5:00 PM", venue: "[Venue, City]", image: image4, text: "Live demonstration of ball screws and guide rollers." },
  { title: "Customer Meet", type: "Meet-up", date: "2026-11-14", time: "4:00 PM – 7:00 PM", venue: "[Venue, City]", image: image1, text: "An evening with our customers to discuss their requirements." },
];

const format = (date, options) => new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", options);
const daysUntil = (date) => Math.round((new Date(`${date}T00:00:00`) - new Date().setHours(0, 0, 0, 0)) / 86400000);

const Details = ({ event }) => (
  <ul className="space-y-2 text-sm">
    {[[CalendarDays, format(event.date, { day: "numeric", month: "long", year: "numeric" })], [Clock, event.time], [MapPin, event.venue]].map(([Icon, text]) => (
      <li key={text} className="flex items-center gap-2">
        <Icon size={17} className="shrink-0 text-blue-500" /> {text}
      </li>
    ))}
  </ul>
);

function Event() {
  const [tab, setTab] = useState("upcoming");
  const upcoming = events.filter((e) => daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => daysUntil(e.date) < 0).sort((a, b) => b.date.localeCompare(a.date));
  const next = upcoming[0];
  const list = tab === "upcoming" ? upcoming : past;

  return (
    <main className="theme-bg theme-text min-h-screen">
      {/* NEXT EVENT */}
      <section className="bg-blue-950 text-white px-6 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight">Events</h1>
          <p className="mt-4 text-blue-100 max-w-xl">Meet Crystal Tech at workshops, exhibitions and product demonstrations.</p>

          {next && (
            <article className="mt-10 grid lg:grid-cols-2 overflow-hidden rounded-3xl border border-white/15 bg-white/5">
              <img src={next.image} alt={next.title} className="w-full h-56 sm:h-80 lg:h-full object-cover" />
              <div className="p-6 sm:p-10">
                <p className="flex items-baseline gap-3 text-blue-300">
                  <span className="text-6xl sm:text-7xl font-extrabold text-white">{daysUntil(next.date)}</span>
                  {daysUntil(next.date) === 1 ? "day to go" : "days to go"}
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold">{next.title}</h2>
                <p className="mt-3 mb-5 text-blue-100 leading-7">{next.text}</p>
                <Details event={next} />
                <Link to="/contact" className="mt-7 inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-7 py-4 font-semibold transition">
                  Register interest <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* EVENT TIMELINE */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex gap-3">
          {["upcoming", "past"].map((name) => (
            <button key={name} type="button" onClick={() => setTab(name)} aria-pressed={tab === name}
              className={`rounded-full border px-6 py-2.5 font-semibold capitalize transition ${tab === name ? "bg-blue-600 border-blue-600 text-white" : "theme-border"}`}>
              {name} ({name === "upcoming" ? upcoming.length : past.length})
            </button>
          ))}
        </div>

        {list.length === 0 && <p className="theme-muted mt-10">No {tab} events yet. Please check back soon.</p>}

        <ol className="mt-10 space-y-8">
          {list.map((event) => (
            <li key={event.title} className="grid sm:grid-cols-[90px_1fr] gap-4 sm:gap-8">
              <div className="flex sm:flex-col items-baseline sm:items-center gap-2 sm:gap-0 sm:border-r-4 sm:border-blue-600 sm:pr-4">
                <span className="text-4xl font-extrabold text-blue-600">{format(event.date, { day: "2-digit" })}</span>
                <span className="font-semibold">{format(event.date, { month: "short", year: "numeric" })}</span>
              </div>
              <article className="theme-card group grid md:grid-cols-[240px_1fr] overflow-hidden rounded-2xl border theme-border hover:shadow-xl transition">
                <div className="overflow-hidden">
                  <img src={event.image} alt={event.title} loading="lazy"
                    className={`w-full h-48 md:h-full object-cover group-hover:scale-105 transition duration-500 ${tab === "past" ? "grayscale" : ""}`} />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-blue-600">{event.type}</span>
                  <h3 className="mt-1 text-xl font-bold">{event.title}</h3>
                  <p className="theme-muted mt-2 mb-4 leading-7">{event.text}</p>
                  <Details event={event} />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

export default Event;