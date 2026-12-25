"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function VideoHome() {
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    if (videoReady || showFallback) return;
    const video = videoRef.current;
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      setVideoReady(true);
      return;
    }
    // Keep the page accessible if playback is blocked or the video stalls.
    const fallback = window.setTimeout(() => setShowFallback(true), 3500);
    return () => window.clearTimeout(fallback);
  }, [videoReady, showFallback]);

  return (
    <>
      <div
        className={`vhome__veil${videoReady || showFallback ? " vhome__veil--revealed" : ""}`}
        aria-hidden="true"
      />
      <div className="vhome" id="home">
        <video
          ref={videoRef}
          className={`vhome__video${videoReady ? " vhome__video--ready" : ""}`}
          src="/videos/home-bg.mp4"
          width={1280}
          height={720}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setShowFallback(true)}
        />

        <div className="vhome__content">
          <h1 className="vhome__title">
            Elegant Built Environment
          </h1>
          <p className="vhome__sub">
            Built environment is shaped by interconnected decisions across land, planning, design, development, finance, construction, and long-term operations. Every choice throughout an asset&apos;s lifecycle influences its performance, value, and impact. By evaluating the broader context, interdependencies, and long-term consequences of critical decisions rather than isolated considerations and short-term interests, we transform a disciplined process into an enduring and elegant outcome.
          </p>
          <div className="vhome__actions">
            <Link className="btn btn--solid" href="/about">
              About <span className="arr">→</span>
            </Link>
            <Link className="btn" href="/contact">
              Start a project
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
