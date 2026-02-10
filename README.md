<p align="center">
  <img src="https://em-content.zobj.net/source/apple/391/lobster_1f99e.png" width="120" alt="Clawde the Lobster" />
</p>

<h1 align="center">OpenClaw Mastery Course</h1>

<p align="center">
  <strong>Dive deep. Learn OpenClaw. Emerge a master.</strong>
</p>

<p align="center">
  <em>An interactive, lobster-themed learning experience that takes you from zero to fully configured AI assistant in 8 ocean-depth modules.</em>
</p>

<p align="center">
  <a href="#-getting-started">Get Started</a> &bull;
  <a href="#-features">Features</a> &bull;
  <a href="#-tech-stack">Tech Stack</a> &bull;
  <a href="#-course-modules">Modules</a> &bull;
  <a href="#-deploy">Deploy</a>
</p>

---

## What Is This?

This is a fully interactive web course that teaches non-technical users how to set up and master **[OpenClaw](https://github.com/openclaw)** &mdash; a self-hosted AI agent framework that lets you run your own AI assistant locally.

The course is guided by **Clawde the Lobster**, who takes you on a journey from the sunny shallows of "What is OpenClaw?" all the way down to the deep sea of security and maintenance. Along the way, you'll earn XP, unlock badges, maintain streaks, and level up through ocean depth ranks.

> **This isn't a docs page.** It's a game disguised as a course. Or a course disguised as a game. Clawde isn't sure either.

---

## Features

### Learn by Doing
- **8 comprehensive modules** covering everything from installation to advanced skills
- **40 quiz questions** with instant feedback, explanations, and retry support
- **Rich content** &mdash; comparison tables, code blocks with copy-to-clipboard, callout boxes, vocabulary lists, and numbered step-by-step guides
- **Sequential unlocking** &mdash; prove mastery before diving deeper

### Gamification That Actually Motivates
- **XP system** &mdash; earn points for reading sections (+5), acing quizzes (+15 first try!), completing modules (+50), and daily logins (+10)
- **6 depth levels** &mdash; climb from Beachcomber to Ocean Master
- **14 badges** &mdash; one per module, plus special achievements like "Sharp Claw" (perfect quiz), "Speed Claw" (module in under 10 min), and "Lobster Legend" (all quizzes perfect on first try)
- **Daily streak tracking** &mdash; build a learning habit and earn streak badges
- **Confetti celebrations** &mdash; because you deserve it

### Progress That Persists
- All progress saved to `localStorage` &mdash; close the tab, come back tomorrow, pick up right where you left off
- No accounts, no servers, no tracking &mdash; your data stays on your machine (how very OpenClaw of us)

---

## Course Modules

| # | Module | Depth Zone | What You'll Learn |
|---|--------|-----------|-------------------|
| 1 | **What Is OpenClaw?** | Shallows | The big picture &mdash; what it is, how it differs from ChatGPT/Claude, the Brain + Hands architecture |
| 2 | **Prerequisites** | Shallows | Hardware/software requirements, API keys, choosing your AI provider |
| 3 | **Installation** | Reef Zone | Step-by-step installation on Mac, Windows, Linux, and Docker |
| 4 | **Configuration** | Reef Zone | Deep dive into `openclaw.json` &mdash; every setting explained |
| 5 | **Channels** | Open Water | Connecting WhatsApp, Telegram, Slack, Discord, and more |
| 6 | **Using OpenClaw** | Open Water | Daily usage patterns, prompt engineering, proactive scheduling |
| 7 | **Skills** | Deep Sea | Extending OpenClaw with custom skills and community plugins |
| 8 | **Security & Maintenance** | Deep Sea | Backups, updates, permissions, monitoring, and hardening |

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **React 19** + **TypeScript** | Type-safe components, modern hooks |
| Bundler | **Vite** | Instant HMR, fast builds |
| Routing | **react-router-dom** | Client-side SPA routing via HashRouter |
| Animations | **framer-motion** | Smooth page transitions and celebrations |
| Icons | **lucide-react** | Clean, consistent iconography |
| Celebrations | **canvas-confetti** | Because finishing a course deserves fireworks |
| Styling | **Hand-written CSS** | Full theme control with CSS custom properties |
| State | **localStorage** | Zero-backend persistence |
| Deploy | **GitHub Pages** | Free, fast, static hosting |

---

## Color Palette

The ocean-depth theme uses a carefully chosen palette:

```
Deep Ocean     #0B1628   Page backgrounds
Seafloor       #132238   Cards, sidebar
Lobster Red    #E63946   Buttons, accents, Clawde's color
Coral Orange   #F4845F   Hover states, warnings
Sea Foam       #2EC4B6   Correct answers, success states
Sandy Gold     #FFD166   XP, stars, tips
Pearl White    #E8EAED   Body text
Surf Blue      #4EA8DE   Links, info callouts
```

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/daniel-p-green/OpenClawCourse.git
cd OpenClawCourse

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and start diving!

---

## Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start Vite dev server with hot reload |
| `npm run build` | TypeScript check + production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and deploy to GitHub Pages |

---

## Deploy

### GitHub Pages (recommended)

```bash
npm run deploy
```

This builds the site and pushes the `dist/` folder to the `gh-pages` branch. Your site will be live at:

```
https://<your-username>.github.io/OpenClawCourse/
```

### Any Static Host

```bash
npm run build
```

Upload the contents of `dist/` to any static hosting provider (Netlify, Vercel, Cloudflare Pages, etc.)

---

## Project Structure

```
src/
  types/           # TypeScript interfaces (course, progress, gamification)
  data/
    modules/       # 8 module data files with sections + quiz questions
    badges.ts      # 14 badge definitions
    depth-levels.ts # 6 XP-based depth levels
    completion.ts  # Course summary & next steps
  hooks/
    useProgress.ts # Core localStorage progress engine
  context/
    ProgressContext.tsx
  components/
    landing/       # Hero, course grid, methodology
    module/        # Module page with sidebar + content + quiz
    content-blocks/# ContentRenderer (tables, code, callouts, vocab...)
    quiz/          # Question UI, feedback, summary
    dashboard/     # Stats, badges, streak, module cards
    completion/    # Celebration page with confetti
    layout/        # Navbar, Footer
```

---

## The XP System

| Action | XP |
|--------|---:|
| Read a section | +5 |
| Quiz correct (1st try) | +15 |
| Quiz correct (retry) | +5 |
| Complete a module | +50 |
| Complete the course | +200 |
| Daily streak bonus | +10 |

### Depth Levels

| Level | XP Required | Title |
|-------|------------|-------|
| 1 | 0 | Beachcomber |
| 2 | 50 | Snorkeler |
| 3 | 150 | Reef Explorer |
| 4 | 300 | Deep Diver |
| 5 | 500 | Abyssal Navigator |
| 6 | 750 | Ocean Master |

---

## FAQ

**Q: Do I need an OpenClaw instance to take the course?**
Nope! The course teaches you how to set one up. You can read through everything first, then follow along hands-on.

**Q: Is my progress saved?**
Yes, in your browser's `localStorage`. No data leaves your machine. Clear your browser data and it resets.

**Q: Can I skip modules?**
Modules unlock sequentially. Complete the quiz for Module N to unlock Module N+1. Module 1 is always available.

**Q: Who is Clawde?**
Clawde is a lobster who knows an unreasonable amount about self-hosted AI agents. Don't question it.

---

## Contributing

Found a typo? Want to add a module? PRs welcome!

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Run `npm run build` to verify
5. Open a PR

---

## License

MIT &mdash; do whatever you want with it. Clawde approves.

---

<p align="center">
  <strong>Happy automating! </strong>
</p>
