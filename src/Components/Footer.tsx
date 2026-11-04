
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  MapPin,
  Phone,
  BookOpen,
} from "lucide-react";

import sparkleLogo from "../assets/sparkle_solutions_logo.jpeg";

import prospectusPdf from "../assets/Prospectus/prospectus sparkle 2025.pdf";
// import crashCoursePdf from "../assets/crash-course.pdf";
// import bridgeCoursePdf from "../assets/bridge-course.pdf";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "All Courses", path: "/courses" },
  { label: "Results", path: "/results" },
  { label: "Why Sparkle", path: "/why-sparkle" },
  { label: "Contact Us", path: "/contact" },
];

const courseLinks = [
  { label: "JEE Advanced", path: "/courses/jee-advanced" },
  { label: "JEE Mains", path: "/courses/jee-mains" },
  { label: "MHT-CET", path: "/courses/mht-cet" },
  { label: "NEET", path: "/courses/neet" },
  { label: "Crash Courses", path: "/courses/crash-courses" },
];

const downloads = [
  {
    label: "Complete Prospectus",
    description: "Explore Sparkle Solutions",
    file: prospectusPdf,
    icon: BookOpen,
  },
  // {
  //   label: "Crash Course",
  //   description: "Download course details",
  //   file: crashCoursePdf,
  //   icon: FileText,
  // },
  // {
  //   label: "Bridge Course",
  //   description: "Explore bridge programmes",
  //   file: bridgeCoursePdf,
  //   icon: GraduationCap,
  // },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: "f",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "◎",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: "▶",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "in",
  },
];

export default function Footer() {
  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#151515] text-white">

      {/* Decorative background elements */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#E32620]/[0.07] blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#FFDA36]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 pb-8 pt-16 md:px-10 lg:px-12 lg:pt-20">

        {/* FOOTER MAIN GRID */}

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-9">

          {/* BRAND SECTION */}

          <div className="lg:col-span-1">

            <Link
              to="/"
              aria-label="Sparkle Solutions Home"
              className="inline-block"
            >
              <img
                src={sparkleLogo}
                alt="Karunesh Kumar's Sparkle Solutions"
                className="h-auto w-[190px] object-contain"
              />
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              Turning insights into brilliance. Building strong
              foundations and guiding students towards academic
              excellence since 2007.
            </p>

            <div className="mt-7 flex items-center gap-3">

              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sm font-bold text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFDA36] hover:bg-[#FFDA36] hover:text-[#181818]"
                >
                  {icon}
                </a>
              ))}

            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#FFDA36]/25 bg-[#FFDA36]/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#FFDA36]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFDA36]">
                Excellence Since 2007
              </span>
            </div>

          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>

            <div className="mt-4 h-[3px] w-10 rounded-full bg-[#E32620]" />

            <ul className="mt-7 space-y-4">

              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-[#FFDA36]"
                  >
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-[#FFDA36] opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* COURSES */}

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Our Courses
            </h3>

            <div className="mt-4 h-[3px] w-10 rounded-full bg-[#E32620]" />

            <ul className="mt-7 space-y-4">

              {courseLinks.map((course) => (
                <li key={course.path}>
                  <Link
                    to={course.path}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-[#FFDA36]"
                  >
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-[#FFDA36] opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                    {course.label}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* DOWNLOAD SECTION */}

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Downloads
            </h3>

            <div className="mt-4 h-[3px] w-10 rounded-full bg-[#E32620]" />

            <p className="mt-5 text-xs leading-6 text-white/45">
              Access our academic information and course documents.
            </p>

            <div className="mt-5 space-y-3">

              {downloads.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.file}
                    download
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFDA36]/40 hover:bg-[#FFDA36]/[0.07]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E32620]/15 text-[#FFDA36] transition-colors duration-300 group-hover:bg-[#E32620] group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white transition-colors group-hover:text-[#FFDA36]">
                        {item.label}
                      </p>

                      <p className="mt-1 text-[10px] text-white/40">
                        {item.description}
                      </p>
                    </div>

                    <Download
                      size={16}
                      className="shrink-0 text-[#FFDA36] transition-transform duration-300 group-hover:translate-y-1"
                    />
                  </a>
                );
              })}

            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Get in Touch
            </h3>

            <div className="mt-4 h-[3px] w-10 rounded-full bg-[#E32620]" />

            <div className="mt-7 space-y-6">

              <a
                href="tel:+918806140001"
                className="group flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-[#FFDA36]"
              >
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#FFDA36]"
                />

                <span>
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/35">
                    Call us
                  </span>
                  8806140001
                </span>
              </a>

              <a
                href="tel:+917875140003"
                className="group flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-[#FFDA36]"
              >
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#FFDA36]"
                />

                <span>
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/35">
                    Alternate number
                  </span>
                  7875140003
                </span>
              </a>

              <div className="flex items-start gap-3 text-sm leading-7 text-white/60">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#FFDA36]"
                />

                <span>
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/35">
                    Visit us
                  </span>

                  9, Yashoda Nagar,
                  <br />
                  Near Renuka Mata Mandir,
                  <br />
                  Hingna Road, Nagpur.
                </span>
              </div>

            </div>

            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#FFDA36] transition-all duration-300 hover:gap-4"
            >
              Enquire Now
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>

        </div>

        {/* BRAND STATEMENT */}

        <div className="relative mt-16 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] px-6 py-8 md:px-10">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                The Sparkle Difference
              </p>

              <h3 className="mt-3 max-w-xl text-xl font-bold leading-relaxed text-white md:text-2xl">
                Building confidence.
                <span className="text-[#FFDA36]">
                  {" "}Strengthening concepts.
                </span>
                {" "}Preparing for tomorrow.
              </h3>
            </div>

            <Link
              to="/courses"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-[#E32620] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C91D18]"
            >
              Explore Courses
              <ArrowRight size={17} />
            </Link>

          </div>
        </div>

        {/* BACK TO TOP */}

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-6 text-white/40">
            Inspiring minds. Empowering futures. Since 2007.
          </p>

          <button
            type="button"
            onClick={backToTop}
            className="group inline-flex items-center gap-3 self-start text-xs font-bold uppercase tracking-wider text-[#FFDA36] transition-all duration-300 hover:-translate-y-1 sm:self-auto"
          >
            Back to top

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFDA36]/40 transition-all duration-300 group-hover:bg-[#FFDA36] group-hover:text-[#181818]">
              <ArrowUp size={16} />
            </span>
          </button>

        </div>

        {/* COPYRIGHT */}

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Sparkle Solutions.
            All rights reserved.
          </p>

          <p className="font-medium tracking-wider">
            NAGPUR, MAHARASHTRA, INDIA
          </p>

        </div>

      </div>
    </footer>
  );
}
