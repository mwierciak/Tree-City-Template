"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CartIcon from "./CartIcon";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-cream/95 py-3 shadow-md backdrop-blur-sm"
          : "bg-cream py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            className="text-wood-700"
          >
            <path
              d="M16 2L20 10H12L16 2Z"
              fill="currentColor"
              opacity="0.6"
            />
            <path
              d="M16 7L22 17H10L16 7Z"
              fill="currentColor"
              opacity="0.8"
            />
            <path d="M16 13L24 25H8L16 13Z" fill="currentColor" />
            <rect x="14" y="25" width="4" height="5" fill="currentColor" />
          </svg>
          <span className="font-heading text-xl tracking-tight text-charcoal-900">
            Tree City Laser
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-body text-sm tracking-wide text-charcoal-700 transition-colors hover:text-copper-600"
          >
            Home
          </Link>
          <Link
            href="/shop"
            className="font-body text-sm tracking-wide text-charcoal-700 transition-colors hover:text-copper-600"
          >
            Shop
          </Link>
          <Link
            href="#contact"
            className="font-body text-sm tracking-wide text-charcoal-700 transition-colors hover:text-copper-600"
          >
            Contact
          </Link>
          <CartIcon />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <CartIcon />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-charcoal-800"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="animate-fade-in border-t border-wood-200 bg-cream px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-body text-base text-charcoal-800 transition-colors hover:text-copper-600"
            >
              Home
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="font-body text-base text-charcoal-800 transition-colors hover:text-copper-600"
            >
              Shop
            </Link>
            <Link
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="font-body text-base text-charcoal-800 transition-colors hover:text-copper-600"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
