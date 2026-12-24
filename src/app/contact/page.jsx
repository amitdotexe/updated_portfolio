"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

// Web3Forms access key - safe to expose client-side by design,
// restrict allowed domains in the Web3Forms dashboard if you want.
const WEB3FORMS_ACCESS_KEY = "72625146-e5be-4984-bed2-6cd0a55cd1b2";

// Same bracket mark used on About/Works - ties into "full-stack developer"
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

function CheckIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 12.75 6 6 9-13.5"
      />
    </svg>
  );
}

function AlertIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
      />
    </svg>
  );
}

const initialForm = { name: "", email: "", message: "" };

// Real profiles, with brand-accurate icon + hover color for each
const socials = [
  {
    name: "GitHub",
    href: "https://github.com/amitdotexe",
    icon: SiGithub,
    color: "#ffffff",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/amit-mallick-269011386/",
    icon: FaLinkedin,
    color: "#0A66C2",
  },
  {
    name: "X",
    href: "https://x.com/amitmallick837",
    icon: SiX,
    color: "#ffffff",
  },
  // TODO(Amit): add Fiverr profile here once the real profile URL is known.
  // The old entry linked to the fiverr.com homepage, which helps nobody.
];

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New message from ${form.name} via portfolio`,
          ...form,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <Navbar />

      <div className="max-w-3xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col items-center text-center gap-4 mt-4 mb-10">
          <h1 className="flex items-center justify-center gap-4 text-4xl md:text-6xl font-bold text-white">
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
            LET'S TALK
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
          </h1>
          <p className="text-[#999999] text-sm max-w-md">
            Have a project in mind or just want to say hi? Drop a message below
            and I'll get back to you.
          </p>
        </div>

        {/* ================= FORM CARD ================= */}
        <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-10 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-[#999999] text-[10px] tracking-wider uppercase"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-[#222] border border-[#333] rounded-2xl px-4 py-3 text-white placeholder-[#666] outline-none focus:border-[#4567ff] transition-colors duration-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-[#999999] text-[10px] tracking-wider uppercase"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="bg-[#222] border border-[#333] rounded-2xl px-4 py-3 text-white placeholder-[#666] outline-none focus:border-[#4567ff] transition-colors duration-300"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-[#999999] text-[10px] tracking-wider uppercase"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you have in mind..."
                className="bg-[#222] border border-[#333] rounded-2xl px-4 py-3 text-white placeholder-[#666] outline-none focus:border-[#4567ff] transition-colors duration-300 resize-none"
              />
            </div>

            {/* Honeypot field - Web3Forms spam protection, hidden from real users */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="group/btn self-start bg-[#212121] hover:bg-white hover:text-black hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-300 text-white px-8 py-3 rounded-full font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#212121] disabled:hover:text-white disabled:hover:translate-y-0"
            >
              {status === "loading" ? "Sending..." : "Send message"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 rounded-2xl px-4 py-3">
                <CheckIcon className="w-4 h-4 flex-shrink-0" />
                Message sent - thanks for reaching out, I'll reply soon.
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-2xl px-4 py-3">
                <AlertIcon className="w-4 h-4 flex-shrink-0" />
                Something went wrong - please try again in a moment.
              </div>
            )}
          </form>
        </div>

        {/* ================= STAY WITH ME ================= */}
        <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-10 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500 mt-6">
          <div className="text-center mb-8">
            <span className="text-[#999999] text-[10px] tracking-wider uppercase mb-1 block">
              Stay with me
            </span>
            <h3 className="text-2xl font-bold text-white">Find me elsewhere</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {socials.map(({ name, href, icon: Icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ "--accent": color }}
                className="group/social flex flex-col items-center gap-3 bg-[#222] border border-[#333] rounded-2xl p-6 hover:border-[color:var(--accent)]/60 hover:-translate-y-1 hover:bg-[#262626] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-[#1a1a1a] border border-[#444] flex items-center justify-center transition-all duration-300 group-hover/social:scale-110 group-hover/social:rotate-6">
                  <Icon
                    size={24}
                    color={color}
                    className="transition-transform duration-300"
                  />
                </div>
                <span className="text-white text-xs font-medium tracking-wide">
                  {name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
