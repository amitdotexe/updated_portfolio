import Link from "next/link";
import Image from "next/image";
import portfolioImg from "../../image/about.png";
import Navbar from "../../components/Navbar";

// Unique brand mark - a code bracket, standing in for the generic sparkle icon.
// Ties into "full-stack developer" instead of being a decorative star.
function BracketMark({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 6 L3 12 L9 18" />
      <path d="M15 6 L21 12 L15 18" />
    </svg>
  );
}

// Arrow icon reused on card corners, matches Hero.jsx
function CornerArrow() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-6 h-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

// Tiny location pin used on education entries with a country/location badge
function PinIcon({ className = "w-3 h-3" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

const experience = [
  {
    period: "2023 - Present",
    role: "MERN Stack Developer",
    org: "Self-taught",
  },
  {
    period: "Ongoing",
    role: "Full-Stack Developer Intern",
    org: "Automated Attendance Management System",
  },
];

const education = [
  {
    period: "2019 - 2021",
    title: "SSC",
    subtitle: "Secondary School Certificate",
    org: "GPA 5 / 5",
    location: "Bangladesh",
    tier: "school",
  },
  {
    period: "2021 - 2023",
    title: "HSC",
    subtitle: "Higher Secondary Certificate",
    org: "GPA 5 / 5",
    location: "Bangladesh",
    tier: "school",
  },
  {
    period: "2025 - Present",
    title: "B.Tech in DSE",
    subtitle: "Data Science and Engineering",
    org: "NIT Jalandhar",
    location: "India",
    tier: "current",
  },
];

// Shared timeline list, used by the Experience card
function Timeline({ items, renderTitle }) {
  return (
    <ol className="relative border-l border-[#333] pl-6 flex flex-col gap-8">
      {items.map((item) => (
        <li key={item.period + item.title} className="group/item relative">
          <span className="absolute -left-[27px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#555] border-2 border-[#1a1a1a] transition-colors duration-300 group-hover/item:bg-[#4567ff]" />
          <p className="text-[#999999] text-xs tracking-wide uppercase mb-2">
            {item.period}
          </p>
          <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover/item:text-[#4567ff]">
            {renderTitle(item)}
          </h3>
          {item.subtitle && (
            <p className="text-[#777] text-sm italic mt-0.5">{item.subtitle}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {item.org && (
              <span className="text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-3 py-1">
                {item.org}
              </span>
            )}
            {item.location && (
              <span className="flex items-center gap-1 text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-3 py-1">
                <PinIcon className="w-3 h-3 text-[#4567ff]" />
                {item.location}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Small badge used inside the compact school cards and the current-program entry
function InfoBadge({ children, icon: Icon }) {
  return (
    <span className="flex items-center gap-1 text-[10px] text-[#ccc] bg-[#1a1a1a] border border-[#333] rounded-full px-2 py-0.5">
      {Icon && <Icon className="w-2.5 h-2.5 text-[#4567ff]" />}
      {children}
    </span>
  );
}

// Education layout: SSC + HSC sit side by side (schooling, same tier),
// current program sits below as the single timeline entry - keeps the
// card shorter and mirrors the two-item height of the Experience card
function EducationList({ items }) {
  const schooling = items.filter((item) => item.tier === "school");
  const current = items.find((item) => item.tier === "current");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        {schooling.map((item) => (
          <div
            key={item.title}
            className="group/item bg-[#222] border border-[#333] rounded-2xl p-4 hover:border-[#4567ff]/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            <p className="text-[#999999] text-[10px] tracking-wide uppercase mb-1">
              {item.period}
            </p>
            <h3 className="text-base font-bold text-white transition-colors duration-300 group-hover/item:text-[#4567ff]">
              {item.title}
            </h3>
            <p className="text-[#777] text-xs italic mt-0.5">{item.subtitle}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              <InfoBadge>{item.org}</InfoBadge>
              <InfoBadge icon={PinIcon}>{item.location}</InfoBadge>
            </div>
          </div>
        ))}
      </div>

      {current && (
        <div className="group/item relative pl-6 border-l border-[#333]">
          <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#4567ff]" />
          <p className="text-[#999999] text-xs tracking-wide uppercase mb-2">
            {current.period}
          </p>
          <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover/item:text-[#4567ff]">
            {current.title}
          </h3>
          <p className="text-[#777] text-sm italic mt-0.5">
            {current.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <InfoBadge>{current.org}</InfoBadge>
            <InfoBadge icon={PinIcon}>{current.location}</InfoBadge>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <Navbar />

      {/* ================= ROW 1: SELF-SUMMARY ================= */}
      <div className="flex flex-col lg:flex-row gap-6 mt-4">
        {/* Photo Card - same asymmetric gradient frame as the homepage */}
        <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a] hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 w-full lg:w-[35%] flex items-center justify-center group">
          <div className="bg-gradient-to-br from-[#7fb5ff] to-[#4567ff] rounded-tl-3xl rounded-br-3xl w-56 h-56 flex-shrink-0 relative overflow-hidden">
            <Image
              src={portfolioImg}
              alt="Amit Mallick"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Heading + Bio Card */}
        <div className="flex flex-col gap-6 w-full lg:w-[65%]">
          <h1 className="flex items-center justify-center gap-4 text-4xl md:text-6xl font-bold text-white text-center">
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
            SELF-SUMMARY
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
          </h1>

          <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500 flex-1">
            <BracketMark className="w-6 h-6 text-[#4567ff] mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Amit Mallick</h2>
            <p className="text-[#999999] text-base leading-relaxed max-w-xl">
              I am a Full-Stack Developer based in Jalandhar, currently pursuing
              my degree at NIT Jalandhar. I build with the MERN stack and I'm
              always looking for the next thing worth shipping.
            </p>
          </div>
        </div>
      </div>

      {/* ================= ROW 2: EXPERIENCE & EDUCATION ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Experience */}
        <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
          <span className="text-[#999999] text-xs font-semibold tracking-widest uppercase mb-8 block">
            Experience
          </span>
          <Timeline items={experience} renderTitle={(item) => item.role} />
        </div>

        {/* Education */}
        <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
          <span className="text-[#999999] text-xs font-semibold tracking-widest uppercase mb-8 block">
            Education
          </span>
          <EducationList items={education} />
        </div>
      </div>

      {/* ================= ROW 3: PROFILES / WORK TOGETHER / CREDENTIALS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Profiles Card */}
        <Link
          href="/contact"
          className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between min-h-[220px]"
        >
          <div className="flex gap-4 items-center justify-center flex-wrap mt-4 mb-8 bg-[#222] p-4 rounded-3xl border border-[#333]">
            <div className="w-12 h-12 rounded-full border border-[#444] bg-[#1a1a1a] hover:bg-white hover:text-black hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center text-white font-bold text-sm">
              GH
            </div>
            <div className="w-12 h-12 rounded-full border border-[#444] bg-[#1a1a1a] hover:bg-white hover:text-black hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center text-white font-bold text-sm">
              IN
            </div>
            <div className="w-12 h-12 rounded-full border border-[#444] bg-[#1a1a1a] hover:bg-white hover:text-black hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center text-white font-bold text-sm">
              X
            </div>
            <div className="w-12 h-12 rounded-full border border-[#444] bg-[#1a1a1a] hover:bg-white hover:text-black hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center text-green-500 font-bold text-sm">
              fi
            </div>
          </div>
          <div>
            <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
              Stay with me
            </span>
            <h3 className="text-xl font-medium text-white">Profiles</h3>
          </div>
          <div className="absolute bottom-6 right-6 text-[#555555] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
            <CornerArrow />
          </div>
        </Link>

        {/* Let's Work Together Card */}
        <Link
          href="/contact"
          className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a] relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-end min-h-[220px]"
        >
          <div className="absolute top-10 left-10 text-[#4567ff]">
            <BracketMark className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight">
            Let's <br /> work <span className="text-[#4567ff]">together.</span>
          </h1>
          <div className="absolute bottom-10 right-10 text-[#555555] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
            <CornerArrow />
          </div>
        </Link>

        {/* Credentials / Signature Card */}
        <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 relative group flex flex-col justify-end min-h-[220px]">
          <div className="flex-grow flex items-center justify-center mb-6">
            <svg
              viewBox="0 0 260 100"
              xmlns="http://www.w3.org/2000/svg"
              className="w-32 h-14 text-[#999999] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
            >
              <path
                d="M8,58 C6,40 14,18 30,16 C46,14 44,40 32,52 C22,62 16,50 26,44 C38,36 50,42 54,58 M62,58 C62,40 64,32 68,36 C72,40 68,50 74,54 C80,58 82,42 90,34 C96,28 100,34 96,44 C93,52 98,58 106,54 M116,58 C116,46 118,36 121,30 M148,18 C144,34 140,52 146,58 C151,63 158,60 162,54 M228,40 C222,50 210,58 196,56"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="119" cy="20" r="2.2" fill="currentColor" />
              <path
                d="M135,32 L163,28"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
              More About Me
            </span>
            <h3 className="text-xl font-medium text-white">Credentials</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
