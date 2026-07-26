"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between py-8 px-4 max-w-6xl mx-auto w-full">
      {/* Logo - signature mark, tilts and scales in on hover */}
      <Link href="/" className="group inline-block">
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
      </Link>

      {/* Navigation Links - active tab stays underlined + white */}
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
        className="group/btn bg-[#212121] hover:bg-white hover:text-black hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-300 text-white px-8 py-3 rounded-full font-medium text-sm flex items-center gap-2"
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
  );
}
