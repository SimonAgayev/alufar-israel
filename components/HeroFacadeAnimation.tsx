"use client";

import { useEffect, useRef, useState } from "react";

export function HeroFacadeAnimation() {
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const followupVideoRef = useRef<HTMLVideoElement>(null);
  const followupStartedRef = useRef(false);
  const [showFollowup, setShowFollowup] = useState(false);

  useEffect(() => {
    const video = introVideoRef.current;

    if (!video) {
      return;
    }

    video.muted = true;
    video.currentTime = 0;
    followupVideoRef.current?.load();
    void video.play().catch(() => {
      // Autoplay can be blocked in rare browser modes, but muted video is allowed in normal site visits.
    });
  }, []);

  const playFollowup = () => {
    if (followupStartedRef.current) {
      return;
    }

    const video = followupVideoRef.current;

    if (!video) {
      return;
    }

    followupStartedRef.current = true;
    video.muted = true;
    video.currentTime = 0;
    void video.play().catch(() => {
      // Muted follow-up video should autoplay after the user has already loaded the page.
    });
    window.setTimeout(() => setShowFollowup(true), 80);
  };

  const prepareFollowup = () => {
    const intro = introVideoRef.current;

    if (!intro?.duration || followupStartedRef.current) {
      return;
    }

    if (intro.duration - intro.currentTime <= 0.9) {
      playFollowup();
    }
  };

  return (
    <div className="relative mx-auto aspect-video w-full max-w-[900px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_52%,rgba(201,164,106,0.16),transparent_34%),radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.84),transparent_28%)] blur-2xl" />
      <div className="absolute inset-[2%] overflow-hidden bg-white/35 shadow-[0_34px_90px_rgba(15,23,42,0.12)] ring-1 ring-white/70">
        <video
          ref={introVideoRef}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ease-out ${
            showFollowup ? "opacity-0" : "opacity-100"
          }`}
          src="/video/alufar-video.mp4"
          poster="/facade-light/frame-05.jpg"
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={prepareFollowup}
          onEnded={playFollowup}
          aria-label="ALUFAR facade assembly video"
        />
        <video
          ref={followupVideoRef}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ease-out ${
            showFollowup ? "opacity-100" : "opacity-0"
          }`}
          src="/video/facade-followup.mp4"
          muted
          loop
          playsInline
          preload="auto"
          aria-label="ALUFAR finished facade video"
        />
      </div>
    </div>
  );
}
