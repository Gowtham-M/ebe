"use client";

import { useEffect, useState } from "react";

/* Standard top navigation bar for the video home + inner pages.
   On the horizontal home it scroll-spies the current panel; on static
   pages (privacy) it falls back to the `active` prop. */
const LINKS = [
  { href: "/home#home", label: "Home" },
  { href: "/home#intro", label: "Studio" },
  { href: "/home#services", label: "Services" },
  { href: "/home#work", label: "Work" },
  { href: "/home#contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

const hashOf = (href) => (href.includes("#") ? "#" + href.split("#")[1] : null);

export default function TopNav({ active }) {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(null);

  useEffect(() => {
    const track = document.querySelector(".track");
    if (!track) return; // not the horizontal page → use the `active` prop

    const targets = LINKS.map((l) => hashOf(l.href))
      .filter(Boolean)
      .map((h) => ({ h, el: document.querySelector(h) }))
      .filter((t) => t.el);

    const onScroll = () => {
      const threshold = window.innerWidth * 0.34;
      let current = targets[0]?.h || "#home";
      for (const t of targets) {
        if (t.el.getBoundingClientRect().left - threshold <= 1) current = t.h;
      }
      setActiveHash(current);
    };

    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isActive = (l) => {
    const h = hashOf(l.href);
    if (activeHash) return h === activeHash;
    return l.label === active;
  };

  return (
    <nav className="topnav">
      <div className="container topnav__inner">
        <a className="brand" href="/home#home" aria-label="EBE — Elegant Built Environment">
          {/* the exact uploaded logo asset, scaled down */}
          <img
            className="brand__logo"
            src="/ebe-logo-160.png"
            alt="EBE — Elegant Built Environment"
            width="46"
            height="46"
          />
          <small className="brand__sub">Elegant Built Environment</small>
        </a>

        <div className={`topnav__links ${open ? "open" : ""}`}>
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={isActive(l) ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a className="btn btn--solid topnav__cta" href="/home#contact" onClick={() => setOpen(false)}>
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
