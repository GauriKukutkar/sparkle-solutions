
import { Routes, Route, Link } from "react-router-dom";

import Main_Layout from "../Layouts/MainLayout";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Courses from "../Pages/Courses";
import Results from "../Pages/Results";
import WhySparkle from "../Pages/WhySparkle";
import Contact from "../Pages/Contact";

function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FFF9EF] px-6 text-center">
      <h1 className="text-6xl font-extrabold text-[#E32620]">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-[#181818]">
        Page Not Found
      </h2>

      <p className="mt-3 text-[#625D56]">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-lg bg-[#E32620] px-6 py-3 font-bold text-white transition hover:bg-[#C91D18]"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Main_Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseSlug" element={<Courses />} />

        <Route path="/results" element={<Results />} />

        <Route path="/why-sparkle" element={<WhySparkle />} />

        <Route path="/contact" element={<Contact />} />


        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
