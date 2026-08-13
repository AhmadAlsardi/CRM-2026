# Smart Media Design System

Internal design system for **Smart Media** (Jordan / KSA), a 360° creative and digital marketing agency. This system supports the **Design Department Training Portal** — an internal employee onboarding and training product for Smart Media's design team.

## Sources

- Official website: https://smartmediajo.com/ (fetched live for brand voice, logo files, navigation structure, service list)
- `uploads/Screenshot 2026-08-10 133137.png` — official Smart Media logo (used verbatim as the brand mark, see `assets/logo-black-bg.png`)
- `uploads/ChatGPT Image Aug 10, 2026, 01_34_00 PM.png` — a reference design-spec sheet supplied by the user (colors, type scale, spacing, radii, components) — used as the primary source of truth for token values
- Written brief pasted by the user specifying exact color hexes, type ramp, spacing scale, radii, button/card/nav specs and training module names

No Figma file, codebase, or component library was attached. This system was authored from the brief + reference sheet + live site content, not reverse-engineered from production code.

## Components

Standard UI primitives sized to the training portal's needs (no source codebase defined an inventory, so a focused standard set was authored):

- **Button** (`components/forms/Button.jsx`) — primary / secondary / dark
- **Input** (`components/forms/Input.jsx`) — labeled text field
- **Card** (`components/core/Card.jsx`) — module/resource tile
- **Badge** (`components/feedback/Badge.jsx`) — completed / in progress / not started
- **ProgressBar** (`components/feedback/ProgressBar.jsx`)
- **StepIndicator** (`components/feedback/StepIndicator.jsx`)
- **Tabs** (`components/navigation/Tabs.jsx`)
- **NavItem** (`components/navigation/NavItem.jsx`) — dark sidebar link

### Intentional additions
All eight components above are additions beyond the brief's explicit component list, since no source defined a component inventory — sized to exactly what the training portal screens in this project use (no extras like Toast, Dialog, Tooltip were added since nothing here needs them yet).

## UI Kit

`ui_kits/training-portal/` — an interactive click-through recreation of the training portal: Home dashboard, Training module grid, a module detail/lesson screen, and Resources. See its own README for details.

## Index

- `styles.css` — root stylesheet, imports everything under `tokens/`
- `tokens/` — colors, typography, spacing, radius, shadows, fonts (Poppins via Google Fonts CDN)
- `components/` — forms/, core/, feedback/, navigation/ (see above)
- `ui_kits/training-portal/` — the training portal recreation
- `guidelines/` — foundation specimen cards (colors, type, spacing, radius, shadows, logo, icons)
- `assets/` — `logo-black-bg.png` (official Smart Media logo)
- `SKILL.md` — portable skill file for use in Claude Code

## Content fundamentals

Drawn from smartmediajo.com copy:

- **Tone**: confident, agency-polished, benefit-led. Headlines lead with the outcome ("Elevate Your Brand", "Creativity with a Smart Twist"), not the feature.
- **Person**: second person to prospects/clients ("your brand", "wherever you are"); first-person plural for the company ("we deliver", "our team"). For the internal training portal, address the employee directly in second person ("Welcome back, Sara", "Resume Module") — warm but not casual.
- **Casing**: Title Case for headlines and nav labels; sentence case for body copy and descriptions.
- **Numbers**: module numbers are always two digits, bold ("01 Getting Started"), matching the brief's module list — this is the system's one recurring "bold number" motif.
- **No emoji, no exclamation-heavy copy.** The site's copy is measured, not hyped — e.g. one exclamation mark total across the homepage.
- **No gamification language** — no "XP", "points", "badges", "levels". Status is described plainly: Completed / In Progress / Not Started.

## Visual foundations

- **Palette**: white and light-gray (`#F7F7F7`) surfaces dominate; black carries structure and typography weight; yellow (`#FFBF00`) is a controlled accent — used for active states, progress fill, primary buttons and module-active indicators only, never as a background fill for large areas.
- **Type**: Poppins throughout, geometric sans. Strong size contrast between display/headline and body — headlines are always bold (600–700), body is always regular (400).
- **Spacing**: strict 8px rhythm (4–96px scale). Desktop pages breathe with 40–64px horizontal padding; component internals use 16–24px.
- **Backgrounds**: flat color only — no gradients, no photography as backdrop, no patterns or textures. The one "image" surface is the dark hero/CTA block on the Home screen (solid black, not an image).
- **Borders**: 1px hairline, `#E5E5E5`, used generously to separate cards and sections instead of shadow.
- **Shadows**: none-to-barely-there. Reserved for true elevation (a value ladder exists — `--shadow-1/2/3` — but the default card and button have no shadow at all).
- **Radius**: small (6px) for chips/dots, 8px for inputs and buttons, 12px for cards, 16px as the cap for large containers (hero blocks). Never pill-shaped, except the progress track/fill.
- **Hover**: cards and nav items shift border/background to yellow-tinted, never a color darken/lighten of the base color. Links go from black to yellow on hover.
- **Press/active**: sidebar active state is a persistent 3px yellow left rule + a 12%-opacity yellow wash background, not a shrink or color-invert.
- **Animation**: none decorative. Only functional transitions (150–300ms ease) on hover/focus border and progress-bar width changes.
- **Transparency/blur**: none used — no glassmorphism, no backdrop blur anywhere in the brief or reference sheet.
- **Imagery color vibe**: not applicable — the brief specifies no photography for this internal product; the marketing site itself favors clean product/project photography, not stylized filters.
- **Layout**: persistent left sidebar (dark) on desktop; content area is white with a top bar (page title + avatar). No fixed/sticky secondary chrome beyond the sidebar and top bar.

## Iconography

No icon codebase or SVG sprite was provided. **Substituted Lucide icons via CDN** (`unpkg.com/lucide`) as the closest match to the brief's "simple modern outline icons, ~1.5–2px stroke" spec — same outline weight and geometric style as the reference sheet's icon row (home, book, clock, folder, file, link, play, user, briefcase, calendar, check). Default icon color is black; active/accent state uses Smart Media yellow (see `guidelines/icons.card.html`). No emoji or unicode-glyph icons are used anywhere in this system, matching the brief's explicit "no emoji" instruction. **Flag: if Smart Media has its own icon set, please share it and this substitution will be replaced.**

## Logo

The only real brand asset provided is `assets/logo-black-bg.png` (the "Smart Media" wordmark with a yellow play-style accent, on black), copied verbatim from the user's upload and matching the wordmark used as `White-Logo.png` on smartmediajo.com. No other logo lockups (horizontal/stacked, light-background version, favicon) were provided — this system reuses the single asset as-is; a white-background lockup was not fabricated.

## Caveats

- **No Figma file or codebase was attached** — all components, tokens and the UI kit were authored from the written brief, the reference image, and the live marketing site's copy/structure, not from Smart Media's actual product code.
- **Poppins is loaded from Google Fonts CDN** (`tokens/fonts.css`), not shipped as local font files — no `.woff2` binaries were provided.
- **Icons are a Lucide CDN substitution** — flagged above.
- **Only one logo asset exists** — a single small PNG lockup on black. No light-background, horizontal, or icon-only lockup was available.
