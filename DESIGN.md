# DESIGN.md - Developer Portfolio Specification

## 1. Visual Reference & Aesthetic
- Reference: Linear, Vercel, Rauno Freiberg, Paco Coursey, Lee Robinson.
- Owner: Shafikul Islam Marwan (`@Marwanthe0`), CSE Undergrad at JUST, Software & ML Engineer.
- Format: Centered high-craft editorial portfolio (`max-w-3xl`), flat surfaces, subtle 1px borders (`border-border`), generous whitespace.

## 2. Color System
- Neutral scale: Zinc
  - Background: `#ffffff` light / `#09090b` dark
  - Card / Surface: `#ffffff` light / `#09090b` dark with subtle `bg-muted/40` contrast states
  - Text: Zinc-950 light / Zinc-50 dark
  - Muted text: Zinc-500 light / Zinc-400 dark
  - Borders: Zinc-200 light / Zinc-800 dark
- Semantic:
  - Active / Availability / Completed: Emerald-500 (`bg-emerald-500`)
  - Error / Validation: Red-600 (`text-destructive`)
- BANNED: Purple/blue gradients, neon glows, glassmorphism blur layers, heavy drop shadows (`> shadow-xs`).

## 3. Typography & Layout
- Fonts: Geist Sans (prose & UI) + Geist Mono (dates, ratings, problem counts, code labels).
- Numbers/Dates/Ratings: Always `tabular-nums font-mono`.
- Spacing & Radius: 4px/8px grid (`rounded-lg` cards/containers, `rounded-md` buttons/pills/badges).
- BANNED: Em-dashes (`—`), emojis inside UI controls/navbars/headings/buttons, AI buzzwords.

## 4. Mandatory Engineering States
- Loading: Shimmering `Skeleton` loaders (`SkeletonProjectCard` during live GitHub sync).
- Empty State: Clean Lucide icon (1.5px stroke) + clear message + reset CTA.
- Error State: Clean inline error state with retry action when external API fails.
- Feedback: Sonner toasts for clipboard copy and Server Action form submission + inline Zod errors.
- Responsiveness: 375px mobile-safe, `Sheet` drawer navigation, tabular data converts to stacked cards on mobile, zero horizontal overflow.
