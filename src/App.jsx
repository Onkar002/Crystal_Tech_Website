import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

// Common layout (Navbar + Footer)
import Layout from "./components/Common/Layout";
import Topscrolling from "./components/Common/Topscrolling";

// Home page sections
import Home from "./components/home/Home";
import Ballpit from "./components/home/Ballpit";
import Profile from "./components/home/Profile";
import AboutSection from "./components/home/About_us";
import ModelViewer from "./components/home/ModelViewer";
import ProductsSection from "./components/home/Products_us";
import Services_home from "./components/home/Services_home";

import Testimonials from "./components/home/Testimonials";
import Blogs from "./components/Blogs";
import FAQ from "./components/home/FAQ";

// Main pages

import About from "./components/About";
import ProductsPage from "./components/Products";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Contact from "./components/Contact_us";



import AluminiumProfile from "./components/Page/AluminiumProfile";

// Start each new page at the top
function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search]);

  return null;
}

function HomePage() {
  return (
    <>
    <Topscrolling/>
      <Home />
      <Profile />
      <Ballpit />
      <AboutSection />
      <ModelViewer />
      <ProductsSection />
<Services_home/>
      
      <Testimonials />
      <FAQ />
    </>
  );
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold text-[#0f2157] dark:text-white">404</h1>
      <p className="mt-4 text-lg theme-muted">Page not found</p>
      <Link
        to="/"
        className="mt-6 bg-[#f7941d] text-[#0f2157] px-6 py-3 rounded-lg font-bold"
      >
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductsPage />} />
<Route path ="/services"element={<Services/>}/>
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />

          // Inside your Routes:
<Route
  path="/aluminiumprofile"
  element={<AluminiumProfile />}
/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
