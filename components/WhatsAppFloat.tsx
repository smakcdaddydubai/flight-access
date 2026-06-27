"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "./whatsapp";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button — always visible after the hero, on every device. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Flight Access on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-4 text-ink shadow-card transition-all duration-500 hover:bg-[#1ebe5b] sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7 text-white" />
      <span className="hidden pr-1 text-sm font-medium tracking-wide2 text-white sm:inline">
        Chat with us
      </span>
    </a>
  );
}
