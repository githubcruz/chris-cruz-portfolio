# Portfolio design system

The homepage is the visual source of truth. Preserve its typography, white dotted canvas, sidebar/mobile dock, and action styles on all portfolio pages. Use existing shared styles before adding new ones.

## Color

Tokens in `src/app/globals.css`:

| Token | Value | Purpose |
| --- | --- | --- |
| `--portfolio-brand` | #0072FF | Brand accent |
| `--portfolio-action-blue` | #0058C9 | Primary action and accessible accent text |
| `--portfolio-action-hover` | #0054C7 | Action hover |
| `--portfolio-surface` | #F7F8FA | Neutral surface |
| `--portfolio-border` | #E5E7EB | Subtle divider |
| `--portfolio-control-border` | #8793A1 | Control boundaries |
| `--portfolio-hover` | #EFF6FF | Light blue hover |
| `--portfolio-ink` | #17212B | Main text |
| `--portfolio-text-secondary` | #465568 | Supporting text |

The shared title color is #111827. Keep case-study artwork and experiment-specific brand colors distinct from portfolio navigation and actions.

## Typography

Google Sans Flex (`--font-display`) for display headings; Geist (`--font-geist-sans`) for reading text. Reuse `.portfolio-page-title` and `.portfolio-section-heading` with the shared MotionHeadline/HeroMotionHeadline where appropriate. Static headings are appropriate on utility pages. Respect reduced-motion preferences.

| Viewport | Page title size | Section title size |
| --- | --- | --- |
| Below 640px | clamp(2.125rem, 9vw, 2.5rem) | clamp(1.75rem, 7.4vw, 2.125rem) |
| 640–1023px | clamp(2.75rem, 5vw, 3.5rem) | clamp(2.25rem, 4.8vw, 2.75rem) |
| 1024px and above | clamp(3rem, 4.5vw, 4rem) | clamp(2.75rem, 3.4vw, 3rem) |

Shared heading weight is 600 and tracking is -0.045em; title line height is 1.08 (1.065 on desktop), section line height 1.12. Avoid local font-size and line-height overrides, including legacy case-study selectors.

## Actions and icons

Use `.portfolio-action` with `.portfolio-action--primary` or `.portfolio-action--secondary`. Standard pill buttons have a 48px minimum height; compact actions have a 44px minimum. Standard padding is 12px 24px, with an 8px icon gap and 14px/600 label. Keep primary text white against the action blue, and retain visible keyboard focus. Use consistent outline navigation icons (24px, 1.5px stroke) and action icons (16px, 1.5px stroke). Preserve authentic project and software brand marks.

## Responsive layout

Reuse shared gutters: below 640px, clamp(1rem, 5.5vw, 1.5rem); 640–1023px, clamp(1.5rem, 4.25vw, 2.5rem); 1024–1439px, clamp(2rem, calc(12.5vw - 6rem), 5rem). Preserve existing wide-desktop max widths.

At 1024px and above the sidebar reserves 220px; smaller screens use the mobile dock and 100px plus safe-area clearance. Preserve keyboard-focused controls above the dock. The homepage hero stacks on phones and uses two columns from 768px.

Keep global shared tokens and components in their existing source; use CSS modules for page-specific layout and media. Do not move legacy CSS indiscriminately, since cascade order affects the shared design system.

## Before merging a visual change

- Compare the homepage and new page at phone, tablet and desktop widths.
- Verify shared heading tokens, action variants, margins and navigation.
- Test keyboard focus, reduced motion, touch targets and responsive image layout.
- Run unit tests and the Next.js production build.
- Review deployed browser checks using [the quality-audit guide](portfolio-quality-audit.md). Automated accessibility results are not a substitute for manual assistive-technology testing.
