"use client";

import { useEffect, useRef } from "react";

/* Turns the page into a horizontal track:
   - vertical mouse-wheel scrolls sideways (trackpad horizontal passes through)
   - Arrow/Page/Home/End keys move between panels
   - a thin progress bar at the bottom shows how far along you are
   Children are the panels (sections), laid left → right. */
export default function HScroll({ children }) {
  const ref = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e) => {
      if (e.ctrlKey) return; // pinch-zoom
      // move the track with whichever axis the user scrolled (vertical OR horizontal)
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;
      el.scrollLeft += delta;
      e.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });

    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const step = el.clientWidth * 0.9;
      const map = {
        ArrowRight: step,
        PageDown: step,
        " ": step,
        ArrowLeft: -step,
        PageUp: -step,
      };
      if (e.key in map) {
        el.scrollBy({ left: map[e.key], behavior: "smooth" });
        e.preventDefault();
      } else if (e.key === "Home") {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else if (e.key === "End") {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);

    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // allow deep-links / nav clicks to land horizontally
    const onHash = (smooth = true) => {
      if (!location.hash) return;
      const target = document.querySelector(location.hash);
      target?.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        inline: "start",
        block: "nearest",
      });
    };
    const hashHandler = () => onHash(true);
    window.addEventListener("hashchange", hashHandler);

    // arriving with a hash (e.g. from the video home's nav) → jump there
    if (location.hash) {
      requestAnimationFrame(() => onHash(false));
    }

    return () => {
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", hashHandler);
    };
  }, []);

  return (
    <>
      <main className="track" ref={ref}>
        {children}
      </main>
      <div className="hprogress" aria-hidden="true">
        <div className="hprogress__bar" ref={barRef} />
      </div>
    </>
  );
}
