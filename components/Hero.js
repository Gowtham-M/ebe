"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

/* Sequence: frame draws → ONE line flies in → it duplicates into THREE lines →
   from each line the letter's arms/bowls unfurl outward like ribbons → E B E. */
const SPINES = [
  { fx: 220, d: "M220 350 L220 650" }, // E
  { fx: 440, d: "M440 350 L440 650" }, // B
  { fx: 660, d: "M660 350 L660 650" }, // E
];
const SPLIT_CENTER = 440;

/* Arms/bowls start AT the spine so the stroke-draw unfurls outward (ribbon). */
const ARMS = [
  // E
  "M220 350 L372 350",
  "M220 500 L356 500",
  "M220 650 L372 650",
  // B
  "M440 350 L528 350 Q578 350 578 425 Q578 500 528 500 L440 500",
  "M440 500 L548 500 Q600 500 600 575 Q600 650 548 650 L440 650",
  // E
  "M660 350 L812 350",
  "M660 500 L796 500",
  "M660 650 L812 650",
];

const ALL_GLYPHS = [...SPINES.map((s) => s.d), ...ARMS];

/* The diagonal "/" slice through each spine, just above the middle arm (one per letter). */
const CUTS = [
  { cx: 220, cy: 480 }, // E
  { cx: 440, cy: 480 }, // B
  { cx: 660, cy: 480 }, // E
];

function roundedRect(x, y, w, h, r) {
  return (
    `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} ` +
    `V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} ` +
    `H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} ` +
    `V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`
  );
}
const FRAME_OUTER = roundedRect(70, 70, 860, 860, 205);
const FRAME_MID = roundedRect(104, 104, 792, 792, 180);
const FRAME_INNER = roundedRect(140, 140, 720, 720, 158);

export default function Hero() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const stageInnerRef = useRef(null);
  const svgRef = useRef(null);
  const veilRef = useRef(null);
  const router = useRouter();
  const enteringRef = useRef(false);

  // logo click / scroll → the box ripples outward like water → /home
  const enter = () => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/home");
      return;
    }
    gsap.killTweensOf(".ripple");
    gsap.killTweensOf("#rings");
    gsap.killTweensOf("#glyphWrap");
    gsap.killTweensOf(".cut");
    gsap.killTweensOf(stageInnerRef.current);

    const tl = gsap.timeline({ onComplete: () => router.push("/home") });
    tl.set(".ripple", { svgOrigin: "500 500", scale: 1, opacity: 0.55 })
      .to(".ripple", { scale: 2.7, opacity: 0, duration: 1.15, stagger: 0.14, ease: "power2.out" }, 0)
      .to("#rings", { svgOrigin: "500 500", scale: 2.15, opacity: 0, duration: 1.0, ease: "power2.in" }, 0.08)
      .to("#glyphWrap", { svgOrigin: "500 500", scale: 1.12, opacity: 0, duration: 0.6, ease: "power2.in" }, 0.05)
      .to(veilRef.current, { autoAlpha: 1, duration: 0.6 }, 0.72);
  };

  // scroll-right / arrow / swipe also enters the site
  useEffect(() => {
    const onWheel = (e) => {
      if (e.deltaY > 14 || e.deltaX > 14) enter();
    };
    const onKey = (e) => {
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) enter();
    };
    let sx = 0;
    const onTS = (e) => {
      sx = e.touches[0]?.clientX ?? 0;
    };
    const onTE = (e) => {
      if (sx - (e.changedTouches[0]?.clientX ?? 0) > 40) enter();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTS, { passive: true });
    window.addEventListener("touchend", onTE, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTS);
      window.removeEventListener("touchend", onTE);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups = [];

    const ctx = gsap.context(() => {
      const rings = gsap.utils.toArray(".ring");
      const spines = gsap.utils.toArray("#spines path");
      const arms = gsap.utils.toArray("#arms path");

      [...rings, ...arms].forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set("#glyphShadow", { opacity: 0 });
      gsap.set(".ripple", { opacity: 0 });
      gsap.utils.toArray(".cut").forEach((el, i) =>
        gsap.set(el, { svgOrigin: `${CUTS[i].cx} ${CUTS[i].cy}`, scale: 0, opacity: 0 })
      );

      if (reduce) {
        gsap.set([...rings, ...arms], { strokeDashoffset: 0 });
        gsap.set("#spines", { autoAlpha: 1, scale: 1 });
        gsap.set(spines, { x: 0 });
        gsap.set("#glyphShadow", { opacity: 1 });
        gsap.utils.toArray(".cut").forEach((el, i) =>
          gsap.set(el, { svgOrigin: `${CUTS[i].cx} ${CUTS[i].cy}`, scale: 1, opacity: 1 })
        );
        svgRef.current?.pauseAnimations();
        return;
      }

      // stack spines at the centre (one line) + huge/blurred at the camera
      spines.forEach((el, i) => gsap.set(el, { x: SPLIT_CENTER - SPINES[i].fx }));
      gsap.set("#spines", { svgOrigin: `${SPLIT_CENTER} 500`, scale: 3.0, autoAlpha: 0, filter: "blur(10px)" });

      const loops = [];
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      // 1 — frame draws in
      tl.from("#rings", { rotate: -8, svgOrigin: "500 500", duration: 1.6, ease: "power3.out" }, 0)
        .to(".ring--outer", { strokeDashoffset: 0, duration: 1.2 }, 0)
        .to(".ring--mid", { strokeDashoffset: 0, duration: 1.05 }, 0.18)
        .to(".ring--inner", { strokeDashoffset: 0, duration: 0.95 }, 0.34);

      // 2 — one line comes in through the POV
      tl.to("#spines", { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.95, ease: "power3.out" }, 0.9);

      // 3 — it duplicates into three lines
      tl.to(spines, { x: 0, duration: 0.8, ease: "back.out(1.4)" }, 1.95);

      // 4 — the letters unfurl from each line like ribbons
      tl.to(arms, { strokeDashoffset: 0, duration: 1.0, stagger: 0.09, ease: "power2.out" }, 2.75)
        .to("#glyphShadow", { opacity: 1, duration: 0.9 }, 3.5)
        // 5 — once E B E are drawn, the chamfer cuts slice in
        .to(".cut", { scale: 1, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power2.out" }, 3.85)
        .add(startRipples, 3.6);

      loops.push(
        gsap.to(stageInnerRef.current, { y: -10, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1 })
      );

      function startRipples() {
        gsap.utils.toArray(".ripple").forEach((c, i) => {
          const t = gsap.timeline({ repeat: -1, delay: i * 1.3 });
          t.set(c, { svgOrigin: "500 500", scale: 1, opacity: 0 })
            .to(c, { opacity: 0.4, duration: 0.35 }, 0)
            .to(c, { scale: 1.16, opacity: 0, duration: 3.2, ease: "sine.out" }, 0);
          loops.push(t);
        });
      }

      // freeze when off-screen / tab hidden
      let offscreen = false;
      let hidden = false;
      const svg = svgRef.current;
      const apply = () => {
        const run = !offscreen && !hidden;
        loops.forEach((l) => (run ? l.resume() : l.pause()));
        if (svg) run ? svg.unpauseAnimations() : svg.pauseAnimations();
      };
      const io = new IntersectionObserver(([e]) => {
        offscreen = !e.isIntersecting;
        apply();
      }, { threshold: 0.01 });
      if (heroRef.current) io.observe(heroRef.current);
      const onVis = () => {
        hidden = document.hidden;
        apply();
      };
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
      });

      // mouse parallax (3D tilt)
      if (window.matchMedia("(pointer:fine)").matches && stageInnerRef.current) {
        const ry = gsap.quickTo(stageInnerRef.current, "rotationY", { duration: 0.7, ease: "power3" });
        const rx = gsap.quickTo(stageInnerRef.current, "rotationX", { duration: 0.7, ease: "power3" });
        const onMove = (e) => {
          const r = heroRef.current.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 11);
        };
        const onLeave = () => {
          ry(0);
          rx(0);
        };
        heroRef.current.addEventListener("pointermove", onMove);
        heroRef.current.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          heroRef.current?.removeEventListener("pointermove", onMove);
          heroRef.current?.removeEventListener("pointerleave", onLeave);
        });
      }
    }, rootRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <header className="hero" id="home" ref={heroRef}>
      <div className="hero__bg" />
      <div className="hero__glow" />

      <div ref={rootRef} style={{ display: "contents" }}>
        <div
          className="hero__stage"
          style={{ perspective: "1200px" }}
          onClick={enter}
          role="button"
          tabIndex={0}
          aria-label="Enter the EBE site"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              enter();
            }
          }}
        >
          <div ref={stageInnerRef} style={{ transformStyle: "preserve-3d", width: "100%", height: "100%" }}>
            <svg ref={svgRef} viewBox="0 0 1000 1000" aria-label="EBE — Elegant Built Environment">
              <defs>
                <linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="0" y1="340" x2="0" y2="660">
                  <stop offset="0" stopColor="#f1f4f3" />
                  <stop offset="0.4" stopColor="#c6d0d1" />
                  <stop offset="0.6" stopColor="#9aacb2" />
                  <stop offset="1" stopColor="#6b7d85" />
                </linearGradient>
                <filter id="softshadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.2" />
                </filter>
                <filter id="water" x="-25%" y="-25%" width="150%" height="150%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="4" result="noise">
                    <animate attributeName="baseFrequency" dur="18s" values="0.006 0.009; 0.010 0.006; 0.006 0.009" repeatCount="indefinite" />
                  </feTurbulence>
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                {/* diagonal cut carved out of the letters (and their shadow) */}
                <mask id="cutMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
                  <rect x="0" y="0" width="1000" height="1000" fill="#fff" />
                  {CUTS.map((c, i) => (
                    <g key={i} transform={`rotate(-45 ${c.cx} ${c.cy})`}>
                      <rect className="cut" x={c.cx - 15} y={c.cy - 3} width="30" height="6" fill="#000" />
                    </g>
                  ))}
                </mask>
              </defs>

              <g id="rings" filter="url(#water)">
                <path className="ring ring--outer" d={FRAME_OUTER} />
                <path className="ring ring--mid" d={FRAME_MID} />
                <path className="ring ring--inner" d={FRAME_INNER} />
              </g>

              <g id="ripples">
                <path className="ripple" d={FRAME_MID} />
                <path className="ripple" d={FRAME_MID} />
                <path className="ripple" d={FRAME_MID} />
              </g>

              {/* letters + their relief shadow, with the chamfer cuts masked out of both */}
              <g id="glyphWrap" mask="url(#cutMask)">
                {/* 3D relief shadow */}
                <g id="glyphShadow" transform="translate(7 10)" stroke="#04070a" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" fill="none" filter="url(#softshadow)">
                  {ALL_GLYPHS.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </g>

                {/* glyphs — spines fly in & split, arms unfurl like ribbons */}
                <g id="glyph" stroke="url(#metal)" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <g id="spines">
                    {SPINES.map((s, i) => (
                      <path key={i} d={s.d} />
                    ))}
                  </g>
                  <g id="arms">
                    {ARMS.map((d, i) => (
                      <path key={i} d={d} />
                    ))}
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div className="enter-veil" id="enterVeil" ref={veilRef} />
    </header>
  );
}
