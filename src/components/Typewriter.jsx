"use client";

import { useEffect, useState } from "react";

const ROLES = ["production web apps", "AI/ML systems", "for real clients"];

// Terminal typewriter line: <> I build <role>▌
// Types each role, pauses, deletes, moves to the next. With
// prefers-reduced-motion it renders the first role statically.
export default function Typewriter() {
  const [text, setText] = useState(ROLES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return; // keep static first role
    }

    let roleIndex = 0;
    let charIndex = ROLES[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      const role = ROLES[roleIndex];
      if (deleting) {
        charIndex -= 1;
        setText(role.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 32);
      } else {
        const next = ROLES[roleIndex];
        charIndex += 1;
        setText(next.slice(0, charIndex));
        if (charIndex === next.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 62);
      }
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p
      className="font-mono text-[13px] text-[#999999] mt-5"
      aria-label="I build production web apps, AI/ML systems, for real clients"
    >
      <span aria-hidden="true">
        <span className="text-[#4567ff] font-bold">&lt;&gt;</span> I build{" "}
        <span className="text-white">{text}</span>
        <span className="typewriter-cursor" />
      </span>
    </p>
  );
}
