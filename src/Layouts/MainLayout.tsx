
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Popup from "../Components/Popup";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#181818]">
      <ScrollToTop />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      <Popup />
    </div>
  );
}
