# GDG RVCE Website Brief

A website for a student community called **GDG RVCE** (a Google Developer Group chapter at RV College of Engineering).

## Goal
- A modern, responsive website with 3 pages:
  - **Home**
  - **Events** (a list plus one event detail page)
  - **Team**
- Sample, made-up content only.
- **No** backend, **no** analytics, **no** RSVP or interest counters, **no** attendee lists, **no** comments, **no** login, **no** live chat.

## Tech
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Icons:** `lucide-react`
- **Fonts (`next/font/google`):**
  - `Newsreader` (headings)
  - `Inter` (body)
  - `JetBrains Mono` (small labels)
- **Theme switching (`next-themes`):**
  - Light and dark modes
  - Default follows the system
  - No flash on load

## Design
- Minimal and clean with bento-grid tiles.
- Calm, warm, and spacious, like Claude's own interface:
  - Warm off-white paper background
  - Big serif headlines
  - Quiet sans body text
  - Soft rounded corners
  - Thin borders
  - Very light shadows
- Google's four colours (blue, red, yellow, green) are accents only: small pills, dots, tags, buttons, underline highlights.
- Friendly, open, developer-focused tone.
- Never claim to be an official Google product.
- Never redraw or imitate the GDG logo: use a plain placeholder component called `LogoPlaceholder` that can be swapped for the official file later.

## Rules
- Mobile-first and responsive.
- Accessible: readable contrast, visible focus rings, alt text, `aria-label`s, a skip-to-content link, respect `prefers-reduced-motion`.
- All content comes from files in `/data` so it is easy to edit.
