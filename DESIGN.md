# DESIGN.md - Developer Portfolio Specification

## 1. Visual Reference & Aesthetic
- Reference: Linear, Vercel, Raycast, Rauno Freiberg, Paco Coursey.
- Owner: Shafikul Islam Marwan (`@Marwanthe0`), CSE Undergrad at JUST, Software & ML Engineer.
- Format: Full-width Bento & editorial engineering layout (`max-w-6xl`), layered flat neutral surfaces, subtle 1px borders (`border-border`), structured multi-column desktop hierarchy.

## 2. Color System
- Neutral scale: Zinc
  - Light: Canvas `#fafafa`, Card `#ffffff`, Muted `#f4f4f5`, Border `#e4e4e7`, Text `#09090b`
  - Dark: Canvas `#09090b`, Card `#111114`, Popover `#151518`, Muted `#18181b`, Border `#27272a`, Text `#fafafa`
- Semantic:
  - Active / Availability / Completed: Emerald-500 (`bg-emerald-500`, `text-emerald-500`)
  - Error / Validation: Red-600 (`text-destructive`)
- BANNED: Purple/blue gradients, neon glows, glassmorphism blur layers, heavy drop shadows (`> shadow-xs`).

## 3. Typography & Layout
- Fonts: Geist Sans (prose & UI) + Geist Mono (dates, ratings, problem counts, section indices, code labels).
- Numbers/Dates/Ratings: Always `tabular-nums font-mono`.
- Spacing & Radius: 4px/8px grid (`rounded-lg` cards/containers, `rounded-md` buttons/pills/badges).
- BANNED: Em-dashes (`—`), emojis inside UI controls/navbars/headings/buttons, AI buzzwords.

## 4. Mandatory Engineering States
- Loading: Shimmering `Skeleton` loaders (`SkeletonProjectCard` during live GitHub sync).
- Empty State: Clean Lucide icon (1.5px stroke) + clear message + reset CTA.
- Error State: Clean inline error state with retry action when external API fails.
- Feedback: Sonner toasts for clipboard copy and Server Action form submission + inline Zod errors.
- Responsiveness: 375px mobile-safe, `Sheet` drawer navigation, tabular data converts to stacked cards on mobile, zero horizontal overflow.
