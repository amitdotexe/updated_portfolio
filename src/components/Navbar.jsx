"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { name: "GitHub", href: "https://github.com/amitdotexe", icon: SiGithub },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/amit-mallick-269011386/",
    icon: FaLinkedin,
  },
  { name: "X", href: "https://x.com/amitmallick837", icon: SiX },
];

function Logo() {
  return (
      <svg
        viewBox="0 0 260 100"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-10 text-white transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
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
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the mobile drawer on route change, Escape, and lock body scroll
  useEffect(() => setDrawerOpen(false), [pathname]);
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <nav className="flex items-center justify-between py-8 px-4 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          {/* Hamburger - small screens only, opens the left aside */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden w-11 h-11 rounded-full bg-[#212121] border border-[#2a2a2a] text-white flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <span className="w-5 h-0.5 bg-white rounded-full" />
            <span className="w-5 h-0.5 bg-white rounded-full" />
            <span className="w-3.5 h-0.5 bg-white rounded-full self-start ml-3" />
          </button>

          {/* Logo - signature mark, tilts and scales in on hover */}
          <Link href="/" className="group inline-block" aria-label="Amit Mallick - home">
            <span className="block transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
              <Logo />
            </span>
          </Link>
        </div>

        {/* Navigation Links - desktop, active tab stays underlined + white */}
        <ul className="hidden md:flex space-x-12 text-[#999999] font-medium">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link href={href} className="group relative inline-block py-1">
                  <span
                    className={`transition-colors duration-300 group-hover:text-white ${
                      isActive ? "text-white" : ""
                    }`}
                  >
                    {label}
                  </span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-white transition-all duration-300 group-hover:w-full ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Action Button - lift + arrow nudge */}
        <Link
          href="/contact"
          className="group/btn bg-[#212121] hover:bg-white hover:text-black hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-300 text-white px-5 md:px-8 py-3 rounded-full font-medium text-sm flex items-center gap-2"
        >
          Let's talk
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
        </Link>
      </nav>

      {/* ================= MOBILE LEFT ASIDE ================= */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 md:hidden ${drawerOpen ? "" : "pointer-events-none"}`}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={drawerOpen ? 0 : -1}
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer panel sliding in from the left */}
        <aside
          id="mobile-nav-drawer"
          aria-label="Site navigation"
          className={`absolute left-0 top-0 h-full w-72 max-w-[85vw] bg-[#161616] border-r border-[#2a2a2a] p-6 flex flex-col transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <Logo />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              tabIndex={drawerOpen ? 0 : -1}
              className="w-10 h-10 rounded-full bg-[#212121] border border-[#2a2a2a] text-white text-lg leading-none active:scale-95 transition-transform"
            >
              &times;
            </button>
          </div>

          <ul className="flex flex-col gap-2">
            {navLinks.map(({ href, label }, i) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                    tabIndex={drawerOpen ? 0 : -1}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#222] text-white border border-[#333]"
                        : "text-[#999999] hover:text-white hover:bg-[#1e1e1e] border border-transparent"
                    }`}
                  >
                    <span className="text-[10px] tracking-widest text-[#666]">
                      0{i + 1}
                    </span>
                    {label}
                    {isActive && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-[#4567ff]" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto">
            <p className="text-[#999999] text-[10px] tracking-wider uppercase mb-3">
              Find me elsewhere
            </p>
            <div className="flex gap-3">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  tabIndex={drawerOpen ? 0 : -1}
                  className="w-11 h-11 rounded-full bg-[#212121] border border-[#2a2a2a] text-white flex items-center justify-center active:scale-95 transition-transform"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-[#666] text-xs mt-6">
              Amit Mallick · NIT Jalandhar
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
