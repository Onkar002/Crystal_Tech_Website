
import React from "react";
import { CalendarDays, ArrowRight } from "lucide-react";

const Events = () => {
  const events = [
    {
      title: "Industrial Technology Exhibition",
      date: "Upcoming Event",
      description: "Explore industrial components, automation and engineering solutions.",
    },
    {
      title: "Product Demonstration",
      date: "Event Schedule To Be Announced",
      description: "Discover the features and applications of selected products.",
    },
    {
      title: "Customer Interaction",
      date: "Event Schedule To Be Announced",
      description: "Connect with our team to discuss industrial requirements.",
    },
  ];

  return (
    <div className="theme-bg theme-text min-h-screen">
      <section className="theme-section text-center px-6 py-20">
        <h1 className="text-4xl font-bold">Events</h1>
        <p className="theme-muted mt-4">
          Discover our events, exhibitions and product activities.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-7">
          {events.map((event) => (
            <div key={event.title} className="theme-card rounded-xl p-7">
              <div className="theme-section h-36 rounded-lg flex items-center justify-center mb-6">
                <CalendarDays size={48} className="text-blue-600" />
              </div>

              <p className="text-blue-600 text-sm font-semibold">
                {event.date}
              </p>

              <h2 className="text-xl font-bold mt-3">{event.title}</h2>
              <p className="theme-muted mt-3 leading-7">
                {event.description}
              </p>

              <a href="/contact" className="inline-flex items-center gap-2 text-blue-600 mt-5 font-semibold">
                Contact Us <ArrowRight size={17} />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Events;
