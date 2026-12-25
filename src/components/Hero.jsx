import Link from "next/link";
import Image from "next/image";
import portfolioImg from "../image/portfilio.png";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiAnthropic,
  SiGithub,
  SiPython,
  SiGithubactions,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import { projects } from "../data/projects";

export default function Hero() {
  // Skills with real brand icons + accent color for each logo
  const mySkills = [
    { name: "HTML", icon: SiHtml5, color: "#e34f26" },
    { name: "CSS", icon: SiCss, color: "#1572b6" },
    { name: "JS", icon: SiJavascript, color: "#f7df1e" },
    { name: "ReactJS", icon: SiReact, color: "#61dafb" },
    { name: "NextJS", icon: SiNextdotjs, color: "#ffffff" },
    { name: "NodeJS", icon: SiNodedotjs, color: "#3c873a" },
    { name: "ExpressJS", icon: SiExpress, color: "#ffffff" },
    { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
    { name: "WebSocket", icon: SiSocketdotio, color: "#ffffff" },
    { name: "AI Integration", icon: SiAnthropic, color: "#ffffff" },
    { name: "Python", icon: SiPython, color: "#3776ab" },
    { name: "Azure", icon: VscAzure, color: "#0078d4" },
    { name: "GitHub Actions", icon: SiGithubactions, color: "#2088ff" },
  ];

  const marqueeSkills = [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Azure",
    "GitHub Actions",
  ];

  // Stats computed from the same projects data as the Works page.
  const stats = [
    { value: projects.length, label: "projects" },
    { value: projects.filter((p) => p.live).length, label: "live" },
    {
      value: projects.filter((p) => p.featured).length,
      label: "real client",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 pt-10">
      {/* ================= ROW 1: HERO PROFILE & LATEST WORK ================= */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Left Profile Card */}
        <Reveal className="w-full lg:w-[50%]">
        <div className="bg-[#1a1a1a] rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8 w-full h-full relative overflow-hidden group border border-[#2a2a2a] hover:border-gray-500 hover:-translate-y-1 transition-all duration-500">
          {/* Soft blue glow pulsing behind the card content */}
          <div className="hero-glow" aria-hidden="true" />
          <div className="bg-gradient-to-br from-[#7fb5ff] to-[#4567ff] rounded-tl-3xl rounded-br-3xl w-56 h-56 flex-shrink-0 relative z-10 overflow-hidden">
            <Image
              src={portfolioImg}
              alt="Amit Mallick"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col justify-center relative z-10">
            <span className="text-[#999999] text-xs font-semibold tracking-widest uppercase mb-3">
              Full-Stack Developer · DS Student
            </span>
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              Amit
              <br />
              Mallick.
            </h1>
            <p className="text-[#999999] text-sm leading-relaxed max-w-[260px]">
              Data Science student at NIT Jalandhar building production web
              apps with Next.js, Node.js and MongoDB.
            </p>
            <Typewriter />
          </div>
          <Link
            href="/about"
            className="absolute bottom-6 right-6 z-10 text-[#555555] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </Link>
        </div>
        </Reveal>

        {/* Right Side Grid Container */}
        <Reveal delay={120} className="flex flex-col gap-6 w-full lg:w-[50%]">
          <div className="bg-[#1a1a1a] rounded-full py-4 px-8 border border-[#2a2a2a] flex items-center overflow-hidden">
            <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
              {[0, 1].map((i) => (
                <p
                  key={i}
                  className="text-[#999999] text-xs tracking-[0.2em] whitespace-nowrap pr-4"
                >
                  * LATEST WORK AND{" "}
                  <span className="text-white font-medium">FEATURED</span> *
                  LATEST WORK AND{" "}
                  <span className="text-white font-medium">FEATURED</span> *
                  LATEST WORK
                </p>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              width: max-content;
              animation: marquee 14s linear infinite;
            }
          `}</style>

          <div className="flex flex-col sm:flex-row gap-6 h-full">
            <Link
              href="/about"
              className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] flex-1 flex flex-col justify-end relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 min-h-[220px]"
            >
              <div className="flex-grow flex items-center justify-center mb-6">
                <svg
                  viewBox="0 0 260 100"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-40 h-16 text-white -rotate-2"
                >
                  <path
                    d="
      M8,58
      C6,40 14,18 30,16
      C46,14 44,40 32,52
      C22,62 16,50 26,44
      C38,36 50,42 54,58

      M62,58
      C62,40 64,32 68,36
      C72,40 68,50 74,54
      C80,58 82,42 90,34
      C96,28 100,34 96,44
      C93,52 98,58 106,54

      M116,58
      C116,46 118,36 121,30

      M148,18
      C144,34 140,52 146,58
      C151,63 158,60 162,54

      M228,40
      C222,50 210,58 196,56
    "
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* dot on the i */}
                  <circle cx="119" cy="20" r="2.2" fill="currentColor" />
                  {/* cross on the t */}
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
              <div className="absolute bottom-6 right-6 text-[#555555] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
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
              </div>
            </Link>

            <Link
              href="/works"
              className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] flex-1 flex flex-col justify-end relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 min-h-[220px]"
            >
              <div className="flex-grow flex items-center justify-center mb-6 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-32 h-20 bg-[#2a2a2a] rounded-md border border-[#333] transition-transform duration-300 group-hover:scale-105"></div>
              </div>
              <div>
                <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
                  Showcase
                </span>
                <h3 className="text-xl font-medium text-white">Projects</h3>
              </div>
              <div className="absolute bottom-6 right-6 text-[#555555] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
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
              </div>
            </Link>
          </div>
        </Reveal>
      </div>

      {/* ================= SKILLS MARQUEE & STATS ================= */}
      <Reveal delay={100}>
        <div className="skills-marquee mt-6 border-t border-b border-[#2a2a2a] py-3.5">
          <div className="skills-marquee-track font-mono text-[13px] text-[#999999]">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex items-center gap-8 pr-8"
              >
                {marqueeSkills.map((skill) => (
                  <span key={skill} className="flex items-center gap-8">
                    <span>{skill}</span>
                    <span className="text-[#4567ff] font-bold">&lt;&gt;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-6 mt-6">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-3xl px-5 py-4 font-mono text-xs text-[#999999] hover:border-[#4567ff]/50 transition-colors duration-300"
            >
              <span className="text-white text-2xl font-black font-sans mr-2">
                {value}
              </span>
              {label}
            </div>
          ))}
        </div>
      </Reveal>

      {/* ================= FEATURED: WTF CASE STUDY ================= */}
      <Reveal delay={100}>
      <a
        href="https://wtf-client-h7hydbdtcha3ehab.indiasouthcentral-01.azurewebsites.net"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex flex-col md:flex-row md:items-center gap-6 bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] relative group hover:border-orange-500/60 hover:-translate-y-1 transition-all duration-500"
      >
        <div className="flex-1">
          <span className="text-orange-400 text-[10px] tracking-wider uppercase font-semibold mb-2 block">
            Featured · Live client project
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            WTF — Wow Tasty Food
          </h3>
          <p className="text-[#999999] text-sm leading-relaxed max-w-2xl">
            A food-ordering app I built and deployed for a real shop serving
            30–35 customers a day: customer ordering with email-OTP login and
            Cash on Delivery, a full owner dashboard, and CI/CD to Azure App
            Service via GitHub Actions.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {["Next.js", "Express", "MongoDB", "Azure", "GitHub Actions"].map(
              (t) => (
                <span
                  key={t}
                  className="text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-3 py-1"
                >
                  {t}
                </span>
              )
            )}
          </div>
        </div>
        <span className="flex items-center gap-2 text-xs text-black bg-white rounded-full px-4 py-2 font-medium w-fit group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
          View live app
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-3 h-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
            />
          </svg>
        </span>
      </a>
      </Reveal>

      {/* ================= ROW 2: SERVICES & PROFILES ================= */}
      <Reveal delay={100}>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
        {/* Services Offering - static div, no longer a link */}
        <div className="lg:col-span-3 bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500 flex flex-col justify-between min-h-[220px]">
          {/* Masonry skill grid via CSS columns */}
          <div className="columns-2 sm:columns-3 md:columns-5 gap-4 mt-2 mb-8 w-full [column-fill:_balance]">
            {mySkills.map(({ name, icon: Icon, color }) => (
              <div
                key={name}
                className="group/skill break-inside-avoid mb-4 flex flex-col items-center justify-center gap-3 bg-[#222] border border-[#333] rounded-2xl p-4 hover:bg-[#333] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#444] flex items-center justify-center shadow-inner transition-transform duration-300 group-hover/skill:rotate-6 group-hover/skill:scale-110">
                  <Icon
                    size={20}
                    color={color}
                    className="transition-all duration-300"
                  />
                </div>
                <span className="text-white text-xs font-medium tracking-wide text-center">
                  {name}
                </span>
              </div>
            ))}
          </div>

          <div>
            <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
              Specialization
            </span>
            <h3 className="text-xl font-medium text-white">
              Services Offering
            </h3>
          </div>
        </div>

        {/* Profiles Card */}
        <Link
          href="/contact"
          className="lg:col-span-1 bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between min-h-[220px]"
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
          </div>
          <div>
            <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
              Stay with me
            </span>
            <h3 className="text-xl font-medium text-white">Profiles</h3>
          </div>
          <div className="absolute bottom-6 right-6 text-[#555555] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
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
          </div>
        </Link>
      </div>
      </Reveal>

      {/* ================= ROW 3: STATS & CONTACT ================= */}
      <Reveal delay={100}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Experience + internship, colors matched to site theme, masonry layout */}
        <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#1a1a1a] rounded-[2rem] border border-[#2a2a2a] items-stretch">
          <div className="group/years md:w-[40%] flex flex-col items-center justify-center px-6 py-12 bg-[#222] border border-[#333] rounded-3xl hover:border-[#4567ff]/50 transition-colors duration-300">
            <h3 className="text-5xl font-bold text-white mb-3 transition-transform duration-300 group-hover/years:scale-110">
              02
            </h3>
            <p className="text-sm text-[#999999] uppercase tracking-wider text-center">
              Years
              <br />
              Experience
            </p>
          </div>

          <a
            href="https://github.com/xceed-nitj/AMS-with-TimeTable"
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-[60%] relative group/intern flex flex-col justify-between gap-6 px-8 py-8 bg-[#222] border border-[#333] rounded-3xl hover:border-gray-500 hover:-translate-y-1 transition-all duration-500"
          >
            <SiGithub
              size={32}
              color="#ffffff"
              className="text-[#555] transition-transform duration-300 group-hover/intern:rotate-12"
            />

            <div>
              <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
                Ongoing Internship
              </span>

              <h3 className="text-2xl font-bold text-white leading-tight">
                Automated <span className="text-[#4567ff]">attendance</span>{" "}
                system.
              </h3>
            </div>

            <div className="absolute bottom-6 right-6 text-[#555555] group-hover/intern:text-white group-hover/intern:translate-x-0.5 group-hover/intern:-translate-y-0.5 transition-all duration-300">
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
                  d="M4.5 19.5 19.5 4.5m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </div>
          </a>
        </div>

        {/* Let's Work Together Card */}
        <Link
          href="/contact"
          className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a] relative group cursor-pointer hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-end min-h-[220px]"
        >
          <div className="absolute top-10 left-10 text-[#555]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-10 h-10"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-white leading-tight mt-12">
            Let's <br /> work <span className="text-[#4567ff]">together.</span>
          </h1>
          <div className="absolute bottom-10 right-10 text-[#555555] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </div>
        </Link>
      </div>
      </Reveal>
    </div>
  );
}
