# Google Developer Groups RVCE — Chapter Website

> An open, student-led developer community website for **GDG RVCE** at RV College of Engineering. Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and TypeScript.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3.3-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌐 Live Demo

- **URL:** [https://gdg-rvce.vercel.app]([https://gdg-rvce.vercel.app](https://gdg-website-rvce.vercel.app)) *(replace with your deployment URL)*

---

## 🎨 Design Philosophy & System

The website design balances developer utility with a calm, tactile editorial aesthetic:

- **Warm Editorial Palette:** An off-white, paper-like background (`#FAF9F5` in light, `#1C1B19` in dark) that reduces eye fatigue compared to sterile pure whites and high-contrast blacks.
- **Accents Over Saturation:** Google’s iconic brand palette (Blue `#4285F4`, Red `#EA4335`, Yellow `#FBBC04`, Green `#34A853`) is used strictly for accents—dots, badges, tags, subtle border highlights, and active states—never overpowering the content.
- **Typography Pairing (`next/font/google`):**
  - **Headings:** `Newsreader` — classic serif with warm editorial weight.
  - **Body & Brand:** `Inter` — clean, highly readable neutral sans-serif.
  - **Metadata & Labels:** `JetBrains Mono` — crisp monospace for tags, dates, and times.
- **Micro-Interactions & Depth:**
  - **3D Mouse-Tracking Tilt:** Card tiles lean physically toward the cursor in 3D space (`perspective(900px)`), with extruded depth layers (`translateZ`) on icons and titles, paired with radial cursor glare.
  - **Zero-Reflow Scroll Reveal:** Bidirectional scroll animations where elements smoothly zoom in (`scale(0.92)` to `scale(1)`) as you scroll down and back up, powered by a single shared `IntersectionObserver` driving CSS properties with zero React re-render overhead.
  - **Native View Transitions:** Smooth route transitions using the browser's View Transitions API, crossfading content while keeping the navbar and footer fixed.
  - **Theme System (`next-themes`):** Seamless light and dark mode switching with zero flash on page load (`suppressHydrationWarning`).

---

## 📸 Screenshots

Add your preview screenshots to the `public/screenshots/` directory using the filenames below:

### 1. Home Page — Hero & Community Pillars
> *Shows the headline, countdown, and 3D interactive hero pillar tiles in light mode.*
![Home Hero](public/screenshots/home-hero.png)

### 2. Bento Grid & 3D Interactive Tiles
> *Highlights the "What we do" bento grid featuring 3D tilt, glare highlights, and depth layers.*
![What We Do Bento](public/screenshots/home-bento.png)

### 3. Events Directory
> *Displays live search, category filter pills (Workshop, Study Jam, Hackathon, Meetup), and upcoming vs. past tabs.*
![Events Directory](public/screenshots/events-directory.png)

### 4. Event Detail & Shared Transitions
> *Shows event agenda, speaker profiles, venue information, and registration CTA.*
![Event Detail](public/screenshots/event-detail.png)

### 5. Team Directory
> *Displays Chapter Lead and Track Lead cards with expandable bios and domain filters.*
![Team Grid](public/screenshots/team-grid.png)

### 6. Dark Theme
> *Demonstrates the high-legibility dark mode color system across cards and typography.*
![Dark Mode](public/screenshots/dark-mode.png)

---

## ⚡ Key Features

- **Dynamic Search & Filtering:** Client-side, multi-criteria filtering on events and team members by track, keyword, and timeframe.
- **Shared Morph Transitions:** Event banners morph seamlessly between event cards and detail headers during navigation.
- **Modular Data Architecture:** All copy, events, team rosters, and community links live in typed TypeScript files under [`data/`](./data/), making content updates straightforward.
- **Full Accessibility (a11y):**
  - Accessible contrast ratios in both light and dark themes.
  - Visible `:focus-visible` rings with keyboard navigation support.
  - Hidden "Skip to content" link.
  - Comprehensive `prefers-reduced-motion` fallbacks across all animations.

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16 (App Router)](https://nextjs.org/) | Turbopack compilation, React Server Components, and Partial Prerendering |
| **Library** | [React 19](https://react.dev/) | Client & Server Component architecture |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Theme tokens, custom variants, and modern utility classes |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent, clean icon set |
| **Theming** | [next-themes](https://github.com/pacocoursey/next-themes) | System-aware dark/light theme persistence without layout shift |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | End-to-end type safety across events, team, and site metadata |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js:** `v20.x` or higher
- **Package Manager:** `npm`, `pnpm`, or `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/gdg-rvce-website.git
   cd gdg-rvce-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Project Structure

```text
├── app/
│   ├── events/
│   │   ├── [slug]/page.tsx      # Individual event detail pages
│   │   └── page.tsx             # Events directory with search & filters
│   ├── team/
│   │   └── page.tsx             # Team directory page
│   ├── globals.css              # Custom tokens, 3D tilt, transitions & scroll CSS
│   ├── layout.tsx               # Root layout, theme provider & font definitions
│   └── page.tsx                 # Home page (Hero, Pillars, Bento, Recap, CTA)
├── components/
│   ├── Avatar.tsx               # Accessible initials & photo avatar with Google accents
│   ├── EventCountdown.tsx       # Real-time event countdown timer
│   ├── EventsBrowser.tsx        # Search, filter, and tab state management
│   ├── HeroHeadlineScroll.tsx   # Scroll-driven hero headline scaling
│   ├── LogoPlaceholder.tsx     # Official brand logo lockup wrapper
│   ├── Navbar.tsx               # Responsive sticky navbar with active state tracking
│   ├── Reveal.tsx               # Zero-re-render scroll reveal wrapper
│   ├── StaggerGroup.tsx         # Staggered children reveal coordinator
│   ├── TeamGrid.tsx             # Team card grid with expandable bio drawers
│   ├── ThemeToggle.tsx          # Accessible dark/light mode toggle
│   ├── TiltCard.tsx             # Mouse-tracking 3D tilt client component
│   ├── TransitionLink.tsx       # View Transition navigation interceptor
│   └── ViewTransitionsTracker.tsx # DOM mutation sync for client transitions
├── data/
│   ├── events.ts                # Structured events dataset & helpers
│   ├── site.ts                  # Site metadata, links, and bento configuration
│   └── team.ts                  # Chapter leads & domain members dataset
├── lib/
│   ├── animation.ts             # Central animation constants & easing curves
│   └── styles.ts                # Accent classes and Google brand utility mappings
└── public/
    ├── gdg-logo.png             # Chapter emblem
    └── screenshots/             # Repository preview images
```

---

## 🧪 Verification & Building

To verify code quality and build for production:

```bash
# Type check with TypeScript compiler
npx tsc --noEmit

# Run ESLint
npm run lint

# Compile optimized production build
npm run build
```

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).

---

> **Disclaimer:** GDG RVCE is an independent student group. Activities and the opinions expressed on this website should in no way be linked to Google, the corporation.
