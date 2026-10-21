"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/#practice", label: "Practice" },
  { href: "/bio", label: "Counsel" },
  { href: "/blog", label: "Insights" },
  { href: "/#contact", label: "Contact" },
];

function isCurrent(pathname, href) {
  if (href.includes("#")) return false;
  return pathname === href || pathname === `${href}/`;
}

export default function SiteNav() {
  const pathname = usePathname() ?? "";
  return (
    <nav className="oe-nav" aria-label="Primary">
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
