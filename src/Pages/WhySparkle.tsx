
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  LibraryBig,
  ShieldCheck,
  Target,
} from "lucide-react";

import karunesh from "../assets/karunesh_sir.png";
import { motion } from "framer-motion";

import riteshAote from "../assets/Ritesh.png";
import abhishekSingh from "../assets/Abhishekh.png";
import roshniShekhar from "../assets/Roshni2.png";
import sudhanshuShekhar from "../assets/Sudhanshu.png";

const reasons = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Competitive Exam Focus",
    description:
      "Preparation programmes for JEE Advanced, JEE Mains, MHT-CET, and NEET, with attention to the requirements of each examination.",
  },
  {
    number: "02",
    icon: Target,
    title: "Structured Preparation",
    description:
      "A focused learning approach combining concept development, examination-oriented practice, and revision.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Concept-Based Teaching",
    description:
      "Emphasis on understanding concepts and developing the problem-solving skills required for competitive examinations.",
  },
  {
    number: "04",
    icon: LibraryBig,
    title: "Dedicated Library",
    description:
      "A separate library with books from different publications to support students in their studies and practice.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Campus Security",
    description:
      "CCTV surveillance in classrooms, parking areas, and the library.",
  },
  {
    number: "06",
    icon: HeartHandshake,
    title: "Accessible Preparation",
    description:
      "Scholarship and EMI options are available. Contact the institute for eligibility and applicable terms.",
  },
];

const learningPoints = [
  "Strengthen fundamental concepts",
  "Practise examination-oriented questions",
  "Develop analytical and problem-solving skills",
  "Prepare through revision and test practice",
];

export default function WhySparkle() {
  return (
    <div className="bg-[#FFF9EF] text-[#181818]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171717] px-6 py-20 text-white md:px-10 md:py-28 lg:px-16">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#E32620]/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#FFDA36]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#FFDA36]">
            Karunesh Kumar's Sparkle Solutions
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            More than preparation.
            <span className="block text-[#FFDA36]">
              A foundation for the future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Since 2007, Sparkle Solutions has focused on competitive
            examination preparation and academic learning, helping students
            work towards their engineering and medical entrance goals.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center gap-3 rounded-lg bg-[#E32620] px-6 py-4 font-bold text-white transition hover:bg-[#C91D18]"
            >
              Explore Our Courses <ArrowRight size={18} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-6 py-4 font-bold text-white transition hover:border-[#FFDA36] hover:text-[#FFDA36]"
            >
              About the Institute <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E32620]">
              The Sparkle difference
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
              Focused learning.
              <br />
              Meaningful progress.
            </h2>

            <p className="mt-6 leading-8 text-[#625D56]">
              Competitive examinations require conceptual clarity, consistent
              practice, and a structured approach. Sparkle Solutions brings
              these elements together through its coaching programmes for
              engineering and medical entrance examinations.
            </p>

            <p className="mt-4 leading-8 text-[#625D56]">
              The institute also supports XI–XII students studying under CBSE
              and Maharashtra State Board curricula, with programmes designed
              around their academic and preparation needs.
            </p>

            <div className="mt-7 flex items-center gap-4 border-l-4 border-[#E32620] bg-[#F4EBDD] p-5">
              <span className="text-3xl font-extrabold text-[#E32620]">
                2007
              </span>
              <div>
                <p className="font-bold">Established</p>
                <p className="mt-1 text-sm text-[#625D56]">
                  A continued focus on academic and competitive exam coaching.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-[#E32620] p-1.5">
              <div className="rounded-xl bg-[#181818] p-8 text-white md:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFDA36] text-[#181818]">
                  <GraduationCap size={29} />
                </div>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                  Our philosophy
                </p>

                <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
                  Teaching with passion. Preparing with determination.
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/60">
                  Making competitive examination preparation accessible and
                  effective for students from diverse backgrounds.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl bg-[#FFDA36]" />
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="bg-[#F4EBDD] px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E32620]">
              Why choose us
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              What makes Sparkle different?
            </h2>
            <p className="mt-5 leading-8 text-[#625D56]">
              Explore the learning facilities and preparation features offered
              by Sparkle Solutions.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="group rounded-2xl border border-[#E6D9C5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#E32620]/40 hover:shadow-xl hover:shadow-[#181818]/5 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-[#E32620]">
                    {number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0D1] transition group-hover:bg-[#FFDA36]">
                    <Icon size={23} />
                  </div>
                </div>

                <h3 className="mt-7 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#625D56]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      
{/* ======================================
    FOUNDER & ACADEMIC LEADERSHIP
====================================== */}

<section className="relative overflow-hidden bg-[#171717] py-20 lg:py-28">
  <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

    {/* FOUNDER IMAGE */}
    <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true }}
>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E1D5]">
        <img
          src={karunesh}
          alt="Karunesh Kumar"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="absolute -bottom-4 -right-4 -z-0 h-full w-full border border-[#FFDA36]/50" />

      <div className="absolute -bottom-7 -left-4 bg-[#E32620] px-6 py-4 sm:-left-7">
        <p className="text-2xl font-black text-white">Since 2007</p>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75">
          A Journey of Education
        </p>
      </div>
    </motion.div>

    {/* CONTENT */}
    <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true }}
>
      <div className="flex items-center gap-3">
        <span className="h-[2px] w-9 bg-[#E32620]" />
        <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FFDA36]">
          Leadership & Mentorship
        </span>
      </div>

      <h2 className="mt-7 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
        Education Beyond
        <span className="block text-[#FFDA36]">
          The Classroom.
        </span>
      </h2>

      <p className="mt-7 text-sm leading-8 text-white/65 sm:text-base">
        At Sparkle Solutions, education has always been about
        more than preparing students for competitive examinations.
        Under the guidance of Karunesh Kumar Sir, the institute
        has been committed to shaping confident, disciplined
        and responsible individuals since 2007.
      </p>

      <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
        With years of experience working alongside dedicated
        faculty, he believes in creating an environment where
        students receive academic guidance, personal attention
        and the encouragement to grow beyond their textbooks.
      </p>

      <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
        From strengthening concepts to building confidence,
        discipline and character, the aim is to help every
        student become better prepared for both examinations
        and the responsibilities of life.
      </p>

      <div className="mt-9 border-l-2 border-[#FFDA36] pl-5">
        <p className="text-lg font-bold leading-relaxed text-white sm:text-xl">
          "We don't just prepare students for exams.
          We help prepare them for life."
        </p>
      </div>

      <div className="mt-8">
        <p className="text-lg font-black text-white">
          Karunesh Kumar
        </p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFDA36]">
          Founder & Director · Sparkle Solutions
        </p>
      </div>
    </motion.div>

  </div>
</section>



{/* ======================================
    FACULTY TEAM
====================================== */}

<section className="relative overflow-hidden bg-[#F7F5EF] py-20 lg:py-28">

  <div className="mx-auto max-w-[1200px] px-6 md:px-10">

    {/* SECTION HEADING */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-9 bg-[#E32620]" />
          <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E32620]">
            The People Behind The Progress
          </span>
        </div>

        <h2 className="mt-5 text-4xl font-black leading-tight text-[#171717] sm:text-5xl">
          Meet Our
          <span className="text-[#E32620]"> Faculty.</span>
        </h2>
      </div>

      <p className="max-w-md text-sm leading-7 text-[#171717]/60">
        A dedicated academic team focused on building strong
        concepts, encouraging curiosity and guiding students
        towards their academic goals.
      </p>
    </motion.div>

    {/* FEATURED FACULTY */}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {/* RITESH AOTE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="group bg-white"
      >
        <div className="relative aspect-[4/4.5] overflow-hidden bg-[#E9E3D9]">
          <img
            src={riteshAote}
            alt="Ritesh Aote"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-[#E32620] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white">
            Founder Member
          </span>
        </div>

        <div className="border-b-2 border-transparent p-5 transition-colors group-hover:border-[#E32620]">
          <h3 className="text-lg font-black text-[#171717]">
            Ritesh Aote
          </h3>
          <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E32620]">
            Head of Chemistry
          </p>
          <p className="mt-4 text-xs leading-6 text-[#171717]/60">
            Leading the Chemistry department since the institute's
            inception, with a focus on conceptual understanding,
            student confidence and academic progress.
          </p>
        </div>
      </motion.div>

      {/* ABHISHEK SINGH */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="group bg-white"
      >
        <div className="aspect-[4/4.5] overflow-hidden bg-[#E9E3D9]">
          <img
            src={abhishekSingh}
            alt="Abhishek Singh"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="border-b-2 border-transparent p-5 transition-colors group-hover:border-[#E32620]">
          <h3 className="text-lg font-black text-[#171717]">
            Abhishek Singh
          </h3>
          <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E32620]">
            HOD · Physics
          </p>
          <p className="mt-4 text-xs leading-6 text-[#171717]/60">
            Heading the Physics department and contributing to
            the institute's academic guidance for students.
          </p>
        </div>
      </motion.div>

      {/* ROSHNI SHEKHAR */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="group bg-white"
      >
        <div className="aspect-[4/4.5] overflow-hidden bg-[#E9E3D9]">
          <img
            src={roshniShekhar}
            alt="Roshni Shekhar"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="border-b-2 border-transparent p-5 transition-colors group-hover:border-[#E32620]">
          <h3 className="text-lg font-black text-[#171717]">
            Roshni Shekhar
          </h3>
          <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E32620]">
            HOD · Biology
          </p>
          <p className="mt-4 text-xs leading-6 text-[#171717]/60">
            Leading the Biology department and supporting
            students in their academic preparation.
          </p>
        </div>
      </motion.div>

      {/* SUDHANSHU SHEKHAR */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="group bg-white"
      >
        <div className="aspect-[4/4.5] overflow-hidden bg-[#E9E3D9]">
          <img
            src={sudhanshuShekhar}
            alt="Sudhanshu Shekhar"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="border-b-2 border-transparent p-5 transition-colors group-hover:border-[#E32620]">
          <h3 className="text-lg font-black text-[#171717]">
            Sudhanshu Shekhar
          </h3>
          <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E32620]">
            HOD · Computer Science
          </p>
          <p className="mt-4 text-xs leading-6 text-[#171717]/60">
            Heading the Computer Science department and
            contributing to students' academic development.
          </p>
        </div>
      </motion.div>

    </div>

    {/* BOTTOM STATEMENT */}
    <div className="mt-12 flex flex-col gap-4 border-t border-[#171717]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-xl text-sm font-semibold leading-7 text-[#171717]/70">
        Different subjects. One shared commitment to helping
        students move forward with confidence.
      </p>

      <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E32620]">
        Sparkle Solutions · Since 2007
      </span>
    </div>

  </div>
</section>



      {/* Learning approach */}
      <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E32620]">
              Our learning approach
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
              Build understanding.
              <br />
              Prepare with purpose.
            </h2>

            <p className="mt-5 leading-8 text-[#625D56]">
              We emphasise the building blocks of effective exam preparation:
              understanding the subject, practising relevant questions, and
              revisiting concepts as students progress.
            </p>

            <div className="mt-8 space-y-4">
              {learningPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#E32620]"
                  />
                  <p className="leading-7 text-[#38332F]">{point}</p>
                </div>
              ))}
            </div>

            <Link
              to="/courses"
              className="mt-8 inline-flex items-center gap-2 font-bold transition hover:text-[#E32620]"
            >
              Find Your Course <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#181818] p-7 text-white md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFDA36] text-[#181818]">
              <BookOpen size={27} />
            </div>

            <h3 className="mt-7 text-2xl font-bold md:text-3xl">
              Learning resources that support preparation
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/60">
              Students have access to a separate library with books from
              different publications to support their learning and practice.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={21}
                  className="mt-0.5 shrink-0 text-[#FFDA36]"
                />
                <div>
                  <p className="font-bold">A security-conscious environment</p>
                  <p className="mt-2 text-sm leading-7 text-white/60">
                    CCTV surveillance is provided in classrooms, parking
                    areas, and the library.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E32620] px-7 py-12 text-white md:px-12 md:py-16 lg:px-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
                Start your journey
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Find the right preparation programme for your goals.
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Explore our courses or contact the institute for admission
                information.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-lg bg-[#FFDA36] px-6 py-4 font-bold text-[#181818] transition hover:bg-white md:self-center"
            >
              Enquire Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
