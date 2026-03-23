"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Language = { name: string; level: number; gradient: string };
type Tool = { name: string; icon: string; category: string };

const languages: Language[] = [
  { name: "JavaScript", level: 85, gradient: "from-yellow-400 to-amber-500" },
  { name: "C / C++", level: 80, gradient: "from-pink-soft to-pink-glow" },
  { name: "Python", level: 72, gradient: "from-sky-400 to-blue-500" },
  { name: "Java", level: 68, gradient: "from-orange-400 to-red-500" },
  { name: "PHP", level: 70, gradient: "from-indigo-400 to-violet-500" },
  { name: "SQL", level: 75, gradient: "from-mint-soft to-mint-glow" },
  { name: "HTML / CSS", level: 90, gradient: "from-purple-soft to-purple-glow" },
];

const tools: Tool[] = [
  { name: "React", icon: "⚛", category: "Frontend" },
  { name: "Node.js", icon: "🟢", category: "Backend" },
  { name: "PostgreSQL", icon: "🐘", category: "Database" },
  { name: "MongoDB", icon: "🍃", category: "Database" },
  { name: "Docker", icon: "🐳", category: "DevOps" },
  { name: "Git", icon: "🔀", category: "DevOps" },
  { name: "Vercel", icon: "▲", category: "Deploy" },
  { name: "Postman", icon: "📮", category: "API" },
  { name: "VS Code", icon: "💙", category: "Tools" },
  { name: "OpenAI API", icon: "🤖", category: "AI" },
];

function SkillBar({ name, level, gradient, animate }: Language & { animate: boolean }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm text-ink-primary group-hover:text-pink-soft transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-ink-muted">{level}%</span>
      </div>
      <div className="h-2 bg-surface rounded-full overflow-hidden border border-border">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          initial={{ width: 0 }}
          animate={{ width: animate ? `${level}%` : 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-pink-glow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {/* Heading */}
          <motion.div variants={item} className="mb-16 text-center">
            <p className="font-mono text-xs text-pink-soft tracking-widest uppercase mb-3">
              02 — Skills
            </p>
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              My <span className="gradient-text">Toolkit</span>
            </h2>
            <p className="text-ink-secondary mt-4 max-w-md mx-auto font-light">
              Languages I speak fluently, tools I live in, frameworks I build with.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Language bars */}
            <div className="flex flex-col gap-5">
              <motion.h3
                variants={item}
                className="font-display font-semibold text-lg text-ink-primary mb-2 flex items-center gap-2"
              >
                <span className="w-6 h-px bg-pink-glow" />
                Languages
              </motion.h3>
              {languages.map((skill) => (
                <motion.div key={skill.name} variants={item}>
                  <SkillBar {...skill} animate={inView} />
                </motion.div>
              ))}
            </div>

            {/* Tools grid */}
            <div>
              <motion.h3
                variants={item}
                className="font-display font-semibold text-lg text-ink-primary mb-6 flex items-center gap-2"
              >
                <span className="w-6 h-px bg-purple-glow" />
                Tools &amp; Frameworks
              </motion.h3>
              <div className="grid grid-cols-2 gap-3">
                {tools.map(({ name, icon, category }) => (
                  <motion.div
                    key={name}
                    variants={item}
                    className="glass glass-hover rounded-xl p-4 flex items-center gap-3 group cursor-default border border-border"
                  >
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <div className="font-display font-semibold text-sm text-ink-primary group-hover:text-purple-soft transition-colors">
                        {name}
                      </div>
                      <div className="font-mono text-xs text-ink-muted">{category}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
