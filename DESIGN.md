# DESIGN.md - Developer Portfolio Specification

## 1. Visual Reference & Aesthetic
- Reference: Linear, Vercel, Rauno Freiberg, Paco Coursey, Lee Robinson.
- Format: Centered high-craft editorial portfolio (`max-w-3xl`), NOT a generic stretched B2B SaaS landing page.
- Surfaces: Flat neutral surfaces, subtle 1px borders (`border-zinc-200 dark:border-zinc-800`), generous whitespace.

## 2. Color System
- Neutral scale: Zinc
  - Background: White (`#ffffff`) light / Zinc-950 (`#09090b`) dark
  - Text: Zinc-900 light / Zinc-100 dark
  - Muted text: Zinc-500 light / Zinc-400 dark
  - Borders: Zinc-200 light / Zinc-800 dark
  - Active/Hover: Zinc-100 light / Zinc-900 dark
- Accent / Semantic:
  - Online / Active status: Emerald-500 (`bg-emerald-500`)
  - Danger / Error: Red-600
- BANNED: Purple/blue gradients, neon glows, glassmorphism blur layers.

## 3. Typography
- Fonts: Geist Sans (prose & UI) + Geist Mono (dates, code, numbers).
- Numbers/Dates: Always `tabular-nums font-mono`.
- BANNED: Em-dashes (`—`). Use standard hyphens (`-`), colons (`:`), or layout spacing.

## 4. Anti-Slop Negative Rules
- NO AI marketing jargon (e.g. "Disciplined Architecture", "Pixel-Accurate Craft", "Crafting Digital Experiences").
- NO generic 3-column or 4-column "feature cards".
- NO emojis inside UI controls, navbars, headings, or buttons.
- NO drop shadows heavier than `shadow-xs`.
- NO stretched wide containers (`max-w-6xl` banned for personal profile; use `max-w-3xl`).

## 5. Mandatory Engineering States
- Loading: Shimmering Skeleton loaders (`Skeleton` primitive).
- Empty State: Clean icon + descriptive text + reset CTA.
- Feedback: Sonner toasts for copy/submit actions.
- Responsiveness: 375px mobile-safe, Sheet drawer for mobile navigation, no horizontal overflow.
