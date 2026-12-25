"use client";

import { useState } from "react";
import { projects } from "../data/projects";

// Stacked mini live screenshots for the home Showcase/Projects card:
// SplitSync behind-left, WTF front-right, slightly rotated like photos
// on a desk. Same Microlink screenshot format as the Works page cards,
// so the previews stay current as the project UIs change. If a
// screenshot fails to load it hides itself; if both fail, the original
// blank placeholder panel shows instead.
function screenshotSrc(liveUrl) {
  return `https://api.microlink.io?url=${encodeURIComponent(
    liveUrl
  )}&screenshot=true&meta=false&embed=screenshot.url`;
}

export default function ShowcaseStack() {
  const [failed, setFailed] = useState({});
  const wtf = projects.find((p) => p.title.startsWith("WTF"));
  const splitSync = projects.find((p) => p.title === "SplitSync");

  const shots = [
    splitSync?.live && {
      key: "splitsync",
      src: screenshotSrc(splitSync.live),
      alt: "SplitSync live preview",
      className:
        "left-0 top-3.5 w-[62%] h-[120px] -rotate-4 group-hover:-rotate-2",
    },
    wtf?.live && {
      key: "wtf",
      src: screenshotSrc(wtf.live),
      alt: "WTF — Wow Tasty Food live preview",
      className:
        "right-0 top-0 w-[62%] h-[130px] rotate-3 group-hover:rotate-1",
    },
  ].filter(Boolean);

  const visible = shots.filter((s) => !failed[s.key]);

  if (visible.length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center mb-6 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-32 h-20 bg-[#2a2a2a] rounded-md border border-[#333] transition-transform duration-300 group-hover:scale-105"></div>
      </div>
    );
  }

  return (
    <div className="relative flex-grow mb-6 min-h-[150px]" aria-hidden="true">
      {visible.map((shot) => (
        /* Remote screenshot (Microlink) - plain img so the browser
           lazy-loads it directly, same as ProjectPreview. */
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={shot.key}
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          onError={() =>
            setFailed((prev) => ({ ...prev, [shot.key]: true }))
          }
          className={`absolute object-cover object-top rounded-2xl border border-[#333] shadow-lg shadow-black/40 transition-transform duration-500 group-hover:scale-[1.03] ${shot.className}`}
        />
      ))}
    </div>
  );
}
