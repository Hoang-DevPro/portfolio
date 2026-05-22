"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[rgba(62,72,80,0.3)] shadow-[0_0_15px_rgba(0,174,239,0.2)] transition-all duration-300 nav-blur ${
        scrolled ? "bg-[rgba(15,20,24,0.95)]" : "bg-[rgba(15,20,24,0.8)]"
      }`}
    >
      <nav className="flex justify-between items-center w-full px-8 lg:px-16 max-w-[1280px] mx-auto py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined"
            style={{
              color: "#00aeef",
              fontVariationSettings: "'FILL' 1",
            }}
          >
            link
          </span>
          <span
            className="text-lg font-bold tracking-tighter uppercase"
            style={{ fontFamily: "var(--font-oxanium)", color: "#82cfff" }}
          >
            Web Solutions
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-xs font-medium tracking-widest uppercase transition-colors duration-200"
              style={{
                fontFamily: "var(--font-jetbrains)",
                color: "#bdc8d1",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#82cfff")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#bdc8d1")
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Resume button */}
        <button
          className="hidden md:block px-6 py-2 text-xs font-medium tracking-widest uppercase transition-all duration-200 active:scale-90"
          style={{
            fontFamily: "var(--font-jetbrains)",
            border: "1px solid #00aeef",
            color: "#00aeef",
            background: "transparent",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(130,207,255,0.1)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background = "transparent")
          }
        >
          Resume
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#82cfff]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[rgba(15,20,24,0.98)] border-t border-[rgba(62,72,80,0.3)] px-8 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-xs font-medium tracking-widest uppercase py-2"
              style={{
                fontFamily: "var(--font-jetbrains)",
                color: "#bdc8d1",
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            className="mt-4 px-6 py-2 text-xs font-medium tracking-widest uppercase w-full"
            style={{
              fontFamily: "var(--font-jetbrains)",
              border: "1px solid #00aeef",
              color: "#00aeef",
              background: "transparent",
            }}
          >
            Resume
          </button>
        </div>
      )}
    </header>
  );
}
