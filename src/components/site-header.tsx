import React from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "首页" },
  { href: "/course", label: "课程" },
  { href: "/progress", label: "进度" }
];

export function SiteHeader() {
  return (
    <header className="panel site-header">
      <div className="brand-mark">
        <strong>Melody Path</strong>
        <span>音乐乐理启蒙</span>
      </div>
      <nav className="nav-links" aria-label="主导航">
        {links.map((link) => (
          <Link key={link.href} className="nav-link" href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
