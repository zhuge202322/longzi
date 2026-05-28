"use client";

import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/siteData";
import BrandMark from "@/components/BrandMark";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className={`site-header${open ? " nav-open" : ""}`}>
      <BrandMark />
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            className={pathname === item.href ? "active" : ""}
            href={item.href}
            key={item.href}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <button className="language-button" type="button">
          English
        </button>
        <label className="search-box">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="Search model" />
        </label>
      </div>
      <button
        className="menu-button"
        type="button"
        aria-label="Open navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Menu size={24} aria-hidden="true" />
      </button>
    </header>
  );
}
