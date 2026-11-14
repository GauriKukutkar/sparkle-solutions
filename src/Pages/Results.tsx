
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Trophy,
  GraduationCap,
  Medal,
  Award,
  Star,
} from "lucide-react";

import adhiththa from "../assets/adhiththa-t.jpg";
import shalini from "../assets/shalini-j.jpg";
import swapnil from "../assets/swapnil-s.jpg";
import parijad from "../assets/parijad-t.jpg";
import vanshika from "../assets/vanshika-r.jpg";
import divya from "../assets/divya-r.jpg";
import aditya from "../assets/aditya-d.jpg";
import bhavika from "../assets/bhavika-u.jpg";
import sidhant from "../assets/sidhant-m.jpg";
import kush from "../assets/kush-w.jpg";
import vivek from "../assets/vivek-s.jpg";
import vaishnavi from "../assets/vaishnavi-s.jpg";
import mohit from "../assets/mohit-m.jpg";
import dikshant from "../assets/dikshant-n.jpg";
import pratik from "../assets/pratik-f.jpg";
import gauravB from "../assets/gaurav-b.jpg";
import tejas from "../assets/tejas-p.jpg";
// import yash from "../assets/yash-v.jpg";
import aryan from "../assets/aryan-d.jpg";
import gauravJ from "../assets/gaurav-j.jpg";
import nirali from "../assets/nirali-p.jpg";
import niyati from "../assets/niyati-p.jpg";
import nitin from "../assets/nitin-mali.jpg";

const students = [
  {
    name: "Adhiththa T",
    achievement: "VNIT Nagpur",
    category: "NIT",
    image: adhiththa,
    type: "Engineering",
  },
  {
    name: "Shalini J",
    achievement: "NIT Surat",
    category: "NIT",
    image: shalini,
    type: "Engineering",
  },
  {
    name: "Swapnil S",
    achievement: "NIT Rourkela",
    category: "NIT",
    image: swapnil,
    type: "Engineering",
  },

  {
    name: "Parijad T",
    achievement: "AIR 564",
    category: "B.Arch",
    image: parijad,
    type: "Architecture",
  },
  {
    name: "Vanshika R",
    achievement: "99.99 percentile",
    category: "B.Arch",
    image: vanshika,
    type: "Architecture",
  },

  {
    name: "Divya R",
    achievement: "IIIT Kottayam",
    category: "IIIT",
    image: divya,
    type: "Engineering",
  },
  {
    name: "Aditya D",
    achievement: "IIIT Nagpur",
    category: "IIIT",
    image: aditya,
    type: "Engineering",
  },
  {
    name: "Bhavika U",
    achievement: "IIIT Ranchi",
    category: "IIIT",
    image: bhavika,
    type: "Engineering",
  },
  {
    name: "Sidhant M",
    achievement: "IIIT Jabalpur",
    category: "IIIT",
    image: sidhant,
    type: "Engineering",
  },
  {
    name: "Kush W",
    achievement: "IIIT Nagpur",
    category: "IIIT",
    image: kush,
    type: "Engineering",
  },

  {
    name: "Vivek S",
    achievement: "GMC Nagpur",
    category: "Medical",
    image: vivek,
    type: "Medical",
  },
  {
    name: "Vaishnavi S",
    achievement: "GAC Nagpur",
    category: "Medical",
    image: vaishnavi,
    type: "Medical",
  },
  {
    name: "Mohit M",
    achievement: "ACPM Dhule",
    category: "Medical",
    image: mohit,
    type: "Medical",
  },

  {
    name: "Dikshant N",
    achievement: "IIT Patna",
    category: "IIT",
    image: dikshant,
    type: "Engineering",
  },
  {
    name: "Pratik F",
    achievement: "IIT Mumbai",
    category: "IIT",
    image: pratik,
    type: "Engineering",
  },
  {
    name: "Gaurav B",
    achievement: "IIT Bhilai",
    category: "IIT",
    image: gauravB,
    type: "Engineering",
  },
  {
    name: "Tejas P",
    achievement: "IIT Roorkee",
    category: "IIT",
    image: tejas,
    type: "Engineering",
  },
  // {
  //   name: "Yash V",
  //   achievement: "IIT Chennai",
  //   category: "IIT",
  //   image: yash,
  //   type: "Engineering",
  // },

  {
    name: "Aryan D",
    achievement: "VIT",
    category: "2025",
    image: aryan,
    type: "2025 Results",
  },
  {
    name: "Gaurav J",
    achievement: "VIT",
    category: "2025",
    image: gauravJ,
    type: "2025 Results",
  },
  {
    name: "Nirali P",
    achievement: "97.7 percentile",
    category: "2025",
    image: nirali,
    type: "2025 Results",
  },
  {
    name: "Niyati P",
    achievement: "98.7 percentile",
    category: "2025",
    image: niyati,
    type: "2025 Results",
  },
  {
    name: "Nitin Mali",
    achievement: "AIR 132 (REAP)",
    category: "2025",
    image: nitin,
    type: "2025 Results",
  },
];

const filters = [
  "All",
  "IIT",
  "NIT",
  "IIIT",
  "Medical",
  "B.Arch",
  "2025",
];

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

function Results() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredStudents =
    activeFilter === "All"
      ? students
      : students.filter(
          (student) => student.category === activeFilter
        );

  const categoryCount = (category: string) =>
    category === "All"
      ? students.length
      : students.filter(
          (student) => student.category === category
        ).length;

  return (
    <main className="overflow-hidden bg-[#F7F5EF] text-[#171717]">

      {/* 01 — RESULTS HERO */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border-[65px] border-white/[0.04]" />

        <div className="relative mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:px-12 md:py-24 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:px-20 lg:py-28">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA36]"
            >
              <span className="h-[2px] w-7 bg-[#FFDA36]" />
              Student achievements · Since 2007
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-5xl font-black leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-7xl"
            >
              THEIR HARD WORK.
              <br />
              <span className="text-[#FFDA36]">
                THEIR SUCCESS.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg text-sm leading-8 text-white/65 md:text-base"
            >
              Every achievement represents dedication, determination
              and countless hours of learning. Meet the students whose
              accomplishments are part of the Sparkle Solutions journey.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="#student-results"
              className="mt-9 inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider transition hover:bg-[#FFDA36] hover:text-[#171717]"
            >
              Explore student results
              <ArrowRight size={17} />
            </motion.a>
          </motion.div>

          {/* RESULT SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="flex min-h-[145px] flex-col justify-between bg-[#E32620] p-6">
                <Trophy size={25} className="text-white" />
                <div>
                  <p className="text-4xl font-black">23</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                    Featured students
                  </p>
                </div>
              </div>

              <div className="flex min-h-[145px] flex-col justify-between bg-[#FFDA36] p-6 text-[#171717]">
                <GraduationCap size={25} />
                <div>
                  <p className="text-4xl font-black">06</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider">
                    Result categories
                  </p>
                </div>
              </div>

              <div className="col-span-2 relative min-h-[190px] overflow-hidden">
                {/* <img
                  src={student}
                  alt="Sparkle Solutions student"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                /> */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                    A journey of achievement
                  </p>
                  <p className="mt-2 text-xl font-bold text-white">
                    Every student has a story.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* 02 — RESULT CATEGORIES */}
      <section className="border-b border-[#E5DED2] bg-white px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { title: "IIT", count: "05" },
              { title: "NIT", count: "03" },
              { title: "IIIT", count: "05" },
              { title: "Medical", count: "03" },
              { title: "B.Arch", count: "02" },
              { title: "2025", count: "05" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="border-l-2 border-[#E32620] pl-4"
              >
                <p className="text-2xl font-black">{item.count}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#77736C]">
                  {item.title} results
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* 03 — STUDENT GALLERY */}
      <section
        id="student-results"
        className="px-6 py-20 md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-[1300px]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
                <span className="h-[2px] w-7 bg-[#E32620]" />
                Our achievers
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                Meet our students.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#77736C]">
                Celebrating students and their academic achievements
                across different entrance examinations.
              </p>
            </div>

            <span className="text-xs font-semibold text-[#77736C]">
              {filteredStudents.length} students displayed
            </span>
          </motion.div>


          {/* FILTERS */}
          <div className="mt-10 flex gap-2 overflow-x-auto border-b border-[#E5DED2] pb-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-5 py-3 text-[11px] font-bold uppercase tracking-wider transition ${
                  activeFilter === filter
                    ? "bg-[#E32620] text-white"
                    : "bg-white text-[#625D56] hover:bg-[#EEE8DC]"
                }`}
              >
                {filter}
                <span className="ml-2 opacity-65">
                  {categoryCount(filter)}
                </span>
              </button>
            ))}
          </div>


          {/* STUDENT CARDS */}
          <motion.div
            layout
            className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredStudents.map((student, index) => (
              <motion.article
                layout
                key={student.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.025,
                }}
                className="group overflow-hidden border border-[#E5DED2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
              >
                {/* STUDENT IMAGE */}
                <div className="relative h-[270px] overflow-hidden bg-[#F1EEE8]">
                  <img
                    src={student.image}
                    alt={student.name}
                    loading="lazy"
                    className="h-full w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4">
                    <span className="bg-[#171717] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-[#FFDA36]">
                      {student.category}
                    </span>
                  </div>
                </div>

                {/* STUDENT DETAILS */}
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A9185]">
                    {student.type}
                  </p>

                  <h3 className="mt-2 text-lg font-black uppercase tracking-tight">
                    {student.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EEE7DC] pt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[#9A9185]">
                        Achievement
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#E32620]">
                        {student.achievement}
                      </p>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCE8E5] text-[#E32620]">
                      <Medal size={18} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredStudents.length === 0 && (
            <div className="py-20 text-center text-sm text-[#77736C]">
              No student results found in this category.
            </div>
          )}
        </div>
      </section>


      {/* 04 — SPECIAL ACHIEVEMENTS */}
      <section className="bg-[#EEE8DC] px-6 py-20 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
                Notable achievements
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                Achievements worth celebrating.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-8 text-[#77736C]">
                A selection of notable ranks and percentile achievements
                featured in the Sparkle Solutions results record.
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#171717] p-7 text-white"
              >
                <Trophy size={25} className="text-[#FFDA36]" />
                <p className="mt-8 text-4xl font-black text-[#FFDA36]">
                  AIR 564
                </p>
                <p className="mt-2 text-sm font-bold">
                  Parijad T
                </p>
                <p className="mt-1 text-xs text-white/50">
                  B.Arch
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 }}
                className="bg-[#E32620] p-7 text-white"
              >
                <Star size={25} className="text-[#FFDA36]" />
                <p className="mt-8 text-4xl font-black text-[#FFDA36]">
                  99.99
                </p>
                <p className="mt-2 text-sm font-bold">
                  Vanshika R
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Percentile · B.Arch
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="border border-[#D8CFC0] bg-white p-7"
              >
                <Award size={25} className="text-[#E32620]" />
                <p className="mt-8 text-4xl font-black">
                  98.7
                </p>
                <p className="mt-2 text-sm font-bold">
                  Niyati P
                </p>
                <p className="mt-1 text-xs text-[#77736C]">
                  Percentile · 2025 results
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.28 }}
                className="border border-[#D8CFC0] bg-white p-7"
              >
                <GraduationCap size={25} className="text-[#E32620]" />
                <p className="mt-8 text-4xl font-black">
                  AIR 132
                </p>
                <p className="mt-2 text-sm font-bold">
                  Nitin Mali
                </p>
                <p className="mt-1 text-xs text-[#77736C]">
                  REAP · 2025 results
                </p>
              </motion.div>

            </div>
          </div>
        </div>
      </section>


      {/* 05 — CLOSING */}
      <section className="bg-[#171717] px-6 py-20 text-white md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
              Your journey begins here
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight md:text-4xl">
              Every achievement starts with a decision to begin.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
              Take your first step towards your academic goals with
              Sparkle Solutions.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-[#E32620] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFDA36] hover:text-[#171717]"
          >
            Enquire for admission
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Results;
