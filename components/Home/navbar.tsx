"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export  function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#fffaf6]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <a href="/" className="flex items-center gap-2.5" aria-label="Essentia home">
                    <Image
                      src="/images/essentia-logo.png"
                      alt=""
                      width={160}
                      height={193}
                      priority
                      className="h-10 w-[34px] object-contain"
                    />
                    <span className="font-serif text-[22px] tracking-tight text-[#211b19] md:text-[26px]">
                      Essentia
                    </span>
                  </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-stone-700 transition hover:text-stone-950"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center rounded-md text-stone-800 hover:bg-stone-900/5 md:hidden"
        >
          <span className="text-2xl leading-none" aria-hidden="true">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-black/5 bg-[#fffaf6] md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm text-stone-700 transition hover:text-stone-950"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}