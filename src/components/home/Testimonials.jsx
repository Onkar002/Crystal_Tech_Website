import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Quote, UserRound } from "lucide-react";

// Replace these samples with real feedback that the customer has agreed to share.
// Set sample to false once an entry is real.
const testimonials = [
  {
    quote: "Your customer's feedback about aluminium profiles goes here.",
    name: "Customer name",
    company: "Company, City",
    product: "Aluminium Profiles",
    sample: true,
  },
  {
    quote: "Your customer's feedback about assembly or ESD safe tables goes here.",
    name: "Customer name",
    company: "Company, City",
    product: "Assembly / ESD Safe Tables",
    sample: true,
  },
  {
    quote: "Your customer's feedback about linear motion products goes here.",
    name: "Customer name",
    company: "Company, City",
    product: "Linear Motion Products",
    sample: true,
  },
];

function Testimonials() {
  return (
    <main className="theme-bg theme-text min-h-screen">
      <section className="border-b-4 border-[#f7941d] bg-[#0f2157] px-6 py-12 text-center text-white md:py-16">
        <p className="font-semibold text-[#f7941d]">Crystal Technology</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">Testimonials</h1>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          What our customers say about our products and service.
        </p>
        
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.product}
              className="flex flex-col rounded-2xl border border-[#f7941d]/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-900"
            >
              <div className="flex items-center justify-between gap-3">
                <Quote size={32} className="text-[#f7941d]" aria-hidden="true" />
                {item.sample && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                    Sample
                  </span>
                )}
              </div>

              <blockquote className="mt-4 flex-1 leading-7 text-gray-700 dark:text-gray-300">
                {item.quote}
              </blockquote>

              <p className="mt-4 text-xs font-semibold text-[#c26a00] dark:text-[#f7941d]">
                {item.product}
              </p>

              <figcaption className="mt-4 flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-neutral-700">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0f2157] text-white">
                  <UserRound size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-[#0f2157] dark:text-white">{item.name}</span>
                  <span className="block text-sm text-gray-500 dark:text-gray-400">{item.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#0f2157] px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">Worked with us?</h2>
          <p className="mt-2 text-blue-100">We would be glad to hear about your experience.</p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f7941d] px-6 py-3 font-bold text-[#0f2157] hover:bg-[#ffab47]"
          >
            Share your feedback <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Testimonials;