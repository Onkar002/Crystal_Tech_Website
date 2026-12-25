
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// ======================================================
// COMMON LAYOUT
// ======================================================

import Layout from "./components/Common/Layout";

// ======================================================
// HOME COMPONENTS
// ======================================================

import Home from "./components/home/Home";
import Ballpit from "./components/home/Ballpit";
import Profile from "./components/home/Profile";
import About_Us from "./components/home/About_us";
import ModelViewer from "./components/home/ModelViewer";
import Products from "./components/home/Products_us";
import Events from "./components/home/Events_us";
import Testimonials from "./components/home/Testimonials";
import Contact from "./components/home/Contact_us";

// ======================================================
// MAIN PAGES
// ======================================================

import About from "./components/About";
import Blogs from "./components/home/Blogs";
import ProductsPage from "./components/Products";
import EventsPage from "./components/Events";
import FAQ from "./components/FAQ";
import Industries from "./components/Industries";


// ======================================================
// HOME PAGE
// ======================================================

function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <Home />
      <Ballpit/>
<Profile/>
      {/* ABOUT SECTION */}
      <About_Us />

<ModelViewer/>
      {/* PRODUCTS SECTION */}
      <Products />

      {/* EVENTS SECTION */}
      <Events />

   

      {/* CONTACT SECTION */}
      <Contact />
    </>
  );
}

// ======================================================
// APP ROUTING
// ======================================================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ==========================================
            WEBSITE LAYOUT
            Navbar + Footer
        ========================================== */}

        <Route element={<Layout />}>

          {/* HOME */}
          <Route
            path="/"
            element={<HomePage />}
          />

          {/* MAIN PAGES */}

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/products"
            element={<ProductsPage />}
          />

          <Route
            path="/events"
            element={<EventsPage />}
          />

          <Route
            path="/blogs"
            element={<Blogs />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/industries"
            element={<Industries />}
          />

          <Route
            path="/testimonials"
            element={<Testimonials />}
          />

          <Route
            path="/faq"
            element={<FAQ />}
          />

          {/* 404 PAGE */}

          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-6xl font-bold">404</h1>
                <p className="mt-4 text-lg">
                  Page Not Found
                </p>
              </div>
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
