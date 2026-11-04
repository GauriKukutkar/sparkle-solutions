
import { Link, useParams } from "react-router-dom";
import {
  motion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Atom,
  Microscope,
  FlaskConical,
  Target,
  Users,
  ChevronRight,
} from "lucide-react";

import happyStudents from "../assets/happy students.jpeg";
import classroom from "../assets/classroom.jpeg";
import facultyPhoto from "../assets/with faculty.jpeg";
import classPhoto from "../assets/class.jpeg";
import personalAttention from "../assets/personal attention.jpeg";

const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const courses = [
  {
    slug: "jee-advanced",
    title: "JEE Advanced",
    subtitle: "Prepare for IITs",
    category: "ENGINEERING",
    description:
      "Focused preparation for JEE Advanced with emphasis on advanced problem-solving, analytical thinking, and conceptual clarity.",
    seats: "32 seats per batch",
    audience: "Students targeting IITs",
    features: [
      "Advanced problem-solving practice",
      "Analytical and logical skill development",
      "Concept-focused preparation",
      "Structured practice and test series",
    ],
    subjects: ["Physics", "Chemistry", "Mathematics"],
    number: "01",
    accent: "#E32620",
  },
  {
    slug: "jee-mains",
    title: "JEE Mains",
    subtitle: "Your engineering pathway",
    category: "ENGINEERING",
    description:
      "Prepare for JEE Main with concept-based teaching, mock tests, time-management practice, and NCERT-aligned learning.",
    seats: "45 seats per batch",
    audience: "Students targeting engineering colleges",
    features: [
      "NCERT-aligned teaching",
      "Mock tests and practice papers",
      "Time-management strategies",
      "Concept revision and problem-solving",
    ],
    subjects: ["Physics", "Chemistry", "Mathematics"],
    number: "02",
    accent: "#D9A927",
  },
  {
    slug: "mht-cet",
    title: "MHT-CET",
    subtitle: "Maharashtra entrance preparation",
    category: "ENGINEERING",
    description:
      "Preparation for Maharashtra engineering and pharmacy entrance examinations with board-aligned teaching and speed-building practice.",
    seats: "50 seats per batch",
    audience: "Engineering and pharmacy aspirants",
    features: [
      "Maharashtra Board-aligned teaching",
      "Speed-building practice",
      "Entrance-focused question practice",
      "Revision and test preparation",
    ],
    subjects: ["Physics", "Chemistry", "Mathematics"],
    number: "03",
    accent: "#E32620",
  },
  {
    slug: "neet",
    title: "NEET",
    subtitle: "Your medical career starts here",
    category: "MEDICAL",
    description:
      "Focused preparation in Physics, Chemistry, and Biology with regular tests and practice papers.",
    seats: "45 seats per batch",
    audience: "Medical aspirants",
    features: [
      "Physics, Chemistry, and Biology",
      "Concept-based learning",
      "Regular tests and practice papers",
      "Structured revision",
    ],
    subjects: ["Physics", "Chemistry", "Biology"],
    number: "04",
    accent: "#D9A927",
  },
  {
    slug: "crash-courses",
    title: "Crash Courses",
    subtitle: "Focused preparation when time matters",
    category: "INTENSIVE PREPARATION",
    description:
      "Revision-focused courses designed to strengthen concepts, practise important questions, and prepare strategically for upcoming examinations.",
    seats: "Batch details on enquiry",
    audience: "JEE Advanced, JEE Mains, MHT-CET and NEET aspirants",
    features: [
      "Quick concept revision",
      "Exam-focused strategies",
      "Practice sets",
      "Focused preparation",
    ],
    subjects: ["Concept Revision", "Practice", "Exam Preparation"],
    number: "05",
    accent: "#E32620",
  },
];

const examIcons = [
  {
    icon: Atom,
    title: "Physics",
    description: "Understand concepts and develop problem-solving skills.",
  },
  {
    icon: FlaskConical,
    title: "Chemistry",
    description: "Build subject understanding through structured learning.",
  },
  {
    icon: Microscope,
    title: "Biology",
    description: "Strengthen Biology concepts for medical entrance preparation.",
  },
];

const learningSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Build clarity through concept-focused teaching and structured learning.",
  },
  {
    number: "02",
    title: "Practise",
    description:
      "Strengthen understanding through relevant questions and regular practice.",
  },
  {
    number: "03",
    title: "Evaluate",
    description:
      "Use tests and practice papers to assess preparation and identify areas for improvement.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Focus on revision, problem-solving and consistent academic progress.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
      <span className="h-[2px] w-7 bg-[#E32620]" />
      {children}
    </div>
  );
}

function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Courses() {
  const { courseSlug } = useParams();

  const selectedCourse = courses.find(
    (course) => course.slug === courseSlug
  );

  // INDIVIDUAL COURSE PAGE
  if (courseSlug && selectedCourse) {
    return (
      <main className="overflow-hidden bg-[#F7F5EF] text-[#171717]">

        {/* COURSE HERO */}
        <section className="relative bg-[#171717] text-white">
          <div className="mx-auto grid max-w-[1400px] lg:min-h-[510px] lg:grid-cols-[1.05fr_0.95fr]">

            <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16 lg:py-20">

              <Link
                to="/courses"
                className="mb-12 inline-flex w-fit items-center gap-2 text-xs font-semibold text-white/60 transition hover:text-[#FFDA36]"
              >
                <ChevronRight className="rotate-180" size={15} />
                All programmes
              </Link>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={reveal}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
                  {selectedCourse.category} · SPARKLE SOLUTIONS
                </p>

                <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl md:text-[58px] md:leading-[1.05]">
                  {selectedCourse.title}
                </h1>

                <p className="mt-3 text-lg font-medium text-[#FFDA36]">
                  {selectedCourse.subtitle}
                </p>

                <p className="mt-6 max-w-lg text-sm leading-7 text-white/65 md:text-base">
                  {selectedCourse.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="flex items-center gap-2 border border-white/15 px-4 py-3 text-xs text-white/80">
                    <Users size={16} className="text-[#FFDA36]" />
                    {selectedCourse.seats}
                  </span>

                  <span className="flex items-center gap-2 border border-white/15 px-4 py-3 text-xs text-white/80">
                    <GraduationCap size={16} className="text-[#FFDA36]" />
                    {selectedCourse.audience}
                  </span>
                </div>

                <Link
                  to="/contact"
                  className="mt-9 inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFDA36] hover:text-[#171717]"
                >
                  Enquire about this course
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden lg:min-h-full">
              <img
                src={
                  selectedCourse.slug === "neet"
                    ? personalAttention
                    : selectedCourse.slug === "crash-courses"
                    ? classPhoto
                    : classroom
                }
                alt={`${selectedCourse.title} preparation at Sparkle Solutions`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFDA36]">
                  Since 2007
                </p>
                <p className="mt-2 text-xl font-bold text-white">
                  Learn with purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSE OVERVIEW */}
        <section className="px-6 py-16 md:px-12 md:py-24 lg:px-20">
          <div className="mx-auto grid max-w-[1250px] gap-12 lg:grid-cols-[1.2fr_0.8fr]">

            <AnimatedSection>
              <motion.div variants={reveal}>
                <Eyebrow>Programme overview</Eyebrow>
                <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Prepare with clarity.
                  <br />
                  <span className="text-[#E32620]">
                    Practise with purpose.
                  </span>
                </h2>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-[#77736C]">
                  At Sparkle Solutions, preparation focuses on strengthening
                  concepts, practising relevant questions, and developing the
                  skills needed for competitive examinations.
                </p>
              </motion.div>

              <div className="mt-9 space-y-4">
                {selectedCourse.features.map((feature ) => (
                  <motion.div
                    key={feature}
                    variants={reveal}
                    className="flex items-start gap-4 border-b border-[#E5DED2] pb-4"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCE8E5] text-[#E32620]">
                      <CheckCircle2 size={16} />
                    </span>
                    <p className="text-sm leading-7 text-[#39352F]">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              className="h-fit border border-[#E5DED2] bg-white p-7 md:p-9"
            >
              <div className="flex h-11 w-11 items-center justify-center bg-[#FFF0D1]">
                <BookOpen size={21} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Course information
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#77736C]">
                Speak with our team to discuss batch information, admission
                details and the preparation programme.
              </p>

              <div className="mt-7 border-t border-[#EEE7DC] pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E32620]">
                  Batch information
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {selectedCourse.seats}
                </p>
              </div>

              <Link
                to="/contact"
                className="mt-7 flex items-center justify-center gap-3 bg-[#171717] px-5 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E32620]"
              >
                Enquire now
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SUBJECTS */}
        <section className="bg-[#EEE8DC] px-6 py-16 md:px-12 md:py-20 lg:px-20">
          <div className="mx-auto max-w-[1250px]">
            <AnimatedSection>
              <motion.div variants={reveal}>
                <Eyebrow>What you will study</Eyebrow>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Subjects covered
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#77736C]">
                  Explore the subject areas associated with this programme.
                </p>
              </motion.div>

              <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {selectedCourse.subjects.map((subject, index) => {
                  const icons = [Atom, FlaskConical, Microscope];
                  const Icon = icons[index % icons.length];

                  return (
                    <motion.div
                      key={subject}
                      variants={reveal}
                      className="flex items-center gap-5 border border-[#DED4C4] bg-[#F7F5EF] p-6 transition-colors hover:border-[#E32620]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center bg-white text-[#E32620]">
                        <Icon size={23} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B9388]">
                          Subject {index + 1}
                        </p>
                        <h3 className="mt-1 text-lg font-bold">
                          {subject}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* LEARNING APPROACH */}
        <section className="px-6 py-16 md:px-12 md:py-24 lg:px-20">
          <div className="mx-auto max-w-[1250px]">
            <AnimatedSection>
              <motion.div variants={reveal}>
                <Eyebrow>Preparation approach</Eyebrow>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  A process built around learning.
                </h2>
              </motion.div>

              <div className="mt-12 grid gap-8 border-t border-[#DED8CD] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                {learningSteps.map((step) => (
                  <motion.div key={step.number} variants={reveal}>
                    <span className="text-4xl font-black text-[#E32620]/25">
                      {step.number}
                    </span>
                    <h3 className="mt-5 text-lg font-bold">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#77736C]">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* COURSE ENQUIRY */}
        <section className="bg-[#E32620] px-6 py-16 text-white md:px-12 md:py-20">
          <div className="mx-auto flex max-w-[1250px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
                Take the next step
              </p>
              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                Your preparation starts here.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-white/80">
                Contact Sparkle Solutions for course and admission information.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex w-fit items-center gap-3 bg-[#FFDA36] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#171717] transition hover:bg-white"
            >
              Contact the institute
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

      </main>
    );
  }

  // MAIN COURSES PAGE
  return (
    <main className="overflow-hidden bg-[#F7F5EF] text-[#171717]">

      {/* 01 — HERO */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="mx-auto grid max-w-[1400px] lg:min-h-[570px] lg:grid-cols-[1fr_0.9fr]">

          <div className="relative z-10 flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16 lg:py-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={reveal}>
                <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
                  <span className="h-[2px] w-7 bg-[#FFDA36]" />
                  Academic programmes · Since 2007
                </p>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="mt-7 max-w-xl text-[42px] font-black leading-[1.07] tracking-[-0.04em] sm:text-5xl md:text-6xl"
              >
                YOUR GOAL.
                <br />
                YOUR EXAM.
                <br />
                <span className="text-[#FFDA36]">
                  YOUR PREPARATION.
                </span>
              </motion.h1>

              <motion.p
                variants={reveal}
                className="mt-6 max-w-md text-sm leading-7 text-white/65 md:text-base"
              >
                Explore focused preparation programmes for engineering
                and medical entrance examinations at Sparkle Solutions.
              </motion.p>

              <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#programmes"
                  className="inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFDA36] hover:text-[#171717]"
                >
                  Explore programmes
                  <ArrowRight size={17} />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#FFDA36] hover:text-[#FFDA36]"
                >
                  Admission enquiry
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>

              <motion.div
                variants={reveal}
                className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/15 pt-6"
              >
                <div>
                  <p className="text-xl font-bold text-[#FFDA36]">JEE</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-white/50">
                    Engineering
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold text-[#FFDA36]">NEET</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-white/50">
                    Medical
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold text-[#FFDA36]">MHT-CET</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-white/50">
                    Maharashtra
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* IMAGE COLLAGE */}
          <div className="relative grid min-h-[420px] grid-cols-[1.15fr_0.85fr] gap-2 p-3 md:min-h-[500px] lg:min-h-full lg:p-5">

            <div className="relative overflow-hidden">
              <img
                src={happyStudents}
                alt="Students at Sparkle Solutions"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                  Learn together
                </p>
                <p className="mt-2 text-lg font-bold text-white">
                  Move forward.
                </p>
              </div>
            </div>

            <div className="grid grid-rows-2 gap-2">
              <div className="relative overflow-hidden">
                <img
                  src={classroom}
                  alt="Sparkle Solutions classroom"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <img
                  src={facultyPhoto}
                  alt="Sparkle Solutions faculty"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 02 — PROGRAMME NAVIGATION */}
      <section
        id="programmes"
        className="sticky top-0 z-30 border-b border-[#E6DED2] bg-[#F7F5EF]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-7 overflow-x-auto px-6 py-4 md:px-12 lg:px-20">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
            Explore
          </span>
          <a href="#engineering" className="shrink-0 text-xs font-semibold transition hover:text-[#E32620]">
            Engineering
          </a>
          <a href="#medical" className="shrink-0 text-xs font-semibold transition hover:text-[#E32620]">
            Medical
          </a>
          <a href="#cet" className="shrink-0 text-xs font-semibold transition hover:text-[#E32620]">
            MHT-CET
          </a>
          <a href="#crash" className="shrink-0 text-xs font-semibold transition hover:text-[#E32620]">
            Crash Courses
          </a>
        </div>
      </section>


      {/* 03 — ENGINEERING PROGRAMMES */}
      <section id="engineering" className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <AnimatedSection>
            <motion.div
              variants={reveal}
              className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
            >
              <div>
                <Eyebrow>01 · Engineering entrance</Eyebrow>
                <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                  Engineering programmes
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#77736C]">
                  Explore preparation programmes for students aspiring to
                  pursue engineering.
                </p>
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-[#9B9388]">
                JEE Main · JEE Advanced
              </span>
            </motion.div>

            <div className="grid gap-5 lg:grid-cols-2">
              {courses
                .filter((course) => course.slug.startsWith("jee-"))
                .map((course, index) => (
                  <motion.article
                    key={course.slug}
                    variants={reveal}
                    className={`group relative overflow-hidden border border-[#E5DED2] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl md:p-9 ${
                      index === 0 ? "bg-[#171717] text-white" : "bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold uppercase tracking-[0.18em] ${
                        index === 0 ? "text-[#FFDA36]" : "text-[#E32620]"
                      }`}>
                        Programme {course.number}
                      </span>
                      <ArrowUpRight
                        size={20}
                        className={`transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                          index === 0 ? "text-[#FFDA36]" : "text-[#E32620]"
                        }`}
                      />
                    </div>

                    <h3 className="mt-9 text-3xl font-black tracking-tight md:text-4xl">
                      {course.title}
                    </h3>

                    <p className={`mt-3 text-sm font-medium ${
                      index === 0 ? "text-[#FFDA36]" : "text-[#E32620]"
                    }`}>
                      {course.subtitle}
                    </p>

                    <p className={`mt-5 max-w-md text-sm leading-7 ${
                      index === 0 ? "text-white/60" : "text-[#77736C]"
                    }`}>
                      {course.description}
                    </p>

                    <div className={`mt-8 flex flex-wrap gap-2 border-t pt-6 ${
                      index === 0 ? "border-white/15" : "border-[#EDE5D9]"
                    }`}>
                      {course.subjects.map((subject) => (
                        <span
                          key={subject}
                          className={`px-3 py-2 text-[11px] font-semibold ${
                            index === 0
                              ? "bg-white/10 text-white/80"
                              : "bg-[#F7F3EC] text-[#625D56]"
                          }`}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <span className={`text-xs ${
                        index === 0 ? "text-white/60" : "text-[#77736C]"
                      }`}>
                        {course.seats}
                      </span>

                      <Link
                        to={`/courses/${course.slug}`}
                        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                          index === 0 ? "text-[#FFDA36]" : "text-[#E32620]"
                        }`}
                      >
                        View programme
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </motion.article>
                ))}
            </div>
          </AnimatedSection>
        </div>
      </section>


      {/* 04 — MEDICAL PROGRAMME */}
      <section id="medical" className="overflow-hidden bg-[#EEE8DC]">
        <div className="mx-auto grid max-w-[1400px] lg:min-h-[570px] lg:grid-cols-2">

          <div className="relative min-h-[350px] overflow-hidden lg:order-1 lg:min-h-full">
            <motion.img
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              src={personalAttention}
              alt="Students receiving academic guidance"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />

            <div className="absolute bottom-8 left-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                Medical entrance preparation
              </p>
              <p className="mt-2 text-2xl font-bold text-white">
                Focus. Learn. Progress.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20 lg:py-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={reveal}>
                <Eyebrow>02 · Medical entrance</Eyebrow>
                <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                  NEET
                  <span className="block text-[#E32620]">
                    Prepare for your goal.
                  </span>
                </h2>
              </motion.div>

              <motion.p
                variants={reveal}
                className="mt-6 max-w-lg text-sm leading-8 text-[#77736C]"
              >
                Focused preparation in Physics, Chemistry and Biology with
                concept-based learning, regular tests and practice papers.
              </motion.p>

              <motion.div variants={reveal} className="mt-9 space-y-4">
                {examIcons.map((subject) => {
                  const Icon = subject.icon;

                  return (
                    <div key={subject.title} className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#E32620]">
                        <Icon size={21} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">
                          {subject.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#77736C]">
                          {subject.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              <motion.div variants={reveal}>
                <Link
                  to="/courses/neet"
                  className="mt-9 inline-flex items-center gap-3 bg-[#171717] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E32620]"
                >
                  Explore NEET programme
                  <ArrowRight size={17} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* 05 — MHT CET */}
      <section id="cet" className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <Eyebrow>03 · Maharashtra entrance</Eyebrow>

            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              MHT-CET
              <span className="mt-2 block text-[#E32620]">
                Prepare with focus.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#77736C]">
              Preparation for Maharashtra engineering and pharmacy entrance
              examinations with board-aligned teaching and speed-building
              practice.
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-[#E5DED2] pt-6">
              <div className="flex h-11 w-11 items-center justify-center bg-[#FCE8E5] text-[#E32620]">
                <Target size={22} />
              </div>
              <div>
                <p className="text-sm font-bold">Focused preparation</p>
                <p className="mt-1 text-xs text-[#77736C]">
                  {courses[2].seats}
                </p>
              </div>
            </div>

            <Link
              to="/courses/mht-cet"
              className="mt-8 inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#171717]"
            >
              Explore MHT-CET
              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <img
              src={classPhoto}
              alt="Sparkle Solutions students"
              className="h-[350px] w-full object-cover md:h-[480px]"
            />

            <div className="absolute -bottom-5 left-5 bg-[#FFDA36] px-6 py-5 md:left-10">
              <p className="text-2xl font-black">MHT-CET</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider">
                Engineering & Pharmacy
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* 06 — CRASH COURSES */}
      <section id="crash" className="bg-[#171717] px-6 py-20 text-white md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <Eyebrow>04 · Intensive preparation</Eyebrow>

            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              SHORT ON TIME?
              <span className="mt-2 block text-[#FFDA36]">
                FOCUS YOUR PREPARATION.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/60">
              Revision-focused courses designed to strengthen concepts,
              practise important questions and prepare strategically for
              upcoming examinations.
            </p>

            <Link
              to="/courses/crash-courses"
              className="mt-8 inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFDA36] hover:text-[#171717]"
            >
              Explore crash courses
              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[330px] overflow-hidden md:h-[410px]"
          >
            <img
              src={classroom}
              alt="Classroom preparation"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                Focused revision
              </p>
              <p className="mt-2 text-2xl font-bold">
                Make every session count.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* 07 — PREPARATION METHOD */}
      <section className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <AnimatedSection>
            <motion.div variants={reveal} className="max-w-2xl">
              <Eyebrow>Our learning process</Eyebrow>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                Preparation is a process.
                <span className="block text-[#E32620]">
                  Progress comes with practice.
                </span>
              </h2>
            </motion.div>

            <div className="mt-12 grid gap-8 border-t border-[#E5DED2] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {learningSteps.map((step) => (
                <motion.div key={step.number} variants={reveal}>
                  <p className="text-4xl font-black text-[#E32620]/25">
                    {step.number}
                  </p>
                  <h3 className="mt-5 text-lg font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#77736C]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>


      {/* 08 — FACULTY / GUIDANCE */}
      <section className="bg-[#EEE8DC]">
        <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2">

          <div className="relative min-h-[360px] overflow-hidden md:min-h-[480px]">
            <img
              src={facultyPhoto}
              alt="Sparkle Solutions faculty"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={reveal}>
                <Eyebrow>Learning with guidance</Eyebrow>
                <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                  The right guidance
                  <span className="block text-[#E32620]">
                    makes a difference.
                  </span>
                </h2>
              </motion.div>

              <motion.p
                variants={reveal}
                className="mt-6 max-w-lg text-sm leading-8 text-[#77736C]"
              >
                A focused learning environment, conceptual understanding
                and academic guidance are important parts of competitive
                examination preparation.
              </motion.p>

              <motion.div variants={reveal}>
                <Link
                  to="/about"
                  className="mt-8 inline-flex items-center gap-3 border-b border-[#E32620] pb-2 text-xs font-bold uppercase tracking-wider text-[#E32620]"
                >
                  Know about Sparkle Solutions
                  <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* 09 — FINAL ENQUIRY */}
      <section className="bg-[#E32620] px-6 py-16 text-white md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
              Admissions & enquiries
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
              Find your path. Begin your preparation.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
              Speak with Sparkle Solutions to learn more about programmes,
              batch availability and admission details.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-[#FFDA36] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#171717] transition hover:bg-white"
          >
            Enquire now
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Courses;
