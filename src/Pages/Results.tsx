
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Trophy,
  GraduationCap,
  Medal,
  Award,
  Star,
  Search,
  Building2,
  Target,
  Sparkles,
  BookOpen,
} from "lucide-react";

// Student photographs
import adhiththa from "../assets/adhiththa-t.png";
import shalini from "../assets/shalini-j.png";
import swapnil from "../assets/swapnil-s.png";

import parijad from "../assets/parijad-t.png";
import vanshika from "../assets/vanshika-r.png";

import divya from "../assets/divya-r.png";
import aditya from "../assets/aditya-d.png";
import bhavika from "../assets/bhavika-u.png";
import sidhant from "../assets/sidhant-m.png";
import kush from "../assets/kush-w.png";
import shrusti from "../assets/shrusti-tayde.png";
import adesh from "../assets/adesh-nikhade.png";

import vivek from "../assets/vivek-s.png";
import vaishnavi from "../assets/vaishnavi-s.png";
import mohit from "../assets/mohit-m.png";

import dikshant from "../assets/dikshant-n.png";
import pratik from "../assets/pratik-f.png";
import gauravB from "../assets/gaurav-b.png";
import tejas from "../assets/tejas-p.png";
import sarthak from "../assets/sarthak-surve.png";

import aryan from "../assets/aryan-d.png";
import gauravJ from "../assets/gaurav-j.png";
import nirali from "../assets/nirali-p.png";
import niyati from "../assets/niyati-p.png";
import nitin from "../assets/nitin-mali.png";

type Student = {
  name: string;
  achievement: string;
  category: string;
  image: string;
  type: string;
  highlight?: string;
};

const students: Student[] = [
  // IIT
  {
    name: "Dikshant N.",
    achievement: "IIT Patna",
    category: "IIT",
    image: dikshant,
    type: "Engineering",
  },
  {
    name: "Pratik F.",
    achievement: "IIT Mumbai",
    category: "IIT",
    image: pratik,
    type: "Engineering",
  },
  {
    name: "Gaurav B.",
    achievement: "IIT Bhilai",
    category: "IIT",
    image: gauravB,
    type: "Engineering",
  },
  {
    name: "Tejas P.",
    achievement: "IIT Roorkee",
    category: "IIT",
    image: tejas,
    type: "Engineering",
  },
  {
    name: "Sarthak Surve",
    achievement: "IIT Bhilai",
    category: "IIT",
    image: sarthak,
    type: "Engineering",
  },

  // NIT
  {
    name: "Adhiththa T.",
    achievement: "VNIT Nagpur",
    category: "NIT",
    image: adhiththa,
    type: "Engineering",
  },
  {
    name: "Shalini J.",
    achievement: "NIT Surat",
    category: "NIT",
    image: shalini,
    type: "Engineering",
  },
  {
    name: "Swapnil S.",
    achievement: "NIT Rourkela",
    category: "NIT",
    image: swapnil,
    type: "Engineering",
  },

  // IIIT
  {
    name: "Divya R.",
    achievement: "IIIT Kottayam",
    category: "IIIT",
    image: divya,
    type: "Engineering",
  },
  {
    name: "Aditya D.",
    achievement: "IIIT Nagpur",
    category: "IIIT",
    image: aditya,
    type: "Engineering",
  },
  {
    name: "Bhavika U.",
    achievement: "IIIT Ranchi",
    category: "IIIT",
    image: bhavika,
    type: "Engineering",
  },
  {
    name: "Sidhant M.",
    achievement: "IIIT Jabalpur",
    category: "IIIT",
    image: sidhant,
    type: "Engineering",
  },
  {
    name: "Kush W.",
    achievement: "IIIT Nagpur",
    category: "IIIT",
    image: kush,
    type: "Engineering",
  },
  {
    name: "Shrusti Tayde",
    achievement: "IIIT Bhopal",
    category: "IIIT",
    image: shrusti,
    type: "Engineering",
  },
  {
    name: "Adesh Nikhade",
    achievement: "IIITV-ICD",
    category: "IIIT",
    image: adesh,
    type: "Engineering",
  },

  // Medical
  {
    name: "Vivek S.",
    achievement: "GMC Nagpur",
    category: "Medical",
    image: vivek,
    type: "Medical",
  },
  {
    name: "Vaishnavi S.",
    achievement: "GAC Nagpur",
    category: "Medical",
    image: vaishnavi,
    type: "Medical",
  },
  {
    name: "Mohit M.",
    achievement: "ACPM Dhule",
    category: "Medical",
    image: mohit,
    type: "Medical",
  },

  // Architecture
  {
    name: "Parijad T.",
    achievement: "AIR 564",
    category: "B.Arch",
    image: parijad,
    type: "Architecture",
    highlight: "AIR 564",
  },
  {
    name: "Vanshika R.",
    achievement: "99.99 Percentile",
    category: "B.Arch",
    image: vanshika,
    type: "Architecture",
    highlight: "99.99 Percentile",
  },

  // 2025 Results
  {
    name: "Aryan D.",
    achievement: "VIT",
    category: "2025 Results",
    image: aryan,
    type: "2025 Results",
  },
  {
    name: "Gaurav J.",
    achievement: "VIT",
    category: "2025 Results",
    image: gauravJ,
    type: "2025 Results",
  },
  {
    name: "Nirali P.",
    achievement: "97.7 Percentile",
    category: "2025 Results",
    image: nirali,
    type: "2025 Results",
    highlight: "97.7 Percentile",
  },
  {
    name: "Niyati P.",
    achievement: "98.7 Percentile",
    category: "2025 Results",
    image: niyati,
    type: "2025 Results",
    highlight: "98.7 Percentile",
  },
  {
    name: "Nitin Mali",
    achievement: "AIR 132 (REAP)",
    category: "2025 Results",
    image: nitin,
    type: "2025 Results",
    highlight: "AIR 132",
  },
];

const filters = [
  "All",
  "IIT",
  "NIT",
  "IIIT",
  "Medical",
  "B.Arch",
  "2025 Results",
];

const categoryColors: Record<string, string> = {
  IIT: "#E32620",
  NIT: "#244C7B",
  IIIT: "#C66B43",
  Medical: "#25836B",
  "B.Arch": "#7654A5",
  "2025 Results": "#A83D46",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const featuredAchievements = [
  {
    value: "AIR 564",
    student: "Parijad T.",
    detail: "Architecture",
    icon: Trophy,
    color: "bg-[#171717] text-white",
    accent: "text-[#FFDA36]",
  },
  {
    value: "99.99",
    student: "Vanshika R.",
    detail: "Percentile · B.Arch",
    icon: Star,
    color: "bg-[#E32620] text-white",
    accent: "text-[#FFDA36]",
  },
  {
    value: "98.7",
    student: "Niyati P.",
    detail: "Percentile · 2025 Results",
    icon: Award,
    color: "bg-white text-[#171717]",
    accent: "text-[#E32620]",
  },
  {
    value: "AIR 132",
    student: "Nitin Mali",
    detail: "REAP · 2025 Results",
    icon: GraduationCap,
    color: "bg-white text-[#171717]",
    accent: "text-[#E32620]",
  },
];

function Results() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesCategory =
        activeFilter === "All" || student.category === activeFilter;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.achievement.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const categoryCount = (category: string) =>
    category === "All"
      ? students.length
      : students.filter((student) => student.category === category).length;

  const categories = filters.filter((filter) => filter !== "All");

  // const institutionCount = new Set(
  //   students.map((student) => student.achievement)
  // ).size;

  return (
    <main className="overflow-hidden bg-[#F7F5EF] text-[#171717]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border-[85px] border-white/[0.035]" />
        <div className="absolute -bottom-64 -left-40 h-[450px] w-[450px] rounded-full border-[65px] border-[#E32620]/10" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-20">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 border border-[#FFDA36]/30 bg-[#FFDA36]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                <Trophy size={14} />
                Since 2007 · Sparkle Solutions
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-8 max-w-3xl text-5xl font-black leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-7xl"
            >
              RESULTS THAT
              <br />
              <span className="text-[#FFDA36]">BUILD FUTURES.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-sm leading-8 text-white/65 md:text-base"
            >
              Every result reflects a student's dedication, focused preparation
              and the guidance behind their journey. Explore the achievements
              of Sparkle Solutions students across engineering, medical,
              architecture and other entrance pathways.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a
                href="#student-results"
                className="inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider transition hover:bg-[#FFDA36] hover:text-[#171717]"
              >
                Explore our achievers
                <ArrowRight size={16} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-white/25 px-6 py-4 text-xs font-bold uppercase tracking-wider transition hover:border-[#FFDA36] hover:text-[#FFDA36]"
              >
                Enquire now
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          {/* RESULTS OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">

              <div className="flex min-h-[165px] flex-col justify-between bg-[#E32620] p-6">
                <Trophy size={26} />
                <div>
                  <p className="text-5xl font-black">
                    {students.length}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-white/75">
                    Featured achievers
                  </p>
                </div>
              </div>

              <div className="flex min-h-[165px] flex-col justify-between bg-[#FFDA36] p-6 text-[#171717]">
                <GraduationCap size={27} />
                <div>
                  <p className="text-5xl font-black">
                    {categories.length}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-black/65">
                    Result categories
                  </p>
                </div>
              </div>

              <div className="col-span-2 flex min-h-[145px] items-center justify-between gap-4 border border-white/15 bg-white/[0.06] p-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFDA36]">
                    Academic destinations
                  </p>
                  <p className="mt-3 text-2xl font-black sm:text-3xl">
                    IIT · NIT · IIIT
                  </p>
                  <p className="mt-2 text-xs text-white/50">
                    Along with medical, architecture and other results
                  </p>
                </div>
                <Building2
                  size={42}
                  strokeWidth={1.2}
                  className="shrink-0 text-[#FFDA36]"
                />
              </div>

              <div className="col-span-2 flex items-center gap-4 border-l-4 border-[#FFDA36] bg-[#242424] p-5">
                <Sparkles size={26} className="shrink-0 text-[#FFDA36]" />
                <div>
                  <p className="text-sm font-bold">
                    Every student has a story.
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    Celebrating dedication, effort and achievement.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK CATEGORY OVERVIEW */}
      <section className="border-b border-[#E5DED2] bg-white px-6 py-9 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
                Explore by destination
              </p>
              <h2 className="mt-2 text-2xl font-black">
                A range of academic pathways.
              </h2>
            </div>
            <p className="text-xs text-[#77736C]">
              Select a category to view student profiles
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                type="button"
                onClick={() => {
                  setActiveFilter(category);
                  document
                    .getElementById("student-results")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group border border-[#EAE5DA] bg-[#FAF9F6] p-4 text-left transition hover:-translate-y-1 hover:border-[#E32620]/50 hover:shadow-lg"
              >
                <span
                  className="mb-4 block h-1 w-8 transition-all group-hover:w-14"
                  style={{ backgroundColor: categoryColors[category] }}
                />
                <p className="text-2xl font-black">
                  {categoryCount(category).toString().padStart(2, "0")}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#77736C]">
                  {category}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT DIRECTORY */}
      <section
        id="student-results"
        className="scroll-mt-24 px-6 py-16 md:px-12 md:py-20 lg:px-20"
      >
        <div className="mx-auto max-w-[1300px]">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
                <span className="h-[2px] w-7 bg-[#E32620]" />
                Student achievement directory
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                Meet our achievers.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#77736C]">
                Explore the students, institutions and academic achievements
                represented in our results record.
              </p>
            </div>

            <div className="text-sm font-semibold text-[#77736C]">
              Showing{" "}
              <span className="font-black text-[#171717]">
                {filteredStudents.length}
              </span>{" "}
              of {students.length} students
            </div>
          </div>

          {/* FILTER BAR */}
          <div className="mt-9 flex flex-col gap-4 border-y border-[#E5DED2] py-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex gap-2 overflow-x-auto pb-1">
              {filters.map((filter) => {
                const active = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 px-4 py-3 text-[10px] font-bold uppercase tracking-wider transition ${
                      active
                        ? "bg-[#E32620] text-white"
                        : "border border-[#E5DED2] bg-white text-[#625D56] hover:border-[#171717]"
                    }`}
                  >
                    {filter}
                    <span className="ml-2 opacity-65">
                      {categoryCount(filter)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-[260px]">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search student or college..."
                className="w-full border border-[#E5DED2] bg-white py-3 pl-11 pr-4 text-xs outline-none transition focus:border-[#E32620]"
              />
            </div>
          </div>

          {/* STUDENT CARDS */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${searchQuery}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredStudents.map((student, index) => (
                <motion.article
                  key={student.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.025 }}
                  className="group overflow-hidden border border-[#E5DED2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#E32620]/40 hover:shadow-xl hover:shadow-black/5"
                >
                  {/* PHOTO */}
                  <div className="relative flex h-[255px] items-end justify-center overflow-hidden bg-[#F0EEE9]">
                    <img
                      src={student.image}
                      alt={student.name}
                      loading="lazy"
                      className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.035]"
                    />

                    <span
                      className="absolute left-4 top-4 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white"
                      style={{
                        backgroundColor: categoryColors[student.category],
                      }}
                    >
                      {student.category}
                    </span>

                    {student.highlight && (
                      <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-[#171717]/90 px-3 py-2 text-[9px] font-bold text-[#FFDA36]">
                        <Medal size={12} />
                        {student.highlight}
                      </span>
                    )}
                  </div>

                  {/* DETAILS */}
                  <div className="p-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#9A9185]">
                      {student.type}
                    </p>

                    <h3 className="mt-2 text-lg font-black tracking-tight">
                      {student.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EEE7DC] pt-4">
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#9A9185]">
                          Achievement / Institution
                        </p>
                        <p className="mt-1 truncate text-sm font-bold text-[#E32620]">
                          {student.achievement}
                        </p>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCE8E5] text-[#E32620]">
                        <Award size={18} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredStudents.length === 0 && (
            <div className="border border-dashed border-[#D8CFC0] py-20 text-center">
              <Search size={30} className="mx-auto text-[#B7AEA0]" />
              <p className="mt-4 text-lg font-bold">
                No matching students found
              </p>
              <p className="mt-2 text-sm text-[#77736C]">
                Try another name, institution or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("All");
                  setSearchQuery("");
                }}
                className="mt-5 bg-[#E32620] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FEATURED ACHIEVEMENTS */}
      <section className="bg-[#EEE8DC] px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
                <Trophy size={15} />
                Featured achievements
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-4xl">
                Hard work deserves
                <span className="text-[#E32620]"> recognition.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-8 text-[#77736C]">
                A closer look at some of the notable ranks and percentile
                achievements featured in the Sparkle Solutions results record.
              </p>

              <a
                href="#student-results"
                className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E32620] transition hover:gap-4"
              >
                View all achievers
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {featuredAchievements.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.student}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className={`${item.color} flex min-h-[190px] flex-col justify-between p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={24} className={item.accent} />
                      <span className="text-[9px] font-bold uppercase tracking-wider opacity-50">
                        Featured result
                      </span>
                    </div>

                    <div>
                      <p className={`text-4xl font-black ${item.accent}`}>
                        {item.value}
                      </p>
                      <p className="mt-3 text-sm font-bold">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs opacity-55">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ACADEMIC JOURNEY */}
      <section className="bg-white px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto max-w-[1300px]">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E32620]">
              The Sparkle approach
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
              Preparation with purpose.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#77736C]">
              A focused learning environment for students working towards
              their academic and entrance examination goals.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Strong foundations",
                description:
                  "Build conceptual clarity and develop a sound understanding of subjects.",
              },
              {
                icon: Target,
                title: "Goal-oriented preparation",
                description:
                  "Prepare with focus towards engineering, medical and other entrance pathways.",
              },
              {
                icon: GraduationCap,
                title: "Academic guidance",
                description:
                  "Learn with guidance and a structured approach to academic preparation.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="border border-[#EAE5DA] bg-[#FAF9F6] p-7 transition hover:-translate-y-1 hover:border-[#E32620]/40 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#FCE8E5] text-[#E32620]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-black">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#77736C]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#171717] px-6 py-16 text-white md:px-12 md:py-20 lg:px-20">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[50px] border-white/[0.04]" />

        <div className="relative mx-auto flex max-w-[1300px] flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
              <Sparkles size={14} />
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
