
import { useMemo, useState } from "react";
import { GraduationCap, Trophy } from "lucide-react";

const assets = import.meta.glob("/src/assets/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const getImage = (file: string) => {
  const match = Object.entries(assets).find(([path]) => {
    const filename = path.split("/").pop()?.split(".")[0] || "";
    return normalize(filename) === normalize(file);
  });

  return match?.[1] || "";
};

type Student = {
  name: string;
  file: string;
  achievement: string;
};

type Category = {
  id: string;
  title: string;
  students: Student[];
};

const categories: Category[] = [
  {
    id: "iit",
    title: "IIT",
    students: [
      { name: "Dikshant N.", file: "dikshant-n", achievement: "IIT Patna" },
      { name: "Pratik F.", file: "pratik-f", achievement: "IIT Mumbai" },
      { name: "Gaurav B.", file: "gaurav-b", achievement: "IIT Bhilai" },
      { name: "Tejas P.", file: "tejas-p", achievement: "IIT Roorkee" },
      { name: "Sarthak Surve", file: "sarthak-surve", achievement: "IIT Bhilai" },
    ],
  },
  {
    id: "nit",
    title: "NIT",
    students: [
      { name: "Adhiththa T.", file: "adhiththa-t", achievement: "VNIT Nagpur" },
      { name: "Shalini J.", file: "shalini-j", achievement: "NIT Surat" },
      { name: "Swapnil S.", file: "swapnil-s", achievement: "NIT Rourkela" },
    ],
  },
  {
    id: "iiit",
    title: "IIIT",
    students: [
      { name: "Divya R.", file: "divya-r", achievement: "IIIT Kottayam" },
      { name: "Aditya D.", file: "aditya-d", achievement: "IIIT Nagpur" },
      { name: "Bhavika U.", file: "bhavika-u", achievement: "IIIT Ranchi" },
      { name: "Sidhant M.", file: "sidhant-m", achievement: "IIIT Jabalpur" },
      { name: "Kush W.", file: "kush-w", achievement: "IIIT Nagpur" },
      { name: "Shrusti Tayde", file: "shrusti-tayde", achievement: "IIIT Bhopal" },
      { name: "Adesh Nikhade", file: "adesh-nikhade", achievement: "IIITV-ICD" },
    ],
  },
  {
    id: "medical",
    title: "Medical",
    students: [
      { name: "Vivek S.", file: "vivek-s", achievement: "GMC Nagpur" },
      { name: "Vaishnavi S.", file: "vaishnavi-s", achievement: "GAC Nagpur" },
      { name: "Mohit M.", file: "mohit-m", achievement: "ACPM Dhule" },
    ],
  },
  {
    id: "architecture",
    title: "B.Arch",
    students: [
      { name: "Parijad T.", file: "parijad-t", achievement: "AIR 564" },
      { name: "Vanshika R.", file: "vanshika-r", achievement: "99.99 Percentile" },
    ],
  },
  {
    id: "results-2025",
    title: "2025 Results",
    students: [
      { name: "Aryan D.", file: "aryan-d", achievement: "VIT" },
      { name: "Gaurav J.", file: "gaurav-j", achievement: "VIT" },
      { name: "Nirali P.", file: "nirali-p", achievement: "97.7 Percentile" },
      { name: "Niyati P.", file: "niyati-p", achievement: "98.7 Percentile" },
      { name: "Nitin Mali", file: "nitin-mali", achievement: "AIR 132 (REAP)" },
    ],
  },
];

const categoryColors: Record<string, string> = {
  iit: "#E32620",
  nit: "#244C7B",
  iiit: "#C66B43",
  medical: "#25836B",
  architecture: "#7654A5",
  "results-2025": "#A83D46",
};

export default function Studentsresults() {
  const [activeCategory, setActiveCategory] = useState("iit");

  const selectedCategory =
    categories.find((category) => category.id === activeCategory) ??
    categories[0];

  const preparedStudents = useMemo(
    () =>
      selectedCategory.students.map((student) => ({
        ...student,
        image: getImage(student.file),
      })),
    [selectedCategory]
  );

  // Only duplicate when there are enough students for a seamless marquee.
  const shouldLoop = preparedStudents.length >= 5;

  const marqueeStudents = shouldLoop
    ? [...preparedStudents, ...preparedStudents]
    : preparedStudents;

  return (
    <section className="overflow-hidden bg-[#111820] py-8 sm:py-10">
      <style>{`
        @keyframes achiever-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .achiever-track {
          display: flex;
          width: max-content;
          animation: achiever-scroll 32s linear infinite;
          will-change: transform;
        }

        .achiever-track.no-loop {
          animation: none;
          width: 100%;
          justify-content: center;
          flex-wrap: wrap;
          padding-inline: 12px;
        }

        .achiever-marquee:hover .achiever-track:not(.no-loop) {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .achiever-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
              <Trophy size={15} className="text-[#FFCB45]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFCB45]">
                Since 2007 · Sparkle Solutions
              </span>
            </div>

            <h2 className="text-center text-2xl font-extrabold text-white sm:text-left sm:text-3xl">
              Our <span className="text-[#F36B21]">Achievers.</span>
            </h2>
          </div>

          <p className="text-center text-xs text-white/45 sm:text-right">
            Celebrating success across leading institutions
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "border-transparent text-white shadow-lg"
                    : "border-white/15 bg-white/[0.04] text-white/55 hover:border-white/40 hover:text-white"
                }`}
                style={
                  isActive
                    ? { backgroundColor: categoryColors[category.id] }
                    : undefined
                }
              >
                {category.title}
                <span className="ml-2 opacity-70">
                  {category.students.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="h-5 w-1 rounded-full"
              style={{ backgroundColor: categoryColors[activeCategory] }}
            />

            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {selectedCategory.title} Achievers
            </h3>
          </div>

          <span className="text-[10px] font-semibold text-white/40">
            {selectedCategory.students.length} Students
          </span>
        </div>
      </div>

      {/* Student Carousel */}
      <div
        key={activeCategory}
        className="achiever-marquee w-full overflow-hidden"
      >
        <div
          className={`achiever-track gap-3 ${
            shouldLoop ? "" : "no-loop"
          }`}
        >
          {marqueeStudents.map((student, index) => (
            <article
              key={`${student.file}-${index}`}
              className="flex h-[125px] w-[245px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#202A33] transition-colors hover:border-[#F36B21]/70 sm:w-[265px]"
            >
              {/* Student Image */}
              <div className="flex h-full w-[91px] shrink-0 items-end justify-center overflow-hidden bg-white">
                {student.image ? (
                  <img
                    src={student.image}
                    alt={student.name}
                    loading="lazy"
                    className="h-full w-full object-contain object-bottom"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#F36B21]">
                    <GraduationCap size={26} />
                    <span className="text-[8px] text-gray-500">
                      No photo
                    </span>
                  </div>
                )}
              </div>

              {/* Student Details */}
              <div className="flex min-w-0 flex-1 flex-col justify-center px-3.5">
                <span
                  className="mb-2 w-fit rounded px-2 py-1 text-[8px] font-extrabold uppercase tracking-wider text-white"
                  style={{
                    backgroundColor: categoryColors[activeCategory],
                  }}
                >
                  {selectedCategory.title}
                </span>

                <h4 className="truncate text-sm font-extrabold text-white">
                  {student.name}
                </h4>

                <p className="mt-1 truncate text-xs font-bold text-[#FFCB45]">
                  {student.achievement}
                </p>

                <p className="mt-2 text-[8px] font-semibold uppercase tracking-wider text-white/35">
                  Sparkle Solutions
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="mt-5 text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
        Select a category to explore achievements
      </p>
    </section>
  );
}
