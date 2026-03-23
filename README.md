# Aadi — Developer Portfolio

A modern, dark-aesthetic developer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- Dark `#0a0a0f` theme with rose, lavender, and mint pastel accents
- Typing animation cycling through developer roles
- Hand-crafted pixel SVG avatar with animated elements
- Framer Motion scroll-reveal animations on every section
- Animated skill progress bars triggered on scroll
- Glassmorphism cards with glowing hover effects
- Fully responsive — mobile first
- Active section highlighting in the Navbar
- One-click email copy button
- Google Fonts — Syne (display), DM Sans (body), JetBrains Mono (code)
- Custom scrollbar with pastel styling

---

## 🚀 Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Structure

\`\`\`
aadi/
├── app/
│   ├── layout.tsx        # Fonts + metadata
│   ├── page.tsx          # Composes all sections
│   └── globals.css       # Tailwind + custom utilities
├── components/
│   ├── Navbar.tsx        # Fixed nav with active section indicator
│   ├── Hero.tsx          # Pixel avatar + typing effect + CTAs
│   ├── About.tsx         # Terminal card + bio
│   ├── Skills.tsx        # Animated progress bars + tools grid
│   ├── Projects.tsx      # Project cards with GitHub links
│   ├── Certifications.tsx # Cert cards + hackathon banner
│   ├── Contact.tsx       # Social links + email copy
│   └── Footer.tsx
├── tailwind.config.ts
├── tsconfig.json
└── package.json
\`\`\`

---

## 🌐 Deploy to Vercel

\`\`\`bash
npx vercel
\`\`\`

Or connect your GitHub repo at [vercel.com](https://vercel.com).

---

## 🎨 Customise

| What | Where |
|---|---|
| Colors & fonts | `tailwind.config.ts` + `app/layout.tsx` |
| Content & data | Each component file (arrays at top) |
| GitHub links | `components/Hero.tsx`, `components/Contact.tsx` |
| Email | `components/Hero.tsx`, `components/Contact.tsx`, `components/Navbar.tsx` |
