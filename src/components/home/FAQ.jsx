
import React, { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const faqData = [
  {
    question: "What products does Crystal Technology offer?",
    answer:
      "Crystal Technology offers a wide range of industrial automation and mechanical products, including aluminium profiles, linear bearings, ball screws, linear guideways, aluminium accessories and other precision engineering components."
  },
  {
    question: "Where is Crystal Technology located?",
    answer:
      "Crystal Technology is based in Pune, Maharashtra, India. We supply industrial products and engineering components to customers, manufacturers and businesses across different locations."
  },
  {
    question: "Do you provide customised aluminium profiles?",
    answer:
      "Yes. We can help customers identify suitable aluminium profile sizes and accessories based on their project requirements, dimensions and applications. Contact our team to discuss your requirements."
  },
  {
    question: "Do you supply products in bulk quantities?",
    answer:
      "Yes. We cater to industrial buyers, manufacturers, OEMs, fabricators and businesses requiring individual products as well as bulk quantities. Contact us for availability and bulk pricing."
  },
  {
    question: "How can I request a product quotation?",
    answer:
      "You can request a quotation by contacting our team through phone, WhatsApp or email. Share the product name, dimensions, specifications and required quantity to receive a suitable quotation."
  },
  {
    question: "Do you provide technical support for product selection?",
    answer:
      "Yes. Our team can assist you in identifying suitable products according to your application, technical specifications and industrial requirements."
  },
  {
    question: "What industries do you serve?",
    answer:
      "Our products are suitable for various applications, including industrial automation, machine manufacturing, CNC machinery, material handling systems, fabrication and mechanical engineering."
  },
  {
    question: "How can I contact Crystal Technology?",
    answer:
      "You can contact Crystal Technology through our website contact page, phone number, email or WhatsApp. Our team will assist you with product enquiries, pricing and availability."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#0f2157] py-20 lg:py-28 transition-colors duration-500">

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-20">

          {/* LEFT SIDE */}
          <div className="relative">

            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[3px] text-[#f7941d] mb-6">
              <span className="w-8 h-[2px] bg-[#f7941d]" />
              Have Questions?
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-[68px] font-bold leading-[1.08] tracking-tight text-[#333333] dark:text-white">
              Frequently
              <br />
              asked
              <br />
              <span className="text-[#1f3f94] dark:text-[#f7941d]">
                questions
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-8 text-gray-600 dark:text-blue-100">
              Find answers to common questions about our industrial
              products, aluminium profiles, linear motion components,
              product availability and quotations.
            </p>

            {/* Contact CTA */}
            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-9 px-7 py-4 rounded-full bg-[#1f3f94] text-white font-semibold text-sm hover:bg-[#f7941d] hover:text-[#0f2157] transition-all duration-300 group"
            >
              Still have questions?
              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            {/* Decorative element */}
            <div className="absolute -z-0 right-0 bottom-0 w-32 h-32 border-[15px] border-[#f7941d]/10 rounded-full hidden lg:block" />

          </div>

          {/* RIGHT SIDE - FAQ ACCORDION */}
          <div className="w-full">

            <div className="space-y-0">

              {faqData.map((faq, index) => {
                const isOpen = activeIndex === index;

                return (
                  <div
                    key={index}
                    className={`border-b-4 transition-all duration-300 ${
                      isOpen
                        ? "border-[#f7941d]"
                        : "border-gray-200 dark:border-white/15"
                    }`}
                  >

                    {/* QUESTION */}
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      className="w-full flex items-center justify-between gap-5 py-6 text-left group"
                    >

                      <div className="flex items-center gap-5">

                        <span
                          className={`shrink-0 transition-colors duration-300 ${
                            isOpen
                              ? "text-[#f7941d]"
                              : "text-[#1f3f94] dark:text-[#f7941d]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus size={25} strokeWidth={2} />
                          ) : (
                            <Plus size={25} strokeWidth={2} />
                          )}
                        </span>

                        <h3
                          className={`text-base sm:text-lg lg:text-xl font-medium transition-colors duration-300 ${
                            isOpen
                              ? "text-[#1f3f94] dark:text-[#f7941d]"
                              : "text-[#333333] dark:text-white group-hover:text-[#f7941d]"
                          }`}
                        >
                          {faq.question}
                        </h3>

                      </div>

                    </button>

                    {/* ANSWER */}
                    <div
                      id={`faq-answer-${index}`}
                      hidden={!isOpen}
                      className="pb-7 pl-11 pr-5"
                    >
                      <p className="text-sm sm:text-base leading-7 text-gray-600 dark:text-blue-100">
                        {faq.answer}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#1f3f94] via-[#f7941d] to-[#0f2157]" />

    </section>
  );
}

export default FAQ;
