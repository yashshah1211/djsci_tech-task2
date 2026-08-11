# ⚡ CYBER_RUNNER 2026 — Hackathon Landing Page

> **Web Recruitment Task 2** for DJCSI Tech Recruitment  
> A high-performance, production-ready, ultra-polished landing page for **CYBER_RUNNER 2026** — a 24-hour flagship college hackathon featuring a Cyberpunk / Sci-Fi Neo-Tokyo theme.

---

## 🌟 Live Features & Highlights

- **Visual Art Direction & Storytelling**: Immersive dark obsidian theme (`#07090e`) with neon cyan (`#00f0ff`), electric magenta (`#ff0055`), and cyber yellow (`#ffe600`) glassmorphic UI.
- **Interactive Matrix Physics Canvas**: Real-time HTML5 Canvas particle physics system with mouse attraction and node connection vectors.
- **Synthesized Web Audio API SFX**: Retro 8-bit sound engine for button clicks, hover blips, modal pops, and victory fanfare (with instant mute/unmute toggle).
- **CRT Scanlines & Reticle Cursor**: Toggleable CRT monitor scanline overlay and custom glowing dual-ring reticle cursor.
- **Live 24-Hour Countdown Ticker**: Real-time countdown clock calculating exact time remaining until event launch.
- **Multi-Step Team Registration Wizard**: 3-step registration form (Team details, leader info, teammate roster, track selection, project pitch) with input validation, state management, and celebratory `canvas-confetti` explosion upon submission!
- **Interactive Hackathon Tracks**: 4 specialized domains (AI & Autonomous Agents, Web3 Cyber Matrix, Smart Campus IoT, GameDev XR Arcade) with prize breakdowns and track detail modals.
- **Prize Pool & Podium Showcase**: 3D styled podium trophy cards for 1st ($4,000), 2nd ($2,500), and 3rd ($1,500) place, plus special awards (Best All-Girls, Best Freshman, $150K+ Swag & Cloud credits).
- **24-Hour Interactive Schedule Roadmap**: Timeline stream with category filters (Keynotes, Hacking Sprints, Workshops, Meals, Code Freeze).
- **Filterable Judges & Mentors Grid**: Evaluator cards with expertise tags (AI, Cloud, Web3, Design, FullStack) and company badges (OpenAI, Vercel, Supabase, Google).
- **Searchable Accordion FAQs**: Real-time search filter across categorized FAQs (General, Team, Hacks, Logistics).
- **Cyber-Terminal Arcade Mini-Game Easter Egg**: Playable embedded terminal puzzle game (Binary decoder, ROT13 cipher, logic gates) to earn the secret `"1337 CYBER BADGE"`.
- **Fully Responsive**: Optimized across Mobile (375px), Tablet (768px), and Desktop (1440px+).

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Custom CSS Glassmorphic Utilities
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Celebration Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Audio Synthesizer**: HTML5 Web Audio API (Zero external audio asset dependency)

---

## 📁 Project Structure

```
csi_tasks/
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css         # Cyber glassmorphic CSS tokens, CRT scanlines, keyframes
│   │   ├── layout.tsx          # Root layout with SEO meta tags & fonts
│   │   └── page.tsx            # Main page assembling all interactive components
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky glassmorphic navbar with audio & CRT controls
│   │   ├── Hero.tsx            # Cyberpunk hero banner with glitch titles & quick stats
│   │   ├── CountdownTimer.tsx  # Live digital ticker
│   │   ├── BackgroundCanvas.tsx# Matrix particle physics canvas background
│   │   ├── CustomCursor.tsx    # Dual-ring glowing reticle cursor
│   │   ├── ScanlineOverlay.tsx # CRT monitor overlay
│   │   ├── AboutSection.tsx    # Storytelling cards & DJCSI badge
│   │   ├── TracksSection.tsx   # 4 Hackathon tracks with detail modals
│   │   ├── PrizeSection.tsx    # Trophy podium cards & category awards
│   │   ├── TimelineSection.tsx # 24-Hour schedule timeline
│   │   ├── JudgesSection.tsx   # Filterable judges & mentors grid
│   │   ├── SponsorsSection.tsx # Tiered sponsor logos (Titanium, Gold, Silver)
│   │   ├── RulesSection.tsx    # Tabbed eligibility & judging criteria
│   │   ├── FAQSection.tsx      # Searchable accordion FAQs
│   │   ├── ArcadeEasterEgg.tsx # Playable retro terminal puzzle mini-game
│   │   ├── RegisterModal.tsx   # Multi-step team registration modal + confetti
│   │   └── Footer.tsx          # Footer with system status indicator & newsletter
│   ├── lib/
│   │   ├── audio.ts            # Web Audio API sound synthesizer
│   │   ├── data.ts             # Mock data for tracks, schedule, judges, FAQs
│   │   └── types.ts            # TypeScript interfaces
└── README.md
```

---

## 🚀 Quick Setup & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Steps

1. **Clone Repository & Navigate**:
   ```bash
   git clone <repo-url>
   cd csi_tasks
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🤝 Git Workflow & Branching

The project follows a standard Git feature-branch workflow:
- `master` / `main`: Production-ready releases.
- Meaningful commit messages documenting incremental progress (`feat:`, `style:`, `fix:`).

---

## 📄 License & Attribution

Built for DJCSI Recruitment 2026. Design inspired by DJCSI flagship events (*CodeShastra*, *Pixel Paranoia*).
