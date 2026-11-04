
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { AnimatePresence } from "framer-motion";

import {
  BookOpen,
  GraduationCap,
  Microscope,
  Atom,
  FlaskConical,
  Brain,
  Target,
  Users,
  Lightbulb,
  Trophy,
  CheckCircle2,
  Sparkles,
   ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ==========================================
// IMAGE ASSETS
// ==========================================

import banner1 from "../assets/banner1.jpeg";
import banner2 from "../assets/banner2.jpeg";
import banner3 from "../assets/banner3.jpeg";

import groupPhoto from "../assets/group_photo.jpeg";
import happyStudents from "../assets/happy students.jpeg";
// import classroom from "../assets/classroom.jpeg";
import facultyPhoto from "../assets/with faculty.jpeg";
import directorPhoto from "../assets/karunesh.jpeg";
import personalAttention from "../assets/personal attention.jpeg";
import classPhoto from "../assets/class.jpeg";
import officePhoto from "../assets/office2.jpeg";

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

// ==========================================
// COURSE DATA
// ==========================================

const courses = [
  {
    number: "01",
    title: "JEE Advanced",
    subtitle: "For future IITians",
    description:
      "In-depth concepts, advanced problem-solving and analytical skill development for IIT aspirants.",
    accent: "#FFDA36",
    icon: Atom,
    path: "/courses/jee-advanced",
    label: "ENGINEERING",
  },
  {
    number: "02",
    title: "JEE Mains",
    subtitle: "Build your engineering future",
    description:
      "Structured preparation for NITs, IITs, CFTIs and other leading engineering institutions.",
    accent: "#E32620",
    icon: GraduationCap,
    path: "/courses/jee-mains",
    label: "ENGINEERING",
  },
  {
    number: "03",
    title: "NEET",
    subtitle: "Your medical journey begins",
    description:
      "Build strong foundations in Physics, Chemistry and Biology through focused preparation.",
    accent: "#FFDA36",
    icon: Microscope,
    path: "/courses/neet",
    label: "MEDICAL",
  },
  {
    number: "04",
    title: "MHT-CET",
    subtitle: "Prepare with confidence",
    description:
      "Focused preparation, concept clarity and exam-oriented learning for MHT-CET aspirants.",
    accent: "#E32620",
    icon: FlaskConical,
    path: "/courses/mht-cet",
    label: "STATE ENTRANCE",
  },
  {
    number: "05",
    title: "XI–XII Foundation",
    subtitle: "Strong concepts. Strong future.",
    description:
      "Develop academic understanding and build the foundations needed for competitive examinations.",
    accent: "#FFDA36",
    icon: BookOpen,
    path: "/courses",
    label: "FOUNDATION",
  },
  {
    number: "06",
    title: "Crash Courses",
    subtitle: "Focused preparation",
    description:
      "Intensive revision and exam-oriented preparation for students approaching their examinations.",
    accent: "#E32620",
    icon: Target,
    path: "/courses/crash-courses",
    label: "INTENSIVE PROGRAMME",
  },
];

// ==========================================
// SMALL REUSABLE COMPONENTS
// ==========================================

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.22em] ${
        light ? "text-[#FFDA36]" : "text-[#E32620]"
      }`}
    >
      <span className="h-[2px] w-8 bg-current" />
      {children}
    </div>
  );
}

function AnimatedButton({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center justify-center gap-3 rounded-lg px-7 py-4 text-sm font-bold transition-all duration-300 hover:-translate-y-1 ${
        secondary
          ? "border border-white/35 bg-white/5 text-white hover:border-[#FFDA36] hover:bg-[#FFDA36] hover:text-[#171717]"
          : "bg-[#E32620] text-white shadow-[0_8px_24px_rgba(227,38,32,0.2)] hover:bg-[#BD1C17] hover:shadow-[0_12px_28px_rgba(227,38,32,0.3)]"
      }`}
    >
      {children}
      <ArrowUpRight
        size={17}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </Link>
  );
}

function RevealImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        whileHover={{ scale: 1.045 }}
        transition={{ duration: 0.6 }}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

// ==========================================
// MAIN HOMEPAGE
// ==========================================

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const heroSlides = [
  {
    image: banner1,
    label: "A LEGACY OF LEARNING",
  },
  {
    image: banner2,
    label: "LEARN WITH PURPOSE",
  },
  {
    image: banner3,
    label: "BUILD YOUR FUTURE",
  },
];

const [activeSlide, setActiveSlide] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }, 6000);

  return () => clearInterval(interval);
}, []);

  return (
    <main className="overflow-hidden bg-[#FFFDF9] text-[#202020]">

      {/* ======================================
          01. CINEMATIC HERO
      ====================================== */}

{/* ==========================================
    01. CINEMATIC HERO CAROUSEL
========================================== */}

<section
  ref={heroRef}
  className="relative isolate flex min-h-[570px] items-center overflow-hidden bg-[#151515] sm:min-h-[610px] lg:min-h-[680px]"
>

  {/* BACKGROUND IMAGE CAROUSEL */}

  <div className="absolute inset-0 -z-20 overflow-hidden">

    <AnimatePresence mode="sync">
      <motion.img
        key={activeSlide}
        src={heroSlides[activeSlide].image}
        alt="Sparkle Solutions academic environment"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          opacity: { duration: 1.2 },
          scale: { duration: 7, ease: "linear" },
        }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </AnimatePresence>

  </div>

  {/* DARK IMAGE OVERLAYS */}

  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101010]/75 via-[#101010]/60 to-[#101010]/15" />

  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101010]/65 via-transparent to-[#101010]/15" />

  {/* DECORATIVE LIGHT */}

  <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#E32620]/15 blur-[120px]" />

  {/* HERO CONTENT */}

  <motion.div
    style={{ opacity: heroOpacity }}
    className="relative mx-auto grid w-full max-w-[1440px] items-center px-6 py-20 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-24"
  >

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="max-w-2xl"
    >

      {/* ADMISSION BADGE */}

      <motion.div variants={fadeUp}>
        <div className="inline-flex items-center gap-3 rounded-full border border-[#FFDA36]/30 bg-black/30 px-4 py-2.5 backdrop-blur-md">

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFDA36] opacity-70" />
            <span className="relative h-2 w-2 rounded-full bg-[#FFDA36]" />
          </span>

          <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#FFDA36] sm:text-xs">
            Admissions Open · 2027–28
          </span>

        </div>
      </motion.div>

      {/* BRAND LINE */}

      <motion.p
        variants={fadeUp}
        className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65 sm:text-xs"
      >
        Karunesh Kumar's Sparkle Solutions
        <span className="mx-2 text-[#FFDA36]">·</span>
        Since 2007
      </motion.p>

      {/* MAIN HEADING */}

      <motion.h1
        variants={fadeUp}
        className="mt-5 text-[34px] font-black leading-[1.13] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[52px] xl:text-[58px]"
      >
        Every Great Future
        <br />

        Begins With A

        <span className="relative mt-1 block text-[#FFDA36]">
          Strong Foundation.

          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.1,
              delay: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute -bottom-2 left-0 h-[3px] w-[65%] origin-left rounded-full bg-[#E32620]"
          />

        </span>
      </motion.h1>

      {/* DESCRIPTION */}

      <motion.p
        variants={fadeUp}
        className="mt-7 max-w-lg text-[13px] leading-7 text-white/70 sm:text-sm"
      >
        Great results begin with clear concepts, focused preparation
        and the right guidance. Build your academic foundation with
        Sparkle Solutions.
      </motion.p>

      {/* CTA BUTTONS */}

      <motion.div
        variants={fadeUp}
        className="mt-7 flex flex-wrap gap-3"
      >

        <AnimatedButton to="/courses">
          Explore Courses
        </AnimatedButton>

        <AnimatedButton to="/contact" secondary>
          Enquire Now
        </AnimatedButton>

      </motion.div>

      {/* EXAM CATEGORIES */}

      <motion.div
        variants={fadeUp}
        className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/20 pt-5"
      >

        {["JEE", "NEET", "MHT-CET", "XI–XII"].map((item) => (
          <span
            key={item}
            className="text-[10px] font-extrabold tracking-[0.13em] text-white/75 sm:text-xs"
          >
            {item}
            <span className="ml-2 text-[#FFDA36]">✦</span>
          </span>
        ))}

      </motion.div>

    </motion.div>

    {/* RIGHT SIDE VISUAL */}

    <motion.div
      initial={{ opacity: 0, x: 45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.4 }}
      className="relative hidden min-h-[400px] items-center justify-center lg:flex"
    >

      {/* FLOATING STUDENT IMAGE */}

      {/* <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative h-[330px] w-[270px] overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-2 shadow-2xl"
      >

        <img
          src={happyStudents}
          alt="Sparkle Solutions students"
          className="h-full w-full rounded-xl object-cover"
        />

      </motion.div> */}

      {/* EXPERIENCE BADGE */}

      {/* <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-1 top-2 z-20 flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full border-[4px] border-[#151515] bg-[#FFDA36] shadow-xl"
      >
        <span className="text-2xl font-black text-[#171717]">
          19+
        </span>

        <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#171717]">
          Years
        </span>

      </motion.div> */}

      {/* FLOATING CLASSROOM CARD */}

      {/* <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute -bottom-5 -left-10 z-20 w-[220px] rounded-xl border border-white/20 bg-white p-2 shadow-2xl"
      > */}

        {/* <img
          src={classroom}
          alt="Sparkle classroom"
          className="h-[105px] w-full rounded-lg object-cover"
        /> */}

        {/* <div className="px-3 pb-2 pt-3">
          <p className="text-xs font-extrabold text-[#222]">
            Learning with purpose.
          </p>

          <p className="mt-1 text-[10px] text-gray-500">
            Building stronger foundations.
          </p>
        </div> */}

      {/* </motion.div> */}

    </motion.div>

  </motion.div>

  {/* CAROUSEL CONTROLS */}

  <div className="absolute bottom-7 right-6 z-30 flex items-center gap-3 sm:right-10 lg:right-14">

    {/* SLIDE NUMBER */}

    <span className="mr-2 text-xs font-bold tracking-widest text-white">
      0{activeSlide + 1}
      <span className="mx-2 text-white/40">/</span>
      0{heroSlides.length}
    </span>

    {/* PREVIOUS */}

    <button
      type="button"
      aria-label="Previous slide"
      onClick={() =>
        setActiveSlide(
          (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
        )
      }
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white transition-all duration-300 hover:border-[#FFDA36] hover:bg-[#FFDA36] hover:text-[#171717]"
    >
      <ChevronLeft size={19} />
    </button>

    {/* NEXT */}

    <button
      type="button"
      aria-label="Next slide"
      onClick={() =>
        setActiveSlide(
          (prev) => (prev + 1) % heroSlides.length
        )
      }
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white transition-all duration-300 hover:border-[#FFDA36] hover:bg-[#FFDA36] hover:text-[#171717]"
    >
      <ChevronRight size={19} />
    </button>

  </div>

  {/* SLIDE INDICATORS */}

  <div className="absolute bottom-10 left-6 z-30 flex items-center gap-2 sm:left-10 lg:left-14">

    {heroSlides.map((slide, index) => (
      <button
        key={slide.label}
        type="button"
        aria-label={`Go to slide ${index + 1}`}
        onClick={() => setActiveSlide(index)}
        className={`h-[3px] rounded-full transition-all duration-500 ${
          activeSlide === index
            ? "w-10 bg-[#FFDA36]"
            : "w-5 bg-white/40 hover:bg-white"
        }`}
      />
    ))}

  </div>

  {/* SCROLL INDICATOR */}

  <motion.div
    animate={{ y: [0, 7, 0] }}
    transition={{ duration: 1.7, repeat: Infinity }}
    className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 xl:flex"
  >
    <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
      Scroll to explore
    </span>

    <ChevronDown size={17} />
  </motion.div>

</section>


      {/* ======================================
          02. ACADEMIC STRIP
      ====================================== */}

      <section className="relative z-10 overflow-hidden border-b border-[#EAE2D8] bg-[#FFF9EF] py-7">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-7 px-6 md:grid-cols-4 md:px-10 lg:px-14">

          {[
            {
              title: "Since 2007",
              sub: "Academic experience",
              icon: Trophy,
            },
            {
              title: "JEE",
              sub: "Engineering preparation",
              icon: Atom,
            },
            {
              title: "NEET",
              sub: "Medical preparation",
              icon: Microscope,
            },
            {
              title: "MHT-CET",
              sub: "Entrance preparation",
              icon: GraduationCap,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E32620]/10 text-[#E32620]">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-black text-[#202020] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>
      </section>

      {/* ======================================
          03. ABOUT SPARKLE
      ====================================== */}

      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:px-14">

          {/* Image composition */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative min-h-[460px]"
          >
            <div className="absolute left-0 top-0 h-[370px] w-[82%] overflow-hidden rounded-2xl">
              <img
                src={groupPhoto}
                alt="Sparkle Solutions students"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 right-0 h-[210px] w-[52%] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl">
              <img
                src={personalAttention}
                alt="Personal attention at Sparkle Solutions"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -left-3 bottom-16 rounded-xl bg-[#E32620] px-6 py-5 text-white shadow-xl sm:left-0">
              <p className="text-3xl font-black">2007</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/80">
                The Beginning
              </p>
            </div>

            <div className="absolute right-4 top-4 h-24 w-24 rounded-full border border-[#FFDA36] opacity-60" />
          </motion.div>

          {/* Content */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SectionLabel>About Sparkle Solutions</SectionLabel>

            <h2 className="text-4xl font-black leading-[1.15] tracking-tight text-[#202020] sm:text-5xl">
              More Than Coaching.
              <span className="mt-2 block text-[#E32620]">
                A Foundation For Life.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-gray-600">
              Since 2007, Karunesh Kumar's Sparkle Solutions has been
              committed to helping students build strong academic
              foundations and approach competitive examinations
              with confidence.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600">
              We believe that meaningful learning comes from conceptual
              clarity, consistent effort, focused mentorship and
              an environment that encourages students to achieve more.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Concept-focused learning",
                "Individual attention and guidance",
                "Structured examination preparation",
                "Strong academic foundations",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#E32620]"
                  />
                  <span className="text-sm font-semibold text-[#353535]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <AnimatedButton to="/about">
                Discover Our Story
              </AnimatedButton>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ======================================
          04. COURSES
      ====================================== */}

      <section className="relative bg-[#F8F5EF] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <SectionLabel>Academic Programmes</SectionLabel>

              <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-[#202020] sm:text-5xl">
                Choose Your Path.
                <span className="block text-[#E32620]">
                  Prepare For What's Ahead.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500">
                Explore academic programmes designed around your
                educational goals and examination preparation.
              </p>
            </div>

            <Link
              to="/courses"
              className="group inline-flex items-center gap-3 text-sm font-bold text-[#E32620] transition-all hover:gap-5"
            >
              View All Courses
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {courses.map((course) => {
              const Icon = course.icon;

              return (
                <motion.div
                  key={course.number}
                  variants={fadeUp}
                  whileHover={{ y: -9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E9E1D6] bg-white p-7 shadow-[0_5px_20px_rgba(0,0,0,0.025)] transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.09)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black tracking-widest text-gray-300">
                      {course.number}
                    </span>

                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110"
                      style={{
                        backgroundColor: `${course.accent}25`,
                        color:
                          course.accent === "#E32620"
                            ? "#E32620"
                            : "#8A6B00",
                      }}
                    >
                      <Icon size={23} />
                    </div>
                  </div>

                  <p className="mt-8 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E32620]">
                    {course.label}
                  </p>

                  <h3 className="mt-3 text-2xl font-black text-[#202020]">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-xs font-bold text-gray-500">
                    {course.subtitle}
                  </p>

                  <p className="mt-5 min-h-[75px] text-sm leading-7 text-gray-500">
                    {course.description}
                  </p>

                  <Link
                    to={course.path}
                    className="mt-7 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-wider text-[#E32620] transition-all duration-300 group-hover:gap-5"
                  >
                    Explore Programme
                    <ArrowRight size={16} />
                  </Link>

                  <div
                    className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
                    style={{ backgroundColor: course.accent }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* ======================================
          05. WHY SPARKLE
      ====================================== */}

      <section className="relative overflow-hidden bg-[#171717] py-24 text-white lg:py-32">
        <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-[#E32620]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <SectionLabel light>Why Sparkle Solutions</SectionLabel>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              The Difference Is In
              <span className="block text-[#FFDA36]">
                How You Learn.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/55">
              Effective preparation is built on understanding,
              consistency, guidance and the right academic environment.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: Lightbulb,
                title: "Conceptual Clarity",
                description:
                  "Focus on understanding the fundamentals instead of relying only on memorisation.",
              },
              {
                icon: Users,
                title: "Personal Attention",
                description:
                  "A learning environment that recognises individual academic needs.",
              },
              {
                icon: Target,
                title: "Focused Preparation",
                description:
                  "Structured learning directed towards examination requirements.",
              },
              {
                icon: Brain,
                title: "Analytical Thinking",
                description:
                  "Encouraging logical reasoning and independent problem-solving.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition-colors duration-300 hover:border-[#FFDA36]/40 hover:bg-white/[0.07]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFDA36]/10 text-[#FFDA36]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/50">
                    {item.description}
                  </p>

                  <div className="mt-7 h-[2px] w-9 rounded-full bg-[#E32620]" />
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ======================================
          06. DIRECTOR / MENTOR
      ====================================== */}

      <section className="overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-14">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-[430px]"
          >
            <div className="absolute -left-5 -top-5 h-28 w-28 border-l-[5px] border-t-[5px] border-[#FFDA36]" />

            <div className="relative h-[490px] overflow-hidden rounded-2xl bg-[#F4EEE3]">
              <img
                src={directorPhoto}
                alt="Karunesh Kumar"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="absolute -bottom-5 -right-4 rounded-xl bg-[#E32620] px-7 py-5 text-white shadow-xl">
              <p className="text-lg font-black">Since 2007</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/75">
                Sparkle Solutions
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SectionLabel>Leadership & Guidance</SectionLabel>

            <h2 className="text-4xl font-black leading-tight text-[#202020] sm:text-5xl">
              Education Begins
              <span className="block text-[#E32620]">
                With The Right Guidance.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-gray-600">
              Founded by Mr. Karunesh Kumar in 2007, Sparkle Solutions
              is built around the belief that every student deserves
              a strong academic foundation and focused guidance.
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              The institute's approach centres on conceptual
              understanding, academic discipline and helping students
              work towards their educational ambitions.
            </p>

            <div className="mt-9 border-l-[3px] border-[#FFDA36] pl-6">
              <p className="text-lg font-bold italic leading-8 text-[#292929]">
                "Strong concepts create confident learners."
              </p>
              <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#E32620]">
                Karunesh Kumar · Founder
              </p>
            </div>

            <div className="mt-10">
              <AnimatedButton to="/about">
                Know Our Story
              </AnimatedButton>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ======================================
          07. CLASSROOM EXPERIENCE
      ====================================== */}

      <section className="bg-[#F8F5EF] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <SectionLabel>Inside Sparkle</SectionLabel>

            <h2 className="max-w-3xl text-4xl font-black leading-tight text-[#202020] sm:text-5xl">
              An Environment That
              <span className="block text-[#E32620]">
                Encourages Growth.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500">
              Learning is more than attending a class. It is about
              building confidence, asking questions and growing
              through consistent effort.
            </p>
          </motion.div>

          <div className="grid auto-rows-[230px] gap-4 md:grid-cols-3 md:auto-rows-[260px]">

            <RevealImage
              src={banner2}
              alt="Sparkle academic environment"
              className="row-span-2 rounded-2xl"
            />

            <RevealImage
              src={happyStudents}
              alt="Sparkle students"
              className="rounded-2xl"
            />

            <RevealImage
              src={facultyPhoto}
              alt="Faculty at Sparkle Solutions"
              className="rounded-2xl"
            />

            <RevealImage
              src={classPhoto}
              alt="Sparkle classroom"
              className="rounded-2xl"
            />

            <RevealImage
              src={officePhoto}
              alt="Sparkle Solutions campus"
              className="rounded-2xl"
            />

          </div>

        </div>
      </section>

      {/* ======================================
          08. STUDENT COMMUNITY
      ====================================== */}

      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:px-14">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SectionLabel>Learning Together</SectionLabel>

            <h2 className="text-4xl font-black leading-tight text-[#202020] sm:text-5xl">
              Every Student.
              <span className="block text-[#E32620]">
                Every Ambition.
              </span>
              <span className="block">A New Possibility.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-gray-600">
              Every academic journey is different. At Sparkle,
              students are encouraged to learn, participate,
              improve and develop the confidence to pursue
              their goals.
            </p>

            <div className="mt-9">
              <AnimatedButton to="/why-sparkle">
                Discover Sparkle
              </AnimatedButton>
            </div>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={banner3}
                alt="Sparkle Solutions students"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-5 max-w-[250px] rounded-xl bg-[#FFDA36] p-6 shadow-xl sm:-left-8">
              <Sparkles size={23} className="text-[#E32620]" />
              <p className="mt-3 text-lg font-black leading-snug text-[#171717]">
                Your journey starts with a single step.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ======================================
          09. ADMISSIONS CTA
      ====================================== */}

      <section className="relative overflow-hidden bg-[#E32620] py-24 lg:py-32">

        <div className="pointer-events-none absolute -right-20 -top-40 h-[450px] w-[450px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-28 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-[1200px] px-6 text-center md:px-10">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white">
              <span className="h-2 w-2 rounded-full bg-[#FFDA36]" />
              Admissions Open · 2027–28
            </span>

            <h2 className="mx-auto mt-9 max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Your Future Doesn't
              <span className="block text-[#FFDA36]">
                Wait. Neither Should You.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
              Take the first step towards your academic goals.
              Explore our programmes and connect with Sparkle Solutions.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#FFDA36] px-8 py-4 text-sm font-black text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Begin Your Journey
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:+918806140001"
                className="inline-flex items-center gap-3 rounded-lg border border-white/50 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#E32620]"
              >
                Talk To Us
                <ArrowRight size={17} />
              </a>

            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}
