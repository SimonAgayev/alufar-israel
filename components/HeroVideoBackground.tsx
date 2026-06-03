"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = true;
    video.currentTime = 0;
    void video.play().catch(() => {});
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[2800ms] ease-out ${
          showLogo ? "opacity-0" : "opacity-100"
        }`}
        src="/video/hero-short.mov"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => setShowLogo(true)}
        onError={() => window.setTimeout(() => setShowLogo(true), 1200)}
        aria-label="ALUFAR facade assembly animation"
      />
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.18),transparent_38%),linear-gradient(180deg,rgba(245,242,236,0),rgba(245,242,236,0.24))] transition-opacity duration-[1600ms] ease-out ${
          showLogo ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_54%_44%,rgba(255,255,255,0.55),transparent_42%),linear-gradient(110deg,rgba(231,222,210,0.9),rgba(245,242,236,0.98)_48%,rgba(221,211,198,0.94))] transition-all duration-[3600ms] ease-out ${
          showLogo ? "scale-100 opacity-100" : "scale-[1.035] opacity-0"
        }`}
        aria-label="ALUFAR מערכות אלומיניום מתקדמות"
      >
        <img
          src="/brand/alufar-logo-main.png"
          alt="ALUFAR מערכות אלומיניום מתקדמות"
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center"
        />
      </div>
    </div>
  );
}
