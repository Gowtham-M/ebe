"use client";

import { useEffect, useRef, useState } from "react";

/* Full-screen cinematic home — the FIRST panel of the /home horizontal track.
   Drop your real footage at  public/videos/home-bg.mp4  (+ optional
   home-bg.webm and a home-poster.jpg). Until then, an animated
   architectural "blueprint" background stands in so the page looks complete. */
export default function VideoHome() {
  const [ready, setReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // fade in from black on mount (seamless hand-off from the logo transition)
    const t = requestAnimationFrame(() => setReady(true));
    // best-effort autoplay (muted autoplay is allowed by browsers)
    videoRef.current?.play?.().catch(() => {});
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <div className={`vhome ${ready ? "ready" : ""}`} id="home">
      {/* Animated fallback (architectural grid) — always present, behind video */}
      <div className="vhome__fallback" aria-hidden="true">
        <div className="vhome__grid" />
        <div className="vhome__drift" />
      </div>

      {/* Background video — shows on top of the fallback once the file exists */}
      <video
        ref={videoRef}
        className="vhome__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/home-poster.jpg"
      >
        <source src="/videos/home-bg.webm" type="video/webm" />
        <source src="/videos/home-bg.mp4" type="video/mp4" />
      </video>

      <div className="vhome__scrim" aria-hidden="true" />

      <main className="vhome__content">
        <span className="eyebrow">Elegant Built Environment</span>
        <h1 className="vhome__title">
          Design that makes the <em>build</em> unforgettable.
        </h1>
        <p className="vhome__sub">
          Brand strategy, identity and cinematic 3D visualization for real
          estate builders — the creative brain behind the places people choose
          to live and work.
        </p>
        <div className="vhome__actions">
          <a className="btn btn--solid" href="#services">
            Explore the studio <span className="arr">→</span>
          </a>
          <a className="btn" href="#contact">
            Start a project
          </a>
        </div>
      </main>

      <a className="vhome__back" href="/">
        ← Back to intro
      </a>

      {/* black veil that lifts on load */}
      <div className="vhome__veil" aria-hidden="true" />
    </div>
  );
}
