"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";

const LOGO_SRC = "/ebe-logo-lg.png";
const LOGO_SIZE = 820;

// Each window reveals pixels from the original logo, including the diagonal cuts.
const LETTERS = [
  { id: "left", x: 110, shift: 223, delay: "1.55s" },
  { id: "middle", x: 333, shift: 0, delay: "1.67s" },
  { id: "right", x: 555, shift: -222, delay: "1.79s" },
];

function LogoReveal({ drawingRef, ripplesRef }) {
  return (
    <svg className="hero__art" viewBox="0 0 820 820" aria-hidden="true" focusable="false">
      <defs>
        <image id="ebe-logo-artwork" href={LOGO_SRC} width={LOGO_SIZE} height={LOGO_SIZE} />
        <clipPath id="ebe-frame-window">
          <path d="M0 0H820V820H0Z M110 310H724V510H110Z" clipRule="evenodd" />
        </clipPath>
        {LETTERS.map(({ id, x, delay }) => (
          <clipPath id={`ebe-letter-${id}`} key={id}>
            <rect
              className="hero__letter-window"
              x={x}
              y={310}
              width={169}
              height={200}
              style={{ "--letter-reveal-delay": delay }}
            />
          </clipPath>
        ))}
      </defs>
      <g className="hero__drawing" ref={drawingRef}>
        <use className="hero__frame" href="#ebe-logo-artwork" clipPath="url(#ebe-frame-window)" />
        {LETTERS.map(({ id, shift }) => (
          <g
            className={`hero__letter hero__letter--${id}`}
            key={id}
            style={{ "--letter-shift": `${shift}px` }}
          >
            <use href="#ebe-logo-artwork" clipPath={`url(#ebe-letter-${id})`} />
          </g>
        ))}
      </g>
      <g className="hero__ripples" ref={ripplesRef}>
        <use href="#ebe-logo-artwork" clipPath="url(#ebe-frame-window)" />
        <use href="#ebe-logo-artwork" clipPath="url(#ebe-frame-window)" />
        <use href="#ebe-logo-artwork" clipPath="url(#ebe-frame-window)" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const logoRef = useRef(null);
  const drawingRef = useRef(null);
  const ripplesRef = useRef(null);
  const veilRef = useRef(null);
  const transitionRef = useRef(null);
  const enteringRef = useRef(false);
  const router = useRouter();

  const enter = useCallback(() => {
    if (enteringRef.current) return;
    enteringRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/home");
      return;
    }

    transitionRef.current = gsap.timeline({ onComplete: () => router.push("/home") })
      .to([logoRef.current, drawingRef.current], { opacity: 0, duration: 0.3, ease: "power1.out" }, 0)
      .fromTo(
        ripplesRef.current.children,
        { svgOrigin: "410 410", scale: 1, opacity: 0.75 },
        { scale: 2.45, opacity: 0, duration: 1, stagger: 0.14, ease: "power2.out" },
        0,
      )
      .to(veilRef.current, { autoAlpha: 1, duration: 0.4, ease: "power2.inOut" }, 0.88)
      .timeScale(0.6);
  }, [router]);

  useEffect(() => {
    router.prefetch("/home");
  }, [router]);

  useEffect(() => {
    let touchStartX = null;

    const onWheel = (event) => {
      if (event.deltaY > 14 || event.deltaX > 14) enter();
    };
    const onKey = (event) => {
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(event.key)) enter();
    };
    const onTouchStart = (event) => {
      touchStartX = event.touches[0]?.clientX ?? null;
    };
    const onTouchEnd = (event) => {
      const touchEndX = event.changedTouches[0]?.clientX;
      if (touchStartX !== null && touchEndX !== undefined && touchStartX - touchEndX > 40) {
        enter();
      }
      touchStartX = null;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [enter]);

  useEffect(() => () => transitionRef.current?.kill(), []);

  return (
    <header className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__glow" />

      <button type="button" className="hero__stage" onClick={enter} aria-label="Enter the EBE site">
        <span className="hero__mark">
          <LogoReveal drawingRef={drawingRef} ripplesRef={ripplesRef} />
          <Image
            ref={logoRef}
            className="hero__logo"
            src={LOGO_SRC}
            width={LOGO_SIZE}
            height={LOGO_SIZE}
            alt="EBE — Elegant Built Environment"
            preload
          />
        </span>
      </button>

      <div className="enter-veil" id="enterVeil" ref={veilRef} />
    </header>
  );
}
