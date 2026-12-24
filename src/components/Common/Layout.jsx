
import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
  return (
    <div className="min-h-screen theme-bg theme-text transition-colors duration-300">

      {/* HEADER */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Layout;
