
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Target,
  Lightbulb,
  Users,
  Brain,
  Atom,
  FlaskConical,
} from "lucide-react";

// import banner2 from "../assets/banner2.jpeg";
// import banner3 from "../assets/banner3.jpeg";
import groupPhoto from "../assets/group_photo.jpeg";
import happyStudents from "../assets/happy students.jpeg";
import classroom from "../assets/classroom.jpeg";
import facultyPhoto from "../assets/with faculty.jpeg";
import directorPhoto from "../assets/karunesh.jpeg";
import personalAttention from "../assets/personal attention.jpeg";
import classPhoto from "../assets/class.jpeg";
import officePhoto from "../assets/office2.jpeg";

import type { Variants } from "framer-motion";


const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fade: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#E32620]">
      <span className="h-[2px] w-8 bg-[#E32620]" />
      {children}
    </div>
  );
}

function About() {
  const historyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: historyRef,
    offset: ["start end", "end start"],
  });

  const historyX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "-12%"]
  );

  return (
    <main className="overflow-hidden bg-[#F7F5EF] text-[#171717]">

     
{/* 01 — NEW EDITORIAL HERO */}
<section className="relative overflow-hidden bg-[#F7F5EF]">
  <div className="mx-auto grid min-h-[620px] max-w-[1400px] lg:grid-cols-2">

    {/* LEFT CONTENT */}
    <div className="relative z-10 flex flex-col justify-center px-6 py-20 md:px-12 lg:px-16 lg:py-24">

      <motion.div
        initial="hidden"
        animate="visible"
        variants={reveal}
      >
        <div className="mb-7 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#E32620]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E32620]">
            Karunesh Kumar's Sparkle Solutions
          </span>
        </div>

        <h1 className="max-w-xl text-[42px] font-black leading-[1.04] tracking-[-0.045em] text-[#171717] sm:text-5xl md:text-6xl">
          EDUCATION THAT
          <br />
          <span className="text-[#E32620]">SHAPES</span>
          <br />
          TOMORROW.
        </h1>

        <p className="mt-7 max-w-md text-sm leading-7 text-[#77736C] md:text-base">
          Since 2007, Sparkle Solutions has been committed to guiding
          students through focused learning, strong concepts and
          meaningful academic development.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <a
            href="#our-story"
            className="inline-flex items-center gap-3 bg-[#E32620] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#171717]"
          >
            Discover our story
            <ArrowUpRight size={16} />
          </a>

          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#77736C]">
            Established 2007
          </span>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-6 hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-[#AAA49A] md:left-12 lg:block">
        Learn · Grow · Achieve
      </div>
    </div>

    {/* RIGHT IMAGE COMPOSITION */}
    <div className="relative min-h-[380px] overflow-hidden bg-[#171717] lg:min-h-[620px]">

      <motion.img
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        src={groupPhoto}
        alt="Sparkle Solutions students"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

      <div className="absolute bottom-8 left-7 right-7 flex items-end justify-between md:bottom-12 md:left-12 md:right-12">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFDA36]">
            Our community
          </p>
          <p className="mt-2 text-xl font-bold text-white md:text-2xl">
            A place to move forward.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white">
          <ArrowDown size={19} />
        </div>
      </div>

      {/* Yellow corner accent */}
      <div className="absolute right-0 top-0 h-20 w-20 border-b-[8px] border-l-[8px] border-[#FFDA36]" />
    </div>
  </div>
</section>



      {/* 02 — BRAND PHILOSOPHY */}
      <section
        id="our-story"
        className="relative px-6 py-24 md:px-12 md:py-36 lg:px-20"
      >
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-16">

          <div className="lg:col-span-7">
            <Eyebrow>Who we are</Eyebrow>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fade}
              className="text-3xl font-black leading-[1.05] tracking-[-0.05em] sm:text-4xl md:text-5xl lg:text-[76px]"
            >
              WE DON'T JUST
              <br />
              PREPARE STUDENTS
              <br />
              FOR EXAMS.
              <br />
              <span className="text-[#E32620]">WE BUILD FUTURES.</span>
            </motion.h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5 lg:pb-3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
            >
              <p className="mb-6 text-lg font-semibold leading-8 text-[#252525]">
                Education is not simply about completing a syllabus. It is
                about building the confidence, curiosity and discipline
                to face bigger challenges.
              </p>

              <p className="text-base leading-8 text-[#77736C]">
                At Sparkle Solutions, our approach is centred on understanding
                students, strengthening concepts and encouraging them to
                become independent learners. Since 2007, our focus has been
                on creating an environment where students can learn with
                purpose and work towards their ambitions.
              </p>

              <div className="mt-10 h-[1px] w-full bg-[#D9D5CA]" />

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#77736C]">
                  Our belief
                </span>
                <span className="text-sm font-bold text-[#E32620]">
                  Potential into progress.
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fade}
          className="mx-auto mt-20 max-w-[1400px]"
        >
          <div className="relative h-[350px] overflow-hidden md:h-[570px]">
            <img
              src={happyStudents}
              alt="Students at Sparkle Solutions"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-7 left-7 text-xs font-bold uppercase tracking-[0.25em] text-white md:bottom-10 md:left-12">
              Learning. Growing. Achieving.
            </div>
          </div>
        </motion.div>
      </section>


      {/* 03 — FOUNDER PROFILE */}
      <section className="bg-[#171717] text-white">
        <div className="mx-auto grid max-w-[1500px] lg:min-h-[760px] lg:grid-cols-2">

          <div className="relative min-h-[500px] overflow-hidden lg:min-h-full">
            <img
              src={directorPhoto}
              alt="Mr. Karunesh Kumar"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-9 left-7 md:bottom-12 md:left-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFDA36]">
                The vision behind Sparkle
              </p>
              <h3 className="mt-3 text-3xl font-black uppercase tracking-tight md:text-5xl">
                Mr. Karunesh Kumar
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Founder & Director
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-7 py-20 md:px-14 lg:px-20 lg:py-28">
            <Eyebrow>Our founder</Eyebrow>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              className="text-4xl font-black leading-[1.05] tracking-[-0.045em] md:text-6xl"
            >
              A VISION
              <br />
              THAT BEGAN
              <br />
              IN <span className="text-[#FFDA36]">2007.</span>
            </motion.h2>

            <div className="mt-9 max-w-xl space-y-5 text-base leading-8 text-white/65">
              <p>
                Sparkle Solutions was founded by Mr. Karunesh Kumar in 2007
                with a vision to provide focused academic guidance and
                quality education to aspiring students.
              </p>
              <p>
                Built with the support of a dedicated team of IIT-JEE and
                NEET specialists, the institute has continued to work towards
                helping students strengthen their fundamentals and pursue
                their academic goals.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-7">
              <span className="text-5xl font-black text-[#FFDA36] md:text-6xl">
                2007
              </span>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider">
                  The beginning
                </p>
                <p className="mt-1 text-sm text-white/50">
                  A commitment to meaningful education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 04 — FACULTY / CLASSROOM IMMERSION */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">

          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <Eyebrow>Inside Sparkle</Eyebrow>
              <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl md:text-6xl lg:text-7xl">
                THE PEOPLE
                <br />
                BEHIND THE
                <br />
                <span className="text-[#E32620]">PROGRESS.</span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-8 text-[#77736C] md:justify-self-end">
              Great learning needs more than books. It needs educators who
              guide, classrooms that encourage questions and an environment
              where every student gets the opportunity to improve.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <div className="group relative min-h-[420px] overflow-hidden md:col-span-7 md:min-h-[600px]">
              <img
                src={facultyPhoto}
                alt="Sparkle Solutions faculty"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFDA36]">
                  The educators
                </p>
                <h3 className="mt-2 text-3xl font-black md:text-4xl">
                  GUIDANCE THAT MATTERS.
                </h3>
              </div>
            </div>

            <div className="grid gap-4 md:col-span-5">
              <div className="group relative min-h-[290px] overflow-hidden">
                <img
                  src={personalAttention}
                  alt="Personal attention at Sparkle Solutions"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                    Student focused
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">
                    PERSONAL ATTENTION
                  </h3>
                </div>
              </div>

              <div className="group relative min-h-[290px] overflow-hidden">
                <img
                  src={classroom}
                  alt="Sparkle Solutions classroom"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA36]">
                    Everyday learning
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">
                    LEARN WITH PURPOSE
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="relative h-[300px] overflow-hidden md:h-[390px]">
              <img
                src={classPhoto}
                alt="Students learning at Sparkle Solutions"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center bg-[#E32620] px-8 py-12 text-white md:px-12">
              <span className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#FFDA36]">
                The Sparkle approach
              </span>
              <h3 className="max-w-lg text-3xl font-black leading-tight tracking-tight md:text-5xl">
                EVERY QUESTION IS AN OPPORTUNITY TO LEARN.
              </h3>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
                We encourage students to understand concepts, ask questions
                and develop the confidence to solve problems independently.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 05 — HISTORY / HORIZONTAL STORY */}
      <section
        ref={historyRef}
        className="relative overflow-hidden bg-[#FFDA36] py-24 text-[#171717] md:py-36"
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>Our journey</Eyebrow>
              <h2 className="text-3xl font-black leading-[1.02] tracking-[-0.05em] sm:text-4xl md:text-5xl">
                BUILT ON
                <br />
                YEARS OF
                <br />
                <span className="text-[#E32620]">COMMITMENT.</span>
              </h2>
            </div>

            <p className="max-w-sm text-base leading-8 text-black/65">
              Since our beginning in 2007, our purpose has remained focused
              on helping students learn, grow and move towards their goals.
            </p>
          </div>

          <motion.div
            style={{ x: historyX }}
            className="mt-20 flex min-w-[850px] items-start border-t-2 border-black/25 pt-8 md:mt-28"
          >
            <div className="w-[33.33%] pr-8">
              <span className="mb-6 block h-4 w-4 rounded-full bg-[#E32620]" />
              <span className="text-6xl font-black tracking-tighter md:text-8xl">
                2007
              </span>
              <h3 className="mt-5 text-xl font-black uppercase">
                The beginning
              </h3>
              <p className="mt-3 max-w-[230px] text-sm leading-7 text-black/65">
                Sparkle Solutions was founded by Mr. Karunesh Kumar.
              </p>
            </div>

            <div className="w-[33.33%] pr-8">
              <span className="mb-6 block h-4 w-4 rounded-full bg-[#E32620]" />
              <span className="text-5xl font-black tracking-tighter md:text-7xl">
                GROW
              </span>
              <h3 className="mt-5 text-xl font-black uppercase">
                A learning culture
              </h3>
              <p className="mt-3 max-w-[230px] text-sm leading-7 text-black/65">
                Building an academic environment centred on focused learning
                and student development.
              </p>
            </div>

            <div className="w-[33.33%] pr-8">
              <span className="mb-6 block h-4 w-4 rounded-full bg-[#E32620]" />
              <span className="text-5xl font-black tracking-tighter md:text-7xl">
                TODAY
              </span>
              <h3 className="mt-5 text-xl font-black uppercase">
                Moving forward
              </h3>
              <p className="mt-3 max-w-[230px] text-sm leading-7 text-black/65">
                Continuing the commitment to guide students towards their
                academic ambitions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* 06 — OUR APPROACH */}
      <section className="bg-[#F7F5EF] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">

          <div className="mb-16 max-w-3xl">
            <Eyebrow>What drives us</Eyebrow>
            <h2 className="text-3xl font-black leading-[1.05] tracking-[-0.05em] sm:text-4xl md:text-5xl">
              EDUCATION WITH
              <br />
              <span className="text-[#E32620]">A CLEAR PURPOSE.</span>
            </h2>
          </div>

          <div className="grid border-t border-[#D9D5CA] md:grid-cols-3">
            <div className="border-b border-[#D9D5CA] py-10 md:border-b-0 md:border-r md:pr-10">
              <Target size={36} strokeWidth={1.5} className="text-[#E32620]" />
              <h3 className="mt-8 text-2xl font-black">OUR MISSION</h3>
              <p className="mt-5 text-sm leading-8 text-[#77736C]">
                To provide focused academic guidance and create an environment
                where students can develop strong concepts, discipline and
                confidence.
              </p>
            </div>

            <div className="border-b border-[#D9D5CA] py-10 md:border-b-0 md:border-r md:px-10">
              <Lightbulb size={36} strokeWidth={1.5} className="text-[#E32620]" />
              <h3 className="mt-8 text-2xl font-black">OUR VISION</h3>
              <p className="mt-5 text-sm leading-8 text-[#77736C]">
                To encourage a culture of learning where students are motivated
                to explore their potential and work towards meaningful
                academic achievements.
              </p>
            </div>

            <div className="py-10 md:pl-10">
              <Brain size={36} strokeWidth={1.5} className="text-[#E32620]" />
              <h3 className="mt-8 text-2xl font-black">OUR APPROACH</h3>
              <p className="mt-5 text-sm leading-8 text-[#77736C]">
                To focus on conceptual clarity, regular practice, problem
                solving and the individual learning needs of students.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 07 — ACADEMIC ENVIRONMENT */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="grid lg:grid-cols-2">

          <div className="flex flex-col justify-center px-7 py-20 md:px-14 lg:px-20 lg:py-32">
            <Eyebrow>Learning environment</Eyebrow>

            <h2 className="text-3xl font-black leading-[1.04] tracking-[-0.05em] md:text-5xl">
              AN ENVIRONMENT
              <br />
              THAT PUSHES
              <br />
              <span className="text-[#FFDA36]">YOU FORWARD.</span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-white/60">
              Learning becomes more meaningful when students have the right
              atmosphere to concentrate, ask questions, practise and improve.
              At Sparkle Solutions, we aim to make every learning experience
              purposeful.
            </p>

            <div className="mt-12 space-y-6">
              {[
                { icon: BookOpen, title: "Focused academic learning" },
                { icon: Users, title: "Guidance and mentorship" },
                { icon: Atom, title: "Concept-based understanding" },
                { icon: FlaskConical, title: "Learning through practice" },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-5 border-b border-white/10 pb-5"
                  >
                    <Icon size={22} className="text-[#FFDA36]" />
                    <span className="text-sm font-semibold tracking-wide text-white/85">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-[480px] lg:min-h-full">
            <img
              src={officePhoto}
              alt="Sparkle Solutions learning environment"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </div>
        </div>
      </section>


      {/* 08 — FINAL STATEMENT */}
      <section className="relative overflow-hidden bg-[#E32620] px-6 py-28 text-white md:px-12 md:py-40 lg:px-20">
        <div className="absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border-[70px] border-white/[0.06]" />
        <div className="absolute -bottom-48 -left-24 h-[500px] w-[500px] rounded-full border-[80px] border-white/[0.06]" />

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.3em] text-[#FFDA36]">
            The Sparkle belief
          </p>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            className="max-w-6xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-8xl lg:text-[112px]"
          >
            YOUR DREAMS
            <br />
            DESERVE
            <br />
            <span className="text-[#FFDA36]">DIRECTION.</span>
          </motion.h2>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/30 pt-8 md:flex-row md:items-end">
            <p className="max-w-md text-base leading-8 text-white/80">
              Take the next step in your academic journey with Sparkle
              Solutions. Learn with purpose. Work towards your future.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 self-start bg-[#FFDA36] px-7 py-5 text-sm font-black uppercase tracking-wider text-[#171717] transition-all hover:bg-white"
            >
              Connect with us
              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
