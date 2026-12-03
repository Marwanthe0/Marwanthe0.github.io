# UI & Engineering Standards - Portfolio Project

> AI agents must read this file before starting ANY UI-related task.
> Every component, page, and layout decision must comply with these rules.

---

## Design Philosophy

Target aesthetic: Minimalist, editorial engineering portfolio inspired by Linear, Vercel, Raycast, Rauno Freiberg, and Paco Coursey.
Responsive Bento layout (`max-w-6xl`), flat layered surfaces, subtle 1px borders, crisp typography, structured whitespace. No decorative noise, no AI marketing slop.

---

## Stack (Locked)

- Framework: Next.js 16 (App Router)
- Styling: Tailwind CSS v4
- Components: shadcn/ui + Radix / Base UI primitives
- Icons: Lucide React (stroke-width 1.5) + Custom SVG brand marks
- Fonts: Geist Sans (UI) + Geist Mono (data/code)
- Toast: Sonner

---

## Strict Negative Rules (BANNED)

- ❌ Em-dashes (`—`) anywhere in text, metadata, headings, or titles. Use `-`, `:`, or clean layout spacing.
- ❌ AI marketing buzzwords ("Disciplined Architecture", "Pixel-Accurate Craft", "Complete Edge States", "Digital Experiences", "Substantial", "Crafting").
- ❌ Emojis in buttons, navbars, headings, or UI elements.
- ❌ 3-column / 4-column generic "feature cards".
- ❌ Purple or blue gradient backgrounds.
- ❌ Glassmorphism / neon glow borders.
- ❌ Generic spinners (use Skeleton loaders instead).
- ❌ Wide stretched SaaS marketing hero fluff (use structured `max-w-6xl` engineering Bento grid with crisp density).

---

## Mandatory States

1. Loading State: Shimmering Skeleton loaders.
2. Empty State: Clean icon + concise message + action CTA.
3. Feedback: Sonner toast for interactive feedback (email copy, form submit).
4. Responsiveness: 375px mobile-safe, no horizontal scroll, Sheet drawer on small screens.
