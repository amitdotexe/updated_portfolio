"use client";

import { useState } from "react";

// Project card preview: live screenshot of the deployed site when available,
// falling back to the original gradient headline panel if the screenshot
// fails to load (or the project has no image at all).
export default function ProjectPreview({
  headline,
  gradient,
  glow,
  aspect,
  imageSrc,
  imageAlt,
  isLive,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = imageSrc && !imageFailed;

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

      {showImage ? (
        <>
          {/* Remote screenshot (Microlink / GitHub OG) - plain img so the
              browser lazy-loads it directly without the image optimizer
              having to wait on screenshot generation. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-3 left-3 z-10 flex gap-2">
            <span className="text-[9px] text-white bg-black/40 border border-white/20 rounded-full px-3 py-1 backdrop-blur-sm">
              Web App
            </span>
            <span className="text-[9px] text-black bg-white rounded-full px-3 py-1 font-medium">
              {isLive ? "Live" : "GitHub"}
            </span>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-col items-center gap-3">
          <h4 className="text-white font-bold text-lg md:text-xl leading-snug max-w-[220px]">
            {headline}
          </h4>
          <div className="flex gap-2 mt-1">
            <span className="text-[9px] text-white bg-white/10 border border-white/20 rounded-full px-3 py-1 backdrop-blur-sm">
              Web App
            </span>
            <span className="text-[9px] text-black bg-white rounded-full px-3 py-1 font-medium">
              {isLive ? "Live" : "GitHub"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
