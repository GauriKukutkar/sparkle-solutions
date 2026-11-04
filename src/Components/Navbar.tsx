
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import sparkleLogo from "../assets/sparkle_solutions_logo.jpeg";

const courses = [
  { label: "JEE Advanced", path: "/courses/jee-advanced" },
  { label: "JEE Mains", path: "/courses/jee-mains" },
  { label: "MHT-CET", path: "/courses/mht-cet" },
  { label: "NEET", path: "/courses/neet" },
  { label: "Crash Courses", path: "/courses/crash-courses" },
];

const announcements = [
  "ADMISSIONS OPEN 2027–28",
  "JEE · NEET · MHT-CET",
  "CLASSES XI–XII",
  "YOUR JOURNEY TO EXCELLENCE STARTS HERE",
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `group relative flex items-center gap-1 py-3 text-[14px] font-semibold transition-colors duration-300 ${
    isActive
      ? "text-[#E32620]"
      : "text-[#252525] hover:text-[#E32620]"
  }`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileOpen(false);
    setMobileCoursesOpen(false);
  };

  return (
    <>
      {/* ================= ANNOUNCEMENT TICKER ================= */}

      <div className="relative flex h-[42px] items-center overflow-hidden bg-[#E32620] text-white">
        <div className="group flex w-full overflow-hidden">

          <div className="sparkle-marquee flex w-max shrink-0 items-center">

            {[0, 1, 2, 3].map((group) => (
              <div
                key={group}
                className="flex shrink-0 items-center"
                aria-hidden={group !== 0}
              >
                {announcements.map((item, index) => (
                  <Link
                    key={`${group}-${index}`}
                    to="/courses"
                    tabIndex={group === 0 ? 0 : -1}
                    className="flex shrink-0 items-center gap-3 px-7 text-[11px] font-bold uppercase tracking-[0.13em] transition-colors hover:text-[#FFDA36] sm:text-xs"
                  >
                    {index === 0 ? (
                      <span className="flex items-center gap-2 text-[#FFDA36]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFDA36] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFDA36]" />
                        </span>
                        {item}
                      </span>
                    ) : (
                      <span>{item}</span>
                    )}

                    <span className="ml-4 text-[#FFDA36]">✦</span>
                  </Link>
                ))}
              </div>
            ))}

          </div>
        </div>

        {/* Right-side visual accent */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#E32620] to-transparent" />
      </div>

      {/* ================= MAIN NAVBAR ================= */}

      <header
        className={`sticky top-0 z-50 w-full border-b border-[#EAE3DA] bg-[#FFFDF9]/95 backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "shadow-[0_8px_28px_rgba(0,0,0,0.09)]"
            : "shadow-[0_2px_10px_rgba(0,0,0,0.025)]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 transition-all duration-500 sm:px-8 lg:px-12 ${
            scrolled ? "min-h-[72px]" : "min-h-[96px]"
          }`}
        >
          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Sparkle Solutions Home"
            className="shrink-0"
          >
            <img
              src={sparkleLogo}
              alt="Karunesh Kumar's Sparkle Solutions — Since 2007"
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled
                  ? "h-[46px] max-w-[165px]"
                  : "h-[61px] max-w-[205px]"
              }`}
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-9"
          >
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Home
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#E32620] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About Us
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#E32620] transition-all duration-300 group-hover:w-full" />
            </NavLink>

            {/* COURSES DROPDOWN */}

            <div className="group relative">
              <NavLink
                to="/courses"
                className={`${navLinkClass} cursor-pointer`}
              >
                Courses
                <ArrowDown
                  size={14}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#E32620] transition-all duration-300 group-hover:w-full" />
              </NavLink>

              <div className="invisible absolute left-1/2 top-full z-50 w-[290px] -translate-x-1/2 translate-y-4 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-[#EEE5D9] bg-white p-3 shadow-[0_18px_50px_rgba(0,0,0,0.13)]">

                  <div className="mb-2 rounded-xl bg-[#FFF7E5] px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E32620]">
                      Explore programmes
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#242424]">
                      Find your path to success.
                    </p>
                  </div>

                  {courses.map((course, index) => (
                    <Link
                      key={course.path}
                      to={course.path}
                      className="group/item flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-[#333] transition-all duration-200 hover:translate-x-1 hover:bg-[#FFF5E8] hover:text-[#E32620]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0ED] text-[10px] font-bold text-[#E32620]">
                          0{index + 1}
                        </span>
                        {course.label}
                      </span>

                      <ArrowUpRight
                        size={15}
                        className="opacity-0 transition-all group-hover/item:translate-x-1 group-hover/item:opacity-100"
                      />
                    </Link>
                  ))}

                  <Link
                    to="/courses"
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#E32620] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#BE1E19]"
                  >
                    Explore All Courses
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            <NavLink to="/results" className={navLinkClass}>
              Results
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#E32620] transition-all duration-300 group-hover:w-full" />
            </NavLink>

            <NavLink to="/why-sparkle" className={navLinkClass}>
              Why Sparkle
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#E32620] transition-all duration-300 group-hover:w-full" />
            </NavLink>
          </nav>

          {/* DESKTOP CTA */}

          <Link
            to="/contact"
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#E32620] px-5 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_rgba(227,38,32,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C91D18] hover:shadow-[0_9px_22px_rgba(227,38,32,0.25)] md:flex"
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EAE3DA] text-[#252525] transition-all hover:border-[#E32620] hover:text-[#E32620] lg:hidden"
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        <div
          className={`grid overflow-hidden transition-all duration-500 ease-in-out lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="min-h-0 overflow-hidden border-t border-[#EEE5D9] bg-[#FFFDF9] px-5"
          >
            <div className="py-4">

              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className="block border-b border-[#EEE5D9] py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#E32620]"
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                onClick={closeMenu}
                className="block border-b border-[#EEE5D9] py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#E32620]"
              >
                About Us
              </NavLink>

              {/* MOBILE COURSES */}

              <div className="border-b border-[#EEE5D9]">
                <button
                  type="button"
                  onClick={() => setMobileCoursesOpen((open) => !open)}
                  aria-expanded={mobileCoursesOpen}
                  className="flex w-full items-center justify-between py-3.5 text-sm font-semibold text-[#252525]"
                >
                  Courses
                  <ArrowDown
                    size={17}
                    className={`transition-transform duration-300 ${
                      mobileCoursesOpen ? "rotate-180 text-[#E32620]" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid overflow-hidden transition-all duration-300 ${
                    mobileCoursesOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mb-3 ml-2 border-l-2 border-[#FFDA36] pl-4">
                      <Link
                        to="/courses"
                        onClick={closeMenu}
                        className="block py-2 text-sm font-bold text-[#E32620]"
                      >
                        All Courses
                      </Link>

                      {courses.map((course) => (
                        <Link
                          key={course.path}
                          to={course.path}
                          onClick={closeMenu}
                          className="block py-2 text-sm text-[#555] transition-colors hover:text-[#E32620]"
                        >
                          {course.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <NavLink
                to="/results"
                onClick={closeMenu}
                className="block border-b border-[#EEE5D9] py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#E32620]"
              >
                Results
              </NavLink>

              <NavLink
                to="/why-sparkle"
                onClick={closeMenu}
                className="block border-b border-[#EEE5D9] py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#E32620]"
              >
                Why Sparkle
              </NavLink>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#E32620] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#C91D18]"
              >
                Enquire Now
                <ArrowUpRight size={17} />
              </Link>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#EEE5D9] pt-4">
                <a
                  href="tel:+918806140001"
                  className="flex items-center gap-2 text-sm font-semibold text-[#292929]"
                >
                  <Phone size={15} className="text-[#E32620]" />
                  8806140001
                </a>

                <a
                  href="tel:+917875140003"
                  className="flex items-center gap-2 text-sm font-semibold text-[#292929]"
                >
                  <Phone size={15} className="text-[#E32620]" />
                  7875140003
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
