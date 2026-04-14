# Design Brief

## Direction

Student Budget Clarity — A cost-conscious money tracker with strong visual hierarchy for spending categories and mobile-first accessibility that makes financial awareness immediate and empowering.

## Tone

Clean, friendly, practical; supportive without condescension; slightly warm to offset fintech sterility for Gen-Z students learning financial responsibility.

## Differentiation

Color-coded spending categories using five distinct chart colors prominently in transaction cards and dashboard breakdown, creating instant visual recognition of spending patterns without jargon.

## Color Palette

| Token           | OKLCH         | Role                           |
| --------------- | ------------- | ------------------------------ |
| background      | 0.99 0.005 240 | Cool off-white, light mode     |
| foreground      | 0.18 0.015 240 | Deep blue-grey text            |
| card            | 1.0 0.002 240 | Pure white card surfaces       |
| primary         | 0.42 0.16 240 | Trustworthy navy blue          |
| secondary       | 0.58 0.18 140 | Success green for savings      |
| accent          | 0.65 0.14 25  | Warm coral for warnings        |
| chart-1         | 0.58 0.19 200 | Turquoise (transport)          |
| chart-2         | 0.65 0.21 155 | Teal (utilities)               |
| chart-3         | 0.68 0.18 100 | Amber (food)                   |
| chart-4         | 0.62 0.2 25   | Coral (entertainment)          |
| chart-5         | 0.72 0.16 120 | Sage (shopping)                |

## Typography

- Display: Space Grotesk — confident, modern headings for dashboard titles and section labels
- Body: Satoshi — clean sans-serif for transaction lists, descriptions, and form labels
- Mono: JetBrains Mono — numeric values, amounts, code-like precision for financial figures
- Scale: hero `text-4xl md:text-5xl font-bold`, h2 `text-2xl md:text-3xl font-semibold`, label `text-sm font-semibold tracking-wide uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Subtle card shadows (0 2px 8px for comfort, 0 8px 24px for elevated states) create minimal visual hierarchy; surfaces breathe with plenty of white space rather than relying on heavy effects.

## Structural Zones

| Zone        | Background             | Border              | Notes                                        |
| ----------- | ---------------------- | ------------------- | -------------------------------------------- |
| Header      | primary/primary-dark   | none                | Navy header with white text, logo + nav      |
| Dashboard   | background             | —                   | Main content area, alternating card zones    |
| Category    | chart-* or muted/30    | 1px border-border   | Each transaction type has color signature    |
| Transaction | card with shadow-card  | 1px border-border   | Spacious rows, category badge, amount        |
| Footer      | muted/10               | 1px border-t        | Subtle divider, copyright/links              |

## Spacing & Rhythm

Cards and sections use 1.5rem gaps; transaction rows 1rem padding internal; category badges 0.5rem margins — dense enough for mobile scanning, spacious enough to avoid clutter on tablet/desktop.

## Component Patterns

- Buttons: rounded-lg, primary navy on hover (shadow-card), secondary green for save/confirm, destructive coral for delete
- Cards: rounded-lg, bg-card with shadow-card, 1px border-border, flexible grid layout
- Badges: rounded-full, category colors (chart-1 through chart-5), text-xs font-semibold, inline with category name
- Input: rounded-md, bg-muted, border-input focus:ring-2 ring-primary, font-mono for amount fields

## Motion

- Entrance: fade-in 0.3s for page load, slide-up 0.3s for transaction cards
- Hover: transition-smooth 0.3s on buttons, card shadows elevate on hover
- Decorative: subtle pulse on high-importance metrics (total spend, savings), none on forms

## Constraints

- No decorative gradients or glow effects
- Max 3 columns on desktop, 1 column on mobile (container queries)
- All text >= 14px on mobile, >= 16px on desktop (accessible sizing)
- Chart labels and legend auto-stack on mobile

## Signature Detail

Category color coding persists across every transaction view, making spending patterns scannable at a glance without reading text — a decisive shift from generic financial apps that rely on tables and typography alone.
