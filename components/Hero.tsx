"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const roles = [
  "Full-Stack Developer",
  "Problem Solver",
  "Creative Thinker",
  "UI Enthusiast",
  "Open Source Explorer",
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function Avatar() {
  return (
    <div className="relative w-[280px] h-[280px] mx-auto">
      {/* Outer spinning dashed ring */}
      <div className="absolute inset-0 rounded-full border border-dashed border-purple-dim/40 animate-spin-slow" />
      {/* Inner reverse spinning ring */}
      <div
        className="absolute inset-3 rounded-full border border-pink-dim/30 animate-spin-slow"
        style={{ animationDirection: "reverse", animationDuration: "8s" }}
      />
      {/* Ambient glow behind photo */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-glow/20 to-purple-glow/20 blur-2xl" />

      {/* Gradient border ring around photo */}
      <div className="absolute inset-5 rounded-full p-[3px] bg-gradient-to-br from-pink-glow via-purple-glow to-mint-glow">
        <div className="w-full h-full rounded-full overflow-hidden bg-surface">
        <Image
           src="/aadipic.jpg"
          alt="Aadi"
          width={260}
          height={260}
        />
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-2 -right-4 px-3 py-1 rounded-full bg-card border border-pink-dim/60 font-mono text-xs text-pink-soft shadow-lg z-10"
      >
        React ⚛
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-2 -left-4 px-3 py-1 rounded-full bg-card border border-purple-dim/60 font-mono text-xs text-purple-soft shadow-lg z-10"
      >
        Node.js ⚡
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute top-1/3 -right-14 px-3 py-1 rounded-full bg-card border border-mint-soft/30 font-mono text-xs text-mint-soft shadow-lg z-10"
      >
        SQL 🗄
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        className="absolute top-2/3 -left-12 px-3 py-1 rounded-full bg-card border border-sky-800/40 font-mono text-xs text-sky-400 shadow-lg z-10"
      >
        PHP 🐘
      </motion.div>
    </div>
  );
}

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          65
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          32
        );
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <div className="flex items-center gap-3 h-10">
      <span className="w-6 h-px bg-pink-glow flex-shrink-0" />
      <span className="font-mono text-lg text-purple-soft">
        {displayed}
        <span className="inline-block w-0.5 h-5 bg-pink-glow align-middle ml-0.5 animate-pulse" />
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-1/4 w-[480px] h-[480px] bg-pink-glow/8 rounded-full blur-[120px] animate-glow-pulse" />
        <div
          className="absolute bottom-24 right-1/4 w-[480px] h-[480px] bg-purple-glow/8 rounded-full blur-[120px] animate-glow-pulse"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/3 right-16 w-56 h-56 bg-mint-glow/5 rounded-full blur-[80px] animate-glow-pulse"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.03] dot-grid" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2.5 w-fit px-4 py-2 rounded-full glass border border-mint-soft/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-glow opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-mint-glow" />
              </span>
              <span className="font-mono text-xs text-mint-soft tracking-widest">
                Available for opportunities
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <p className="font-mono text-sm text-ink-muted tracking-widest mb-2">
              <span className="text-pink-soft">~/</span> Hello, I&apos;m
            </p>
            <h1 className="font-display font-extrabold text-6xl md:text-7xl leading-[1.04]">
              <span className="gradient-text">Aadi</span>
            </h1>
            <p className="font-display font-semibold text-2xl text-ink-secondary mt-1">
              Aditya Kumar
            </p>
          </motion.div>

          {/* Typing */}
          <motion.div variants={itemVariants}>
            <TypingText />
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="text-ink-secondary text-lg leading-relaxed max-w-lg font-light"
          >
            CS student at LPU building full-stack apps that solve real problems
            — clean code, thoughtful UI, zero fluff. I turn ideas into polished
            digital products.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-glow to-purple-glow text-bg font-display font-bold text-sm hover:shadow-xl hover:shadow-pink-glow/30 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              See My Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="https://github.com/AdityaKumar70"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-purple-dim hover:border-purple-glow text-ink-primary font-display font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href="mailto:aditya.ydv707@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-pink-dim/50 hover:border-pink-glow text-ink-primary font-display font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email Me
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="flex gap-8 pt-6 border-t border-border"
          >
            {[
              ["100+", "Problems Solved"],
              ["2", "Projects Shipped"],
              ["A+", "Core CS Grades"],
            ].map(([val, label]) => (
              <div key={label} className="group cursor-default">
                <div className="font-display font-extrabold text-2xl gradient-text-alt">
                  {val}
                </div>
                <div className="font-mono text-xs text-ink-muted mt-1">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-12"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Avatar />
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] tracking-[0.35em] text-ink-muted uppercase">
              Scroll
            </span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-purple-glow to-transparent" />
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              className="text-purple-glow"
            >
              <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
