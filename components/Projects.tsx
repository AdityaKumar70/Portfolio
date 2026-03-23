"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  gradient: string;
  border: string;
  accent: string;
  github: string;
  period: string;
  emoji: string;
};

const projects: Project[] = [
  {
    title: "SmartHomeBot",
    tagline: "AI-Powered Home Appliance Advisor",
    description:
      "A conversational AI advisor that gives personalised home appliance suggestions through a natural chat interface — powered by GPT-3.5 via OpenRouter.",
    highlights: [
      "Dynamic AI chat with typing indicators & smooth conversational flow",
      "Secure session handling for uninterrupted user conversations",
      "Suggestion prompts to guide users toward better decisions",
    ],
    tech: ["HTML5", "CSS3", "Vanilla JS", "GPT-3.5 API"],
    gradient: "from-pink-glow/20 to-purple-glow/10",
    border: "border-pink-dim/40",
    accent: "text-pink-soft",
    github: "https://github.com/AdityaKumar70/chatbot",
    period: "Jan – Apr 2025",
    emoji: "🤖",
  },
  {
    title: "PollWave",
    tagline: "Democratic Polling Platform",
    description:
      "A full-featured polling platform where users can register, create polls, vote, and visualise results — with airtight security and a polished lifecycle from creation to expiry.",
    highlights: [
      "Duplicate-vote prevention & controlled results visibility",
      "Dynamic result visualisation with shareable public links",
      "Poll expiry logic & personalised poll settings",
    ],
    tech: ["HTML5", "PHP", "MySQL", "JavaScript", "Sessions"],
    gradient: "from-purple-glow/20 to-mint-glow/10",
    border: "border-purple-dim/40",
    accent: "text-purple-soft",
    github: "https://github.com/AdityaKumar70/PollWave",
    period: "Jan – Apr 2025",
    emoji: "🗳️",
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-mint-glow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {/* Header */}
          <motion.div
            variants={item}
            className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <p className="font-mono text-xs text-mint-soft tracking-widest uppercase mb-3">
                03 — Projects
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl">
                Things I&apos;ve <span className="gradient-text">Built</span>
              </h2>
            </div>
            <a
              href="https://github.com/AdityaKumar70"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full glass border border-mint-soft/30 text-mint-soft font-mono text-sm hover:border-mint-glow transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View all on GitHub
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((p) => (
              <motion.div
                key={p.title}
                variants={item}
                className={`group glass glass-hover rounded-2xl border ${p.border} overflow-hidden flex flex-col`}
              >
                {/* Gradient header */}
                <div
                  className={`h-32 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative`}
                >
                  <span className="text-6xl opacity-25">{p.emoji}</span>
                  <span className="absolute text-5xl">{p.emoji}</span>
                  <div className="absolute top-4 right-4">
                    <span className="font-mono text-xs text-ink-muted bg-bg/50 px-2 py-1 rounded-full">
                      {p.period}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div>
                    <div className={`font-mono text-xs ${p.accent} tracking-widest uppercase mb-1`}>
                      {p.tagline}
                    </div>
                    <h3 className="font-display font-bold text-2xl text-ink-primary">
                      {p.title}
                    </h3>
                  </div>

                  <p className="text-ink-secondary text-sm leading-relaxed font-light">
                    {p.description}
                  </p>

                  <ul className="space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-ink-secondary">
                        <span className={`${p.accent} mt-0.5 flex-shrink-0`}>✦</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2 py-1 rounded-md bg-surface border border-border text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <div className="pt-2 border-t border-border">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 ${p.accent} font-mono text-sm hover:opacity-75 transition-opacity`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Source Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
