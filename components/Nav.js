"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#intro", label: "Studio" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#work", label: "Work" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const track = document.querySelector(".track");
    const onScroll = () => setScrolled((track?.scrollLeft || 0) > 24);
    onScroll();
    track?.addEventListener("scroll", onScroll, { passive: true });
    return () => track?.removeEventListener("scroll", onScroll);
  }, []);

  // smooth horizontal jump to a panel
  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    if (href !== "#home") history.replaceState(null, "", href);
    else history.replaceState(null, "", location.pathname);
  };

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav__inner">
        <a className="brand" href="#home" onClick={(e) => go(e, "#home")}>
          <svg className="brand__mark" viewBox="0 0 100 100" aria-hidden="true">
            <rect
              x="8"
              y="8"
              width="84"
              height="84"
              rx="26"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="4"
            />
            <rect
              x="18"
              y="18"
              width="64"
              height="64"
              rx="18"
              fill="none"
              stroke="var(--steel)"
              strokeWidth="2"
            />
          </svg>
          <span>
            EBE
            <small>Elegant Built Environment</small>
          </span>
        </a>

        <div className={`nav__links ${open ? "open" : ""}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}
            </a>
          ))}
          <a
            className="btn nav__cta"
            href="#contact"
            onClick={(e) => go(e, "#contact")}
          >
            Enquire
          </a>
        </div>

        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>
    </nav>
  );
}
