"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

/* Three vertical "spine" lines used only for the intro motion (one line flies
   in → splits into three), then the animation cross-fades into the REAL logo
   image so the resting logo is exactly the uploaded asset. */
const SPINES = [
  { fx: 320, d: "M320 400 L320 600" },
  { fx: 500, d: "M500 400 L500 600" },
  { fx: 680, d: "M680 400 L680 600" },
];
const SPLIT_CENTER = 500;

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
  const logoRef = useRef(null);
  const veilRef = useRef(null);
  const router = useRouter();
  const enteringRef = useRef(false);

  // logo click / scroll → the box ripples outward like water → /home
  const enter = () => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      router.push("/home");
      return;
    }
    gsap.killTweensOf(".ripple");
    gsap.killTweensOf(logoRef.current);
    gsap.killTweensOf(stageInnerRef.current);

    const tl = gsap.timeline({ onComplete: () => router.push("/home") });
    tl.set(".ripple", { svgOrigin: "500 500", scale: 1, opacity: 0.55 })
      .to(".ripple", { scale: 2.7, opacity: 0, duration: 1.15, stagger: 0.14, ease: "power2.out" }, 0)
      .to(logoRef.current, { scale: 1.9, opacity: 0, duration: 1.0, ease: "power2.in" }, 0.1)
      .to(veilRef.current, { autoAlpha: 1, duration: 0.6 }, 0.7);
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

      rings.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(".ripple", { opacity: 0 });
      gsap.set(logoRef.current, { autoAlpha: 0, scale: 0.94 });

      if (reduce) {
        gsap.set(rings, { strokeDashoffset: 0 });
        gsap.set("#intro-anim", { autoAlpha: 0 });
        gsap.set(logoRef.current, { autoAlpha: 1, scale: 1 });
        svgRef.current?.pauseAnimations();
        return;
      }

      spines.forEach((el, i) => {
        gsap.set(el, { x: SPLIT_CENTER - SPINES[i].fx });
      });
      gsap.set("#spines", {
        svgOrigin: `${SPLIT_CENTER} 500`,
        scale: 3.0,
        autoAlpha: 0,
        filter: "blur(10px)",
      });

      const loops = [];
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      // 1 — the frame draws in
      tl.from("#rings", { rotate: -8, svgOrigin: "500 500", duration: 1.6, ease: "power3.out" }, 0)
        .to(".ring--outer", { strokeDashoffset: 0, duration: 1.2 }, 0)
        .to(".ring--mid", { strokeDashoffset: 0, duration: 1.05 }, 0.18)
        .to(".ring--inner", { strokeDashoffset: 0, duration: 0.95 }, 0.34);

      // 2 — one line comes in through the POV
      tl.to("#spines", { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.95, ease: "power3.out" }, 0.9);

      // 3 — it splits into three lines
      tl.to(spines, { x: 0, duration: 0.8, ease: "back.out(1.4)" }, 1.95);

      // 4 — the lines resolve into the EXACT logo (cross-fade)
      tl.to("#intro-anim", { autoAlpha: 0, duration: 0.7, ease: "power2.inOut" }, 2.75)
        .to(logoRef.current, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "power3.out" }, 2.85)
        .add(startRipples, 3.3);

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

      // freeze everything when off-screen / tab hidden
      let offscreen = false;
      let hidden = false;
      const svg = svgRef.current;
      const apply = () => {
        const run = !offscreen && !hidden;
        loops.forEach((l) => (run ? l.resume() : l.pause()));
        if (svg) run ? svg.unpauseAnimations() : svg.pauseAnimations();
      };
      const io = new IntersectionObserver(
        ([e]) => {
          offscreen = !e.isIntersecting;
          apply();
        },
        { threshold: 0.01 }
      );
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

      // mouse parallax (3D tilt of the whole mark)
      if (window.matchMedia("(pointer:fine)").matches && stageInnerRef.current) {
        const ry = gsap.quickTo(stageInnerRef.current, "rotationY", { duration: 0.7, ease: "power3" });
        const rx = gsap.quickTo(stageInnerRef.current, "rotationX", { duration: 0.7, ease: "power3" });
        const onMove = (e) => {
          const r = heroRef.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * 12);
          rx(-py * 9);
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
          <div
            ref={stageInnerRef}
            style={{
              transformStyle: "preserve-3d",
              width: "100%",
              height: "100%",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 1000 1000"
              aria-label="EBE — Elegant Built Environment"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
            >
              <filter id="water" x="-25%" y="-25%" width="150%" height="150%">
                <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="4" result="noise">
                  <animate attributeName="baseFrequency" dur="18s" values="0.006 0.009; 0.010 0.006; 0.006 0.009" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
              </filter>

              {/* intro-only animation: frame + three lines */}
              <g id="intro-anim">
                <g id="rings" filter="url(#water)">
                  <path className="ring ring--outer" d={FRAME_OUTER} />
                  <path className="ring ring--mid" d={FRAME_MID} />
                  <path className="ring ring--inner" d={FRAME_INNER} />
                </g>
                <g id="spines" stroke="#d4dad9" strokeWidth="18" strokeLinecap="round" fill="none">
                  {SPINES.map((s, i) => (
                    <path key={i} d={s.d} />
                  ))}
                </g>
              </g>

              {/* water ripples around the logo */}
              <g id="ripples">
                <path className="ripple" d={FRAME_MID} />
                <path className="ripple" d={FRAME_MID} />
                <path className="ripple" d={FRAME_MID} />
              </g>
            </svg>

            {/* the EXACT uploaded logo — the resting mark */}
            <img ref={logoRef} className="hero__logo" src="/ebe-logo-lg.png" alt="EBE — Elegant Built Environment" />
          </div>
        </div>
      </div>

      <div className="enter-veil" id="enterVeil" ref={veilRef} />
    </header>
  );
}
