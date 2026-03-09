"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Find Doctors", href: "/doctors" },
    { name: "Lab Tests", href: "/labs" },
    { name: "Medical Finance", href: "/finance" },
    { name: "Health Pocket", href: "/pocket" },
    { name: "Surgeries", href: "/surgeries" },
    { name: "More +", href: "/more" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/AstikanLogoFull.png"
            alt="Astikan Logo"
            width={150}
            height={200}
            className="object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="text-sm font-semibold text-slate-700 hover:text-blue-600">
            Login
          </button>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700">
            Sign Up
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-2xl text-slate-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-semibold text-slate-700 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="flex flex-col gap-3 pt-4 border-t">
            <button className="text-slate-700 font-semibold">
              Login
            </button>
            <button className="bg-blue-600 text-white py-3 rounded-xl font-semibold">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}