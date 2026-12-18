"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const items = [
  { href: "/#practice", label: "Practice" },
  { href: "/genius-act", label: "Stablecoin desk", live: true },
  { href: "/bio", label: "Counsel" },
  { href: "/blog", label: "Insights" },
];

function isCurrent(pathname, href) {
  if (href.includes("#")) return false;
  return pathname === href || pathname === `${href}/`;
}

export default function SiteNav() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  return (
    <nav className={`nav${open ? " is-open" : ""}`} aria-label="Primary">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-list"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <ul id="nav-list">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.live ? <span className="dot" aria-hidden="true" /> : null}
              {item.label}
            </Link>
          </li>
        ))}
        <li className="nav-cta">
          <Link href="/#contact" className="btn btn--sm" onClick={() => setOpen(false)}>
            Request a consult
          </Link>
        </li>
      </ul>
    </nav>
  );
}
