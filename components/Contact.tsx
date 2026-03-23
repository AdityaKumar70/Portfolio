"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const socials = [
  {
    name: "Email",
    value: "aditya.ydv707@gmail.com",
    href: "mailto:aditya.ydv707@gmail.com",
    accent: "text-pink-soft",
    border: "border-pink-dim/40",
    hover: "hover:border-pink-glow",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    value: "AdityaKumar70",
    href: "https://github.com/AdityaKumar70",
    accent: "text-purple-soft",
    border: "border-purple-dim/40",
    hover: "hover:border-purple-glow",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    value: "Adityakumar",
    href: "https://www.linkedin.com/in/adityakumar7070/",
    accent: "text-sky-400",
    border: "border-sky-900/40",
    hover: "hover:border-sky-500",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Phone",
    value: "+91 70708 38205",
    href: "tel:+917070838205",
    accent: "text-mint-soft",
    border: "border-mint-soft/30",
    hover: "hover:border-mint-glow",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("aditya.ydv707@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-pink-glow/8 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="text-center"
        >
          <motion.p variants={item} className="font-mono text-xs text-pink-soft tracking-widest uppercase mb-3">
            05 — Contact
          </motion.p>
          <motion.h2 variants={item} className="font-display font-bold text-4xl md:text-6xl mb-6">
            Let&apos;s <span className="gradient-text">Connect</span>
          </motion.h2>
          <motion.p variants={item} className="text-ink-secondary text-lg font-light max-w-lg mx-auto mb-16 leading-relaxed">
            Whether you want to collaborate, offer an opportunity, or just say
            hey — my inbox is always open.
          </motion.p>

          {/* Email CTA */}
          <motion.div variants={item} className="relative inline-flex mb-16">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-glow to-purple-glow rounded-2xl blur opacity-25" />
            <div className="relative glass rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 border border-purple-dim/40">
              <span className="font-mono text-base text-ink-primary">
                aditya.ydv707@gmail.com
              </span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={copyEmail}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-glow to-purple-glow text-bg font-display font-bold text-sm hover:shadow-lg hover:shadow-pink-glow/30 transition-all"
              >
                {copied ? "✓ Copied!" : "Copy Email"}
              </motion.button>
            </div>
          </motion.div>

          {/* Social grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {socials.map(({ name, value, href, accent, border, hover, icon }) => (
              <motion.a
                key={name}
                variants={item}
                href={href}
                target={name !== "Phone" && name !== "Email" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className={`group glass rounded-2xl p-5 border ${border} ${hover} flex flex-col items-center gap-3 transition-all duration-300`}
              >
                <div className={`${accent} group-hover:scale-110 transition-transform`}>
                  {icon}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-ink-primary">
                    {name}
                  </div>
                  <div className="font-mono text-xs text-ink-muted mt-1">
                    {value.length > 18 ? value.slice(0, 16) + "…" : value}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
