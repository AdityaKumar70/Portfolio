"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
  { icon: "🎓", label: "B.Tech CSE", sub: "Lovely Professional University" },
  { icon: "🏆", label: "Hackathon Runner-Up", sub: "Full-Stack Web App" },
  { icon: "💡", label: "100+ Problems", sub: "Across coding platforms" },
  { icon: "🚀", label: "Always Learning", sub: "3 Certs & counting" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-glow/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Terminal card */}
          <motion.div
            variants={item}
            className="glass rounded-2xl overflow-hidden glow-purple border border-purple-dim/30"
          >
            {/* Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface border-b border-border">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-xs text-ink-muted">about_aadi.ts</span>
            </div>
            <div className="p-6 font-mono text-sm leading-8">
              <p>
                <span className="text-purple-soft">const</span>{" "}
                <span className="text-pink-soft">aadi</span>{" "}
                <span className="text-ink-secondary">=</span> {"{"}
              </p>
              <p className="pl-4">
                <span className="text-mint-soft">role</span>:{" "}
                <span className="text-ink-secondary">&quot;CS Student &amp; Dev&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-mint-soft">university</span>:{" "}
                <span className="text-ink-secondary">&quot;LPU, Punjab&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-mint-soft">passionate</span>: [
              </p>
              <p className="pl-8 text-ink-muted">&quot;full-stack apps&quot;,</p>
              <p className="pl-8 text-ink-muted">&quot;AI integrations&quot;,</p>
              <p className="pl-8 text-ink-muted">&quot;clean UI/UX&quot;,</p>
              <p className="pl-4">],</p>
              <p className="pl-4">
                <span className="text-mint-soft">status</span>:{" "}
                <span className="text-pink-soft">&quot;open to opportunities&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-mint-soft">achievement</span>:{" "}
                <span className="text-ink-secondary">&quot;Hackathon Runner-Up 🏆&quot;</span>
              </p>
              <p>{"}"}</p>
              <p className="mt-4 text-ink-muted">
                {"// Building things that matter, one commit at a time."}
              </p>
              <p className="mt-1 text-purple-soft animate-pulse">▋</p>
            </div>
          </motion.div>

          {/* Text content */}
          <div className="flex flex-col gap-6">
            <motion.div variants={item}>
              <p className="font-mono text-xs text-pink-soft tracking-widest uppercase mb-3">
                01 — About
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">
                A Developer
                <br />
                <span className="gradient-text">with Purpose</span>
              </h2>
            </motion.div>

            <motion.div variants={item} className="space-y-4 text-ink-secondary leading-relaxed font-light">
              <p>
                I&apos;m Aadi — a Computer Science student at Lovely Professional
                University with a genuine love for building things on the web.
                I believe great software is both functional and beautiful.
              </p>
              <p>
                From polling platforms to AI-powered advisors, I gravitate
                towards full-stack projects that solve real problems. My stack
                spans JavaScript, PHP, SQL, and beyond — with a growing focus
                on AI integrations.
              </p>
              <p>
                100+ coding problems solved, a hackathon Runner-Up title, and
                A+ grades in core CS subjects. I thrive under pressure and
                ship fast.
              </p>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-2 gap-4">
              {cards.map(({ icon, label, sub }) => (
                <div
                  key={label}
                  className="glass glass-hover rounded-xl p-4 border border-border"
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="font-display font-semibold text-sm text-ink-primary">
                    {label}
                  </div>
                  <div className="font-mono text-xs text-ink-muted mt-1">{sub}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
