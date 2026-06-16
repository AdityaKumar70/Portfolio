"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = links.map((l) => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass py-3 shadow-lg shadow-black/30"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-display font-extrabold text-2xl tracking-tight"
        >
          <span className="gradient-text">Aadi</span>
          <span className="text-ink-muted">.</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <li key={label}>
                <a
                  href={href}
                  className={`relative font-mono text-xs tracking-widest uppercase transition-colors duration-200 pb-1 ${
                    isActive
                      ? "text-pink-soft"
                      : "text-ink-secondary hover:text-pink-soft"
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-pink-glow to-purple-glow rounded-full"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href="mailto:aditya.ydv707@gmail.com"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-dim/60 text-purple-soft text-xs font-mono hover:border-purple-glow hover:bg-purple-dim/10 transition-all duration-300"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-glow opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-mint-glow" />
          </span>
          Hire me
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-ink-secondary hover:text-pink-soft transition-colors p-1"
          aria-label="Toggle menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
          >
            <div className="glass mx-4 mt-2 rounded-2xl p-6">
              <ul className="flex flex-col gap-5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="font-mono text-sm text-ink-secondary hover:text-pink-soft transition-colors uppercase tracking-widest flex items-center gap-3"
                    >
                      <span className="w-4 h-px bg-border" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-border">
                <span className="font-mono text-xs text-ink-muted flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint-glow animate-pulse" />
                  aditya.ydv707@gmail.com
                </span>
              </div>
              <div className="hidden md:flex items-center gap-3">
  {/* Download CV */}
  <a
    href="/Aditya_CV.pdf"
    download="Aditya_Resume.pdf"
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-soft/40 text-pink-soft text-xs font-mono hover:border-pink-glow hover:bg-pink-soft/10 transition-all duration-300"
  >
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
    Download CV
  </a>

  {/* Hire me */}
  <a
    href="mailto:aditya.ydv707@gmail.com"
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-dim/60 text-purple-soft text-xs font-mono hover:border-purple-glow hover:bg-purple-dim/10 transition-all duration-300"
  >
    <span className="relative flex h-1.5 w-1.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-glow opacity-75" />
      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-mint-glow" />
    </span>
    Hire me
  </a>
</div>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
