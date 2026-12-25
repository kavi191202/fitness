"use client";

import { useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Facilities", href: "#facilities" },
  { name: "Blog", href: "#blog" },
  { name: "Services", href: "#services" },
  { name: "Trainers", href: "#trainers" },
  { name: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-black tracking-widest text-[#17152b]"
        >
          <Dumbbell size={25} className="text-[#8171b5]" />
          FITBEGIN
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-[#8171b5]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Join Button */}
        <a
          href="#membership"
          className="hidden rounded-full bg-[#17152b] px-7 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#8171b5] md:block"
        >
          JOIN US
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#17152b] md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="mx-5 rounded-2xl bg-white p-6 shadow-xl md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-gray-700 hover:text-[#8171b5]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#membership"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#17152b] px-6 py-3 text-center text-sm font-semibold text-white"
            >
              JOIN US
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
