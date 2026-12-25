"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function TopNav({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className={active === "Home" ? "topnav topnav--on-video" : "topnav"}>
      <div className="topnav__inner">
        <a className="brand" href="/" aria-label="EBE — logo landing page">
          {/* the exact uploaded logo asset, scaled down */}
          <img
            className="brand__logo"
            src="/ebe-logo-160.png"
            alt="EBE — Elegant Built Environment"
            width="160"
            height="160"
          />
          <span className="brand__wordmark">
            <span>Elegant</span>
            <span>Built</span>
            <span>Environment</span>
          </span>
        </a>

        <div className={`topnav__links ${open ? "open" : ""}`} id="site-navigation">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={l.label === active ? "is-active" : ""}
              aria-current={l.label === active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="site-navigation"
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
