import { SiGithub } from "react-icons/si";

// Same bracket mark used on About - ties into "full-stack developer"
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

// Outbound arrow, reused across Hero/About card corners
function CornerArrow({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

// Vercel-style deployment preview: dark panel, radial glow, bold headline,
// pill "buttons" - stands in for a real screenshot for each project card.
// aspect varies per project so the masonry grid actually reads as masonry.
function PreviewPanel({ headline, gradient, glow, aspect }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden mb-5 ${aspect} flex items-center justify-center text-center px-6 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-[1.02]`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${glow}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <h4 className="text-white font-bold text-lg md:text-xl leading-snug max-w-[220px]">
          {headline}
        </h4>
        <div className="flex gap-2 mt-1">
          <span className="text-[9px] text-white bg-white/10 border border-white/20 rounded-full px-3 py-1 backdrop-blur-sm">
            Web App
          </span>
          <span className="text-[9px] text-black bg-white rounded-full px-3 py-1 font-medium">
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

const projects = [
  {
    title: "WTF — Wow Tasty Food",
    tag: "Flagship · Live client project",
    accent: "#f97316",
    tech: [
      "Next.js",
      "Express",
      "MongoDB",
      "Azure App Service",
      "GitHub Actions",
    ],
    github: "https://github.com/wow-tasty-food/wtf",
    live: "https://wtf-client-h7hydbdtcha3ehab.indiasouthcentral-01.azurewebsites.net",
    featured: true,
    description:
      "Problem: a local food shop taking 30–35 orders a day had no online ordering. I built the full product for the owner — customers browse the menu, log in with an email OTP, pin their address for distance-based delivery fees and pay Cash on Delivery; the owner runs everything from a dashboard with order tracking, custom orders, menu control and daily-income history.",
    highlights: [
      "Architecture: Next.js client + separate Express API + MongoDB, with server-side pricing so clients can never set their own bill",
      "Security: httpOnly JWT cookie auth, OTP rate limiting, order abuse caps, owner access locked to one email",
      "Deployment: Azure App Service with GitHub Actions CI/CD — merging to main deploys client and server automatically",
      "Result: live in production for a real business, not a demo",
    ],
    preview: {
      headline: "Big flavour. Small prices.",
      gradient: "from-[#331a06] via-[#0a0a0a] to-black",
      glow: "rgba(249,115,22,0.4)",
      aspect: "aspect-[4/3]",
    },
  },
  {
    title: "SplitSync",
    tag: "Expense Sharing · v2",
    accent: "#34d399",
    tech: ["React", "Express", "Node.js", "MongoDB", "OAuth", "WebSocket"],
    github: "https://github.com/amitdotexe/splitSync2.0",
    live: "https://split-sync2-0.vercel.app/",
    preview: {
      headline: "Sync Expenses. Split Seamlessly.",
      gradient: "from-[#06281c] via-[#0a0a0a] to-black",
      glow: "rgba(16,185,129,0.35)",
      aspect: "aspect-[4/3]",
    },
  },
  {
    title: "Attendance Management System",
    tag: "MERN Developer · Xceed NITJ",
    accent: "#4567ff",
    tech: ["MERN", "FastAPI", "MongoDB"],
    github: "https://github.com/xceed-nitj/AMS-with-TimeTable",
    preview: {
      headline: "Attendance, Automated.",
      gradient: "from-[#0a1633] via-[#0a0a0a] to-black",
      glow: "rgba(69,103,255,0.4)",
      aspect: "aspect-[3/2]",
    },
  },
  {
    title: "BoltX",
    tag: "VS Code Extension",
    accent: "#a855f7",
    tech: ["VS Code API", "Gemini API", "Node.js"],
    github: "https://github.com/amitdotexe/BoltX",
    preview: {
      headline: "Describe it. BoltX finds it.",
      gradient: "from-[#1e1033] via-[#0a0a0a] to-black",
      glow: "rgba(147,51,234,0.35)",
      aspect: "aspect-square",
    },
  },
  {
    title: "TARS",
    tag: "AI / Chatbot",
    accent: "#22d3ee",
    tech: ["MERN", "Gemini API"],
    github: "https://github.com/amitdotexe/aiChatbot",
    live: "https://ai-chatbot-gamma-jet-40.vercel.app/signup_login",
    preview: {
      headline: "Meet TARS.",
      gradient: "from-[#062a2e] via-[#0a0a0a] to-black",
      glow: "rgba(34,211,238,0.35)",
      aspect: "aspect-[4/3]",
    },
  },
  {
    title: "RecipeVault",
    tag: "Learning Project",
    accent: "#fb923c",
    tech: ["React"],
    github: "https://github.com/amitdotexe/recipevoult",
    live: "https://recipe-voult.vercel.app/",
    preview: {
      headline: "Your recipes, organized.",
      gradient: "from-[#331d0a] via-[#0a0a0a] to-black",
      glow: "rgba(251,146,60,0.35)",
      aspect: "aspect-square",
    },
  },
  {
    title: "WebForge",
    tag: "Web Tool",
    accent: "#e5e7eb",
    tech: ["React", "Vite"],
    github: "https://github.com/amitdotexe/WebForge",
    live: "https://web-forge-peach.vercel.app/",
    preview: {
      headline: "WebForge",
      gradient: "from-[#1a1a1a] via-[#0a0a0a] to-black",
      glow: "rgba(255,255,255,0.14)",
      aspect: "aspect-video",
    },
  },
];

function ProjectCard({ project }) {
  const { title, tag, tech, github, live, featured, preview, accent, description, highlights } =
    project;

  return (
    <div
      style={{ "--accent": accent }}
      className={`break-inside-avoid mb-6 group bg-[#1a1a1a] rounded-3xl border border-[#2a2a2a] hover:border-[color:var(--accent)]/50 hover:-translate-y-1 transition-all duration-500 flex flex-col ${
        featured ? "p-6 md:p-7" : "p-5"
      }`}
    >
      {preview && (
        <PreviewPanel
          headline={preview.headline}
          gradient={preview.gradient}
          glow={preview.glow}
          aspect={preview.aspect}
        />
      )}

      <div className="px-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span
            className="text-[10px] tracking-wider uppercase font-semibold"
            style={{ color: "var(--accent)" }}
          >
            {tag}
          </span>
          {featured && (
            <span className="text-[10px] text-white bg-white/10 border border-white/20 rounded-full px-2 py-0.5 tracking-wide uppercase flex-shrink-0">
              Featured
            </span>
          )}
        </div>

        <h3
          className={`font-bold text-white mb-4 transition-colors duration-300 ${
            featured ? "text-3xl" : "text-2xl"
          }`}
        >
          {title}
        </h3>

        {description && (
          <p className="text-[#999999] text-sm leading-relaxed mb-4">
            {description}
          </p>
        )}
        {highlights && (
          <ul className="space-y-2 mb-5">
            {highlights.map((h) => (
              <li
                key={h}
                className="text-[#bbb] text-xs leading-relaxed flex gap-2"
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "var(--accent)" }}
                />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-5">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-3 py-1"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-4 py-2 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <SiGithub size={14} />
              Code
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#ccc] bg-[#222] border border-[#333] rounded-full px-4 py-2 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              Live
              <CornerArrow className="w-3 h-3" />
            </a>
          )}
          {!github && !live && (
            <span className="flex items-center gap-2 text-xs text-[#666] border border-[#333] rounded-full px-4 py-2">
              Private repo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function WorksPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">

      {/* ================= ROW 1: SUMMARY CARD + HEADING (About pattern) ================= */}
      <div className="flex flex-col lg:flex-row gap-6 mt-4 mb-10">
        {/* Small summary card - top-left, mirrors About's photo card.
            Terminal style in the site's original theme. */}
        <div className="bg-[#1a1a1a] rounded-3xl p-[22px] border border-[#2a2a2a] hover:border-gray-500 hover:-translate-y-1 transition-all duration-500 w-full lg:w-[35%] flex flex-col justify-center group">
          <p className="font-mono text-xs text-[#999999]">
            <span className="text-[#4567ff] font-bold">&lt;&gt;</span>{" "}
            <span className="text-white">amit@works</span> $ ls projects | wc -l
          </p>
          <div className="flex items-baseline gap-3 mt-2.5">
            <span className="text-[56px] leading-none font-black text-white">
              {projects.length}
            </span>
            <span className="text-[#999999] text-[11px] font-semibold tracking-[3px] uppercase">
              Projects
            </span>
          </div>
          <div className="font-mono text-xs text-[#999999] leading-[1.9] mt-3">
            <p>&gt; {projects.filter((p) => p.live).length} deployed live</p>
            <p>
              &gt; 1 real client <span className="text-[#4567ff]">(WTF)</span>
            </p>
          </div>
        </div>

        {/* Heading + Intro Card */}
        <div className="flex flex-col gap-6 w-full lg:w-[65%]">
          <h1 className="flex items-center justify-center gap-4 text-4xl md:text-6xl font-bold text-white text-center">
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
            SELECTED WORKS
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
          </h1>

          <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500 flex-1">
            <BracketMark className="w-6 h-6 text-[#4567ff] mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Built, shipped, learning
            </h2>
            <p className="text-[#999999] text-base leading-relaxed max-w-xl">
              A mix of shipped products, an ongoing internship project, and a
              few things I built purely to learn something new.
            </p>
          </div>
        </div>
      </div>

      {/* ================= MASONRY GRID ================= */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
