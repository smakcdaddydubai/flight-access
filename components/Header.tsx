"use client";

import { useEffect, useState } from "react";
import { brand, nav } from "@/content/site";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon, InstagramIcon } from "./icons";
import Wordmark from "./Wordmark";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-charcoal/10 bg-cream/90 py-3 backdrop-blur-md shadow-soft"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <a
          href="#home"
          className={`flex items-center transition-colors duration-500 ${
            scrolled || open ? "text-charcoal" : "text-ivory"
          }`}
          aria-label={brand.name}
        >
          <Wordmark size={scrolled ? "sm" : "md"} />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide2 text-charcoal/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm tracking-wide2 text-cream transition-all hover:bg-gold sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Us
          </a>

          {/* Mobile menu button (opens overlay) */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] transition-colors duration-500 lg:hidden ${
              scrolled ? "text-charcoal" : "text-ivory"
            }`}
          >
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu — full-screen overlay (sits above the header) */}
      <div
        className={`fixed inset-0 z-[60] bg-cream transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Overlay top bar: wordmark + close button */}
        <div className="flex items-center justify-between px-5 py-5 text-charcoal sm:px-8">
          <a href="#home" onClick={() => setOpen(false)} aria-label={brand.name}>
            <Wordmark size="md" />
          </a>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center text-charcoal"
          >
            <span className="relative block h-6 w-6">
              <span className="absolute left-0 top-1/2 h-px w-6 -translate-y-1/2 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-6 -translate-y-1/2 -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-8 pb-16 pt-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-charcoal/10 py-5 font-serif text-3xl text-charcoal transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-5 text-sm tracking-wide2 text-cream"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/25 px-6 py-5 text-sm tracking-wide2 text-charcoal transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-4 w-4" />
              {brand.instagramHandle}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
