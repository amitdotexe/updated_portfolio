"use client";

import { useState } from "react";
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

function ArrowIcon({ className = "w-4 h-4" }) {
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
        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

const initialForm = { name: "", email: "", message: "" };

// Real profiles, with brand-accurate icon + hover color for each
const socials = [
  {
    name: "GitHub",
    handle: "@amitdotexe",
    note: "Code, projects & contributions",
    href: "https://github.com/amitdotexe",
    icon: SiGithub,
    color: "#ffffff",
  },
  {
    name: "LinkedIn",
    handle: "Amit Mallick",
    note: "Professional profile & updates",
    href: "https://www.linkedin.com/in/amit-mallick-269011386/",
    icon: FaLinkedin,
    color: "#0A66C2",
  },
  {
    name: "X",
    handle: "@amitmallick837",
    note: "Short updates & dev thoughts",
    href: "https://x.com/amitmallick837",
    icon: SiX,
    color: "#ffffff",
  },
  // TODO(Amit): add Fiverr profile here once the real profile URL is known.
  // The old entry linked to the fiverr.com homepage, which helps nobody.
];

const MESSAGE_MAX = 1000;

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Please enter a valid email so I can reply.";
  if (form.message.trim().length < 10)
    errors.message = "Tell me a little more (at least 10 characters).";
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(validate({ ...form, [name]: value }));
    }
    if (status === "success" || status === "error") setStatus("idle");
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
    setErrors(validate(form));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(validationErrors).length > 0) return;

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
        setTouched({});
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = (field) =>
    `w-full bg-[#222] border rounded-2xl px-4 py-3 text-white placeholder-[#666] outline-none transition-colors duration-300 focus:border-[#4567ff] focus:ring-2 focus:ring-[#4567ff]/30 ${
      touched[field] && errors[field] ? "border-red-400/60" : "border-[#333]"
    }`;

  const fieldError = (field) =>
    touched[field] && errors[field] ? (
      <p id={`${field}-error`} role="alert" className="text-red-400 text-xs">
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">

      {/* ================= ROW 1: BEFORE-YOU-WRITE CARD + HEADING (About pattern) ================= */}
      <div className="flex flex-col lg:flex-row gap-6 mt-4 mb-6">
        {/* Small card - top-left, mirrors About's photo card */}
        <div className="w-full lg:w-[35%] flex">
          {/* What helps me reply faster */}
          <div className="bg-[#1a1a1a] rounded-3xl p-8 border w-full border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
            <span className="text-[#999999] text-[10px] tracking-wider uppercase block mb-2">
              Before you write
            </span>
            <h2 className="text-xl font-bold text-white mb-5">
              A good first message
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-[#999999] leading-relaxed">
              {[
                "What you're building, in 2-3 lines",
                "Rough timeline, if you have one",
                "Links to anything relevant (site, repo, brief)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#222] border border-[#333] flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-3 h-3 text-[#4567ff]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="border-t border-[#2a2a2a] mt-6 pt-5 flex flex-col gap-1 text-sm">
              <span className="text-[#999999] text-[10px] tracking-wider uppercase">
                Based in
              </span>
              <span className="text-white font-medium">
                Jalandhar, India · NIT Jalandhar
              </span>
              <span className="text-[#999999]">
                Working with people anywhere, remotely.
              </span>
            </div>
          </div>
        </div>

        {/* Heading + Intro Card */}
        <div className="flex flex-col gap-6 w-full lg:w-[65%]">
          <h1 className="flex items-center justify-center gap-4 text-4xl md:text-6xl font-bold text-white text-center">
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
            LET'S TALK
            <BracketMark className="w-8 h-8 md:w-10 md:h-10 text-[#4567ff] flex-shrink-0" />
          </h1>

          <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500 flex-1">
            <BracketMark className="w-6 h-6 text-[#4567ff] mb-6" />
            <span className="text-[#999999] text-[10px] tracking-[0.3em] uppercase block mb-2">
              Contact
            </span>
            <h2 className="text-3xl font-bold text-white mb-4">
              Have a project in mind?
            </h2>
            <p className="text-[#999999] text-base leading-relaxed max-w-xl">
              A question about my work, or just want to say hi? Drop a
              message below — I usually reply within a couple of days.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* ================= INFO COLUMN ================= */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Social cards */}
          <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
            <span className="text-[#999999] text-[10px] tracking-wider uppercase block mb-2">
              Stay with me
            </span>
            <h2 className="text-xl font-bold text-white mb-5">
              Find me elsewhere
            </h2>
            <div className="flex flex-col gap-3">
              {socials.map(({ name, handle, note, href, icon: Icon, color }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ "--accent": color }}
                  className="group/social flex items-center gap-4 bg-[#222] border border-[#333] rounded-2xl px-4 py-3.5 hover:border-[color:var(--accent)]/60 hover:bg-[#262626] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="w-11 h-11 rounded-full bg-[#1a1a1a] border border-[#444] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover/social:scale-110 group-hover/social:rotate-6">
                    <Icon size={19} color={color} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-white text-sm font-medium truncate">
                      {name} <span className="text-[#999999] font-normal">· {handle}</span>
                    </span>
                    <span className="block text-[#999999] text-xs truncate">
                      {note}
                    </span>
                  </span>
                  <ArrowIcon className="w-4 h-4 ml-auto text-[#666] transition-all duration-300 group-hover/social:text-white group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================= FORM CARD ================= */}
        <div className="lg:col-span-3 bg-[#1a1a1a] rounded-3xl p-8 md:p-10 border border-[#2a2a2a] hover:border-gray-500 transition-colors duration-500">
          <span className="text-[#999999] text-[10px] tracking-wider uppercase block mb-2">
            Send a message
          </span>
          <h2 className="text-2xl font-bold text-white mb-8">
            Tell me about it
          </h2>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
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
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? "name-error" : undefined}
                  placeholder="Your name"
                  className={fieldClass("name")}
                />
                {fieldError("name")}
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
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                  placeholder="you@example.com"
                  className={fieldClass("email")}
                />
                {fieldError("email")}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="message"
                  className="text-[#999999] text-[10px] tracking-wider uppercase"
                >
                  Message
                </label>
                <span className="text-[#666] text-[10px] tabular-nums">
                  {form.message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                required
                rows={7}
                maxLength={MESSAGE_MAX}
                value={form.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? "message-error" : undefined}
                placeholder="Tell me a bit about what you have in mind..."
                className={`${fieldClass("message")} resize-none`}
              />
              {fieldError("message")}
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

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "loading"}
                className="group/btn bg-[#212121] hover:bg-white hover:text-black hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-300 text-white px-8 py-3 rounded-full font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#212121] disabled:hover:text-white disabled:hover:translate-y-0"
              >
                {status === "loading" ? "Sending..." : "Send message"}
                <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
              <span className="text-[#666] text-xs">
                No spam, no newsletters — just a reply from me.
              </span>
            </div>

            <div aria-live="polite">
              {status === "success" && (
                <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 rounded-2xl px-4 py-3">
                  <CheckIcon className="w-4 h-4 flex-shrink-0" />
                  Message sent - thanks for reaching out, I'll reply soon.
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-2xl px-4 py-3">
                  <AlertIcon className="w-4 h-4 flex-shrink-0" />
                  Something went wrong - please try again in a moment, or
                  reach me on LinkedIn.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
