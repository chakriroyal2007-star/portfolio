# BEESABATTINI CHAKRADHAR — Cinematic Developer Portfolio

A production-ready cinematic developer portfolio engineered with **React**, **TypeScript**, **Vite**, **Framer Motion**, and the **Web Audio API**. Inspired by dramatic black-screen studio reveals (crimson light beams, specular reflection sweeps, two-line condensed typography, and synchronized impact sound design).

---

## 🎬 1. Cinematic Studio Intro & Audio Synthesis

- **Visual Sequence (5.2 seconds)**:
  1. **Complete Pitch Darkness (0.0s - 0.8s)**: Screen begins edge-to-edge black (`#000000`). Ambient sub-bass hum emerges.
  2. **Narrow Crimson Light Beam (0.8s - 2.2s)**: A razor-sharp vertical beam of intense ruby-crimson light flares through the center with anamorphic horizontal streaks.
  3. **Lettering Illumination & Light Sweep (2.2s - 3.8s)**: Light sweeps across the custom wordmark lettering with specular gloss reflections, chromatic ribbon dispersion, and realistic 3D shadows.
  4. **The "TA-DUM" Synchronized Impact (3.8s - 4.6s)**: Full wordmark snaps into crisp, glorious illumination with a dual-transient impact hit, sub-bass drop, and stereo reverb tail.
  5. **Majestic Hold (4.6s - 5.4s)**: Holds the completed brand identity in pristine illumination with floating red micro-particles.
  6. **Seamless Transition (5.4s - 6.0s)**: Smooth forward depth push and seamless dissolve directly into the main developer portfolio hero section.
- **Wordmark Typography**:
  ```
     BEESABATTINI    (Supporting Line, tracked-out uppercase)
    CHAKRADHAR       (Dominant Hero Line, condensed bold, crimson-burgundy gradient)
  ```
- **Web Audio API Synthesizer (`src/utils/audio.ts`)**:
  - 100% original, synthesized in real-time with zero external audio assets.
  - Sub-bass room rumble (36Hz -> 48Hz)
  - Rising filtered noise sweep & crystalline harmonic overtone
  - Dual-transient cinematic impact hit (punch click + sub-bass drop + warm orchestral brass + metallic shimmer decay)
  - Browser Autoplay Compliance: Continues gracefully if blocked, provides a discreet sound toggle (`AUDIO ON / OFF`), and auto-resumes on first user gesture.
  - Skip Intro (`Esc` / `Space` / `SKIP INTRO →`) and Session Memory (returning visitors in the same session start at the portfolio, with a **Replay Intro** button in the navbar).

---

## 🚀 2. Portfolio Structure & Sections

1. **Hero Section**:
   - Brand name: **BEESABATTINI CHAKRADHAR**
   - Title: **Software Developer | Backend Engineering | Cloud & AI**
   - Tagline: *"Building scalable applications, intelligent systems, and impactful software."*
   - Interactive CTAs:
     - `Explore My Projects` (smooth scrolls to `#projects`)
     - `Contact Me` (smooth scrolls to `#contact`)
     - `View Resume` (triggers interactive CV modal with PDF print/save options)
2. **Featured Projects (`src/data/projects.ts`)**:
   - **Intervo AI**: AI-powered mock technical interview preparation & ATS resume evaluation.
   - **Cyber Trace**: Cybersecurity investigation & multi-hop blockchain transaction graph analysis.
   - **Smart Classroom Management System**: Full-stack classroom operations, attendance tracking, and grading automation.
3. **Technical Skills (`src/data/skills.ts`)**:
   - **Languages**: Java, Python, JavaScript, TypeScript, SQL
   - **Backend**: Spring Boot, Node.js, Express.js, REST APIs, FastAPI
   - **Databases**: MySQL, PostgreSQL, MongoDB
   - **Frontend**: React, HTML, CSS, Tailwind CSS
   - **Cloud & DevOps**: Oracle Cloud Infrastructure, Docker, Git, CI/CD
   - **AI & Machine Learning**: LLM Prompt Engineering, RAG Systems, OpenAI APIs, Vector Search
4. **About Me (`src/components/AboutSection.tsx`)**:
   - Engineering philosophy, core pillars (Backend, Cloud, Applied AI), and background.
5. **Experience & Achievements (`src/data/achievements.ts`)**:
   - Smart India Hackathon (SIH) 1st Place Winner, academic foundations, and deployed systems.
6. **Certifications (`src/data/certifications.ts`)**:
   - Oracle Cloud Infrastructure (OCI) Foundations Associate, Java/Spring Boot Specialization, DevOps, Applied AI.
7. **Education (`src/data/education.ts`)**:
   - B.Tech in Computer Science & Engineering, core coursework, and academic focus.
8. **Contact Section (`src/components/ContactSection.tsx`)**:
   - Interactive message form, instant clipboard email copy, direct mail client trigger, and social profiles.

---

## 🛠️ 3. Installation & Local Development

### Prerequisites
- Node.js 18+ (Node.js 20+ recommended)
- npm or pnpm or yarn

### Setup Commands
```bash
# 1. Clone repository or navigate to folder
cd chakri-premium-portfolio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Open in browser (defaults to http://localhost:5173/)
```

### Production Build & Preview
```bash
# Type check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ✏️ 4. Personalization & Customization Guide

All personal data, links, and content are centralized and editable in clean config files:

| File | Purpose |
|---|---|
| [`src/config/profile.ts`](file:///Users/rahul/Downloads/chakri-premium-portfolio/src/config/profile.ts) | Personal contact details, email, GitHub URL, LinkedIn URL, location, and bio |
| [`src/data/projects.ts`](file:///Users/rahul/Downloads/chakri-premium-portfolio/src/data/projects.ts) | Featured projects, descriptions, tech stacks, live demo URLs, and GitHub links |
| [`src/data/skills.ts`](file:///Users/rahul/Downloads/chakri-premium-portfolio/src/data/skills.ts) | Categorized technical skills, proficiency levels, and highlights |
| [`src/data/certifications.ts`](file:///Users/rahul/Downloads/chakri-premium-portfolio/src/data/certifications.ts) | Certifications, issuing bodies, dates, credential IDs, and verification URLs |
| [`src/data/education.ts`](file:///Users/rahul/Downloads/chakri-premium-portfolio/src/data/education.ts) | Degree, university, coursework list, and academic milestones |

---

## 🌐 5. Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push your repository to **GitHub** or **GitLab**.
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your repository.
4. Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Deploy"**.

Alternatively, using Vercel CLI:
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
1. Connect repository in [Netlify Dashboard](https://app.netlify.com/).
2. Build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Click **"Deploy site"**.

---

## ♿ 6. Accessibility & Performance
- **Reduced Motion**: Respects OS `prefers-reduced-motion` settings.
- **Audio Cleanup**: Audio nodes and oscillators are safely stopped and disconnected when intro completes or is skipped.
- **Keyboard Navigation**: `Esc`, `Space`, or `Enter` immediately skips the intro; all modals support `Esc` to close.
- **Zero Horizontal Overflow**: Carefully clamped viewports and responsive typography.
