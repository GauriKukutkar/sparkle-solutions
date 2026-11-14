
import { useMemo } from "react";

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

const students = [
  { name: "Adhiththa T.", file: "adihththa-t", achievement: "VNIT Nagpur", category: "NIT" },
  { name: "Shalini J.", file: "shalini-j", achievement: "NIT Surat", category: "NIT" },
  { name: "Swapnil S.", file: "swapnil-s", achievement: "NIT Rourkela", category: "NIT" },
  { name: "Parijad T.", file: "parijad-t", achievement: "AIR 564", category: "B.Arch" },
  { name: "Vanshika R.", file: "vanshika-r", achievement: "99.99 Percentile", category: "B.Arch" },
  { name: "Divya R.", file: "divya-r", achievement: "IIIT Kottayam", category: "IIIT" },
  { name: "Aditya D.", file: "aditya-d", achievement: "IIIT Nagpur", category: "IIIT" },
  { name: "Bhavika U.", file: "bhavika-u", achievement: "IIIT Ranchi", category: "IIIT" },
  { name: "Sidhant M.", file: "sidhant-m", achievement: "IIIT Jabalpur", category: "IIIT" },
  { name: "Kush W.", file: "kush-w", achievement: "IIIT Nagpur", category: "IIIT" },
  { name: "Vivek S.", file: "vivek-s", achievement: "GMC Nagpur", category: "Medical" },
  { name: "Vaishnavi S.", file: "vaishnavi-s", achievement: "GAC Nagpur", category: "Medical" },
  { name: "Mohit M.", file: "mohit-m", achievement: "ACPM Dhule", category: "Medical" },
  { name: "Dikshant N.", file: "dikshant-n", achievement: "IIT Patna", category: "IIT" },
  { name: "Pratik F.", file: "pratik-f", achievement: "IIT Mumbai", category: "IIT" },
  { name: "Gaurav B.", file: "gaurav-b", achievement: "IIT Bhilai", category: "IIT" },
  { name: "Tejas P.", file: "tejas-p", achievement: "IIT Roorkee", category: "IIT" },
  { name: "Aryan D.", file: "aryan-d", achievement: "VIT", category: "2025 Results" },
  { name: "Gaurav J.", file: "gaurav-j", achievement: "VIT", category: "2025 Results" },
  { name: "Nirali P.", file: "nirali-p", achievement: "97.7 Percentile", category: "2025 Results" },
  { name: "Niyati P.", file: "niyati-p", achievement: "98.7 Percentile", category: "2025 Results" },
  { name: "Nitin Mali", file: "ntin-mali", achievement: "AIR 132 (REAP)", category: "2025 Results" },
];

export default function Studentsresults() {
  const preparedStudents = useMemo(
    () =>
      students.map((student) => ({
        ...student,
        image: getImage(student.file),
      })),
    []
  );

  // Duplicate the sequence to create a seamless loop.
  const marqueeStudents = [...preparedStudents, ...preparedStudents];

  return (
    <section className="relative w-full overflow-hidden bg-[#111111] py-8 md:py-10">
      <style>{`
        @keyframes sparkle-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .sparkle-marquee-track {
          display: flex;
          width: max-content;
          animation: sparkle-marquee 75s linear infinite;
        }

        .sparkle-marquee:hover .sparkle-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .sparkle-marquee-track {
            animation-play-state: paused;
          }
        }
      `}</style>

      <div className="mb-6 flex items-center justify-center gap-3 px-4">
        <span className="h-[1px] w-10 bg-[#e32620]" />
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-[#ffda36]">
          Our Achievers · Since 2007
        </p>
        <span className="h-[1px] w-10 bg-[#e32620]" />
      </div>

      <div className="sparkle-marquee w-full">
        <div className="sparkle-marquee-track">
          {marqueeStudents.map((student, index) => (
            <article
              key={`${student.file}-${index}`}
              className="group mx-3 w-[210px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#1b1b1b] transition-colors duration-300 hover:border-[#e32620]/70 md:mx-4 md:w-[245px]"
            >
              <div className="relative flex h-[245px] items-end justify-center overflow-hidden bg-[#242424] md:h-[285px]">
                {student.image ? (
                  <img
                    src={student.image}
                    alt={student.name}
                    loading="lazy"
                    className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-4 text-center text-xs text-gray-400">
                    Photo not found: {student.file}
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-full bg-[#e32620] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {student.category}
                </span>
              </div>

              <div className="border-t-2 border-[#e32620] px-4 py-4">
                <h3 className="truncate text-base font-extrabold text-white md:text-lg">
                  {student.name}
                </h3>

                <p className="mt-1 truncate text-sm font-bold text-[#ffda36]">
                  {student.achievement}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
