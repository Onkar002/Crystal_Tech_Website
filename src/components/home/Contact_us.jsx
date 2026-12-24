
import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="theme-bg theme-text min-h-screen">
      <section className="theme-section text-center px-6 py-20">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="theme-muted mt-4">
          Have an industrial product requirement? Get in touch with our team.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          <div>
            <h2 className="text-3xl font-bold mb-7">
              Let's Talk About Your Requirements
            </h2>

            <div className="space-y-7">
              <div className="flex gap-4 items-center">
                <Mail className="text-blue-600" size={26} />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="theme-muted">info@example.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Phone className="text-blue-600" size={26} />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="theme-muted">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <MapPin className="text-blue-600" size={26} />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="theme-muted">Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert("Demo form submitted successfully!");
            }}
            className="theme-card rounded-xl p-8 space-y-5"
          >
            <div>
              <label className="block font-medium mb-2">Your Name</label>
              <input
                required
                type="text"
                placeholder="Enter your name"
                className="w-full p-3 rounded-lg border theme-border theme-bg theme-text outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Email Address</label>
              <input
                required
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg border theme-border theme-bg theme-text outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full p-3 rounded-lg border theme-border theme-bg theme-text outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Message</label>
              <textarea
                required
                rows="5"
                placeholder="How can we help you?"
                className="w-full p-3 rounded-lg border theme-border theme-bg theme-text outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </section>
    </div>
  );
};

export default Contact;
