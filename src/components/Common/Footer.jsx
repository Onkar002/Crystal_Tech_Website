
import React from "react";

const Footer = () => {
  return (
    <footer className="theme-bg theme-text border-t theme-border transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold theme-text mb-4">
              Crystal Tech
            </h2>

            <p className="theme-muted leading-7 text-sm">
              Your trusted partner for industrial products,
              precision components and engineering solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold theme-text mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 theme-muted text-sm">
              <li><a href="/" className="hover:text-blue-500">Home</a></li>
              <li><a href="/about" className="hover:text-blue-500">About Us</a></li>
              <li><a href="/events" className="hover:text-blue-500">Events</a></li>
              <li><a href="/blogs" className="hover:text-blue-500">Blogs</a></li>
              <li><a href="/contact" className="hover:text-blue-500">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold theme-text mb-4">
              Our Products
            </h3>

            <ul className="space-y-3 theme-muted text-sm">
              <li>Aluminium Profiles</li>
              <li>Linear Bearings</li>
              <li>Ball Screws</li>
              <li>Linear Guideways</li>
              <li>Industrial Accessories</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold theme-text mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 theme-muted text-sm">
              <p>Email: info@example.com</p>
              <p>Phone: +91 98765 43210</p>
              <p>Location: Pune, Maharashtra, India</p>
            </div>
          </div>

        </div>

        <div className="border-t theme-border mt-10 pt-6 text-center">
          <p className="theme-muted text-sm">
            © {new Date().getFullYear()} Crystal Tech. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
