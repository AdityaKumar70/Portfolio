"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Cert = {
  title: string;
  issuer: string;
  date: string;
  icon: string;
  gradient: string;
  border: string;
  accent: string;
  badge: string;
  link: string;
};

const certs: Cert[] = [
  {
    title: "Build Generative AI Apps with No-Code Tools",
    issuer: "Infosys",
    date: "Aug 2025",
    icon: "🤖",
    gradient: "from-pink-glow/20 to-pink-dim/10",
    border: "border-pink-dim/40",
    accent: "text-pink-soft",
    badge: "AI & ML",
    link: "https://drive.google.com/file/d/1MV7WAuJdKL7fgJTEmpgPropYxqAEZGQ7/view?usp=sharing",
  },
  {
    title: "Language Principles & Finite Automata Theory",
    issuer: "Infosys",
    date: "Jul 2025",
    icon: "⚙️",
    gradient: "from-purple-glow/20 to-purple-dim/10",
    border: "border-purple-dim/40",
    accent: "text-purple-soft",
    badge: "Theory & CS",
    link: "https://drive.google.com/file/d/1b4S89Zs1ILq-iewbHHHOQJinMlH2Vz5m/view?usp=sharing",
  },
  {
    title: "AI Essentials for Beginners",
    issuer: "Udemy",
    date: "Aug 2025",
    icon: "✨",
    gradient: "from-mint-glow/20 to-sky-500/10",
    border: "border-mint-soft/30",
    accent: "text-mint-soft",
    badge: "AI Fundamentals",
    link: "https://drive.google.com/file/d/10grWEiUjSyimNYrmJMoHgvooBhCdOxAQ/view?usp=sharing",
  },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
  const item = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="certifications" className="py-28 relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-glow/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {/* Heading */}
          <motion.div variants={item} className="mb-16 text-center">
            <p className="font-mono text-xs text-purple-soft tracking-widest uppercase mb-3">
              04 — Certifications
            </p>
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Always <span className="gradient-text">Learning</span>
            </h2>
            <p className="text-ink-secondary mt-4 max-w-md mx-auto font-light">
              Courses completed, skills validated, curiosity never satisfied.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {certs.map(({ title, issuer, date, icon, gradient, border, accent, badge, link }) => (
              <motion.div
                key={title}
                variants={item}
                className={`group glass glass-hover rounded-2xl border ${border} overflow-hidden flex flex-col`}
              >
                <div className={`bg-gradient-to-br ${gradient} p-6 flex items-center justify-between`}>
                  <span className="text-4xl">{icon}</span>
                  <span className={`font-mono text-xs ${accent} bg-bg/40 px-3 py-1 rounded-full`}>
                    {badge}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div>
                    <h3 className="font-display font-semibold text-base text-ink-primary leading-snug">
                      {title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`font-mono text-xs ${accent}`}>{issuer}</span>
                      <span className="text-border">·</span>
                      <span className="font-mono text-xs text-ink-muted">{date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-auto">
                    <div className="w-5 h-5 rounded-full bg-surface border border-mint-soft/30 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-mint-glow" />
                    </div>
                    <span className="font-mono text-xs text-ink-muted">Verified</span>
                  </div>

                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border ${border} ${accent} font-mono text-sm hover:bg-surface transition-all`}
                  >
                    View Certificate
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hackathon Banner */}
          <motion.div
            variants={item}
            className="mt-12 glass rounded-2xl p-6 border border-purple-dim/30 flex flex-col md:flex-row items-center gap-6"
          >
            <div className="text-5xl">🏆</div>
            <div className="flex-1 text-center md:text-left">
              <div className="font-display font-bold text-xl text-ink-primary">
                Hackathon Runner-Up
              </div>
              <div className="text-ink-secondary text-sm mt-1 font-light">
                Secured second place in a college hackathon by developing a full-stack web application — competing under pressure and shipping fast.
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="font-display font-extrabold text-4xl gradient-text-alt">2nd</div>
              <div className="font-mono text-xs text-ink-muted">place</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
