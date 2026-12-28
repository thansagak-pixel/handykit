# HandyKit design

HandyKit is a calm, practical utility kit. The visual language should feel useful and trustworthy, not gamified or cluttered.

## Brand

- Name: HandyKit
- Personality: clear, friendly, efficient, private
- Primary action: choose a tool
- Secondary action: copy or reset a result

## Color tokens

### Light

- Background: `#F5F7FA`
- Surface: `#FFFFFF`
- Muted surface: `#EEF2F6`
- Text: `#14202B`
- Muted text: `#566270`
- Border: `#D8DFE7`
- Accent: `#0B6B66`
- Accent text: `#FFFFFF`
- Accent soft: `#DFF0ED`
- Success: `#176B3A`
- Warning: `#8A5300`
- Danger: `#B42318`

### Dark

- Background: `#0B1114`
- Surface: `#121B20`
- Muted surface: `#182329`
- Text: `#E9F0F3`
- Muted text: `#A9B6C0`
- Border: `#2A3840`
- Accent: `#7FE0D2`
- Accent text: `#062320`
- Accent soft: `#173B37`
- Success: `#8BE0A8`
- Warning: `#F3C77D`
- Danger: `#FF9B90`

### Contrast notes

- Dark body text on the light background is very high contrast.
- Muted body text should remain at least WCAG AA on both surfaces.
- White on the light accent and dark text on the dark accent are both designed to exceed AA for normal text.
- Never rely on color alone for status or errors; include text.

## Typography

- Sans: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- Mono: `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`
- Base size: 1rem at 16px minimum, line-height 1.55
- Display: responsive clamp, no more than 3.25rem on large screens
- Body measure: about 68 characters for long-form content
- Results and code: monospace for scanability

## Spacing and shape

- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Radius: 10px small, 16px controls, 24px cards, 999px pills
- Borders: 1px, low contrast, never the only signal for state
- Shadows: soft and sparse; avoid heavy elevation
- Touch targets: at least 44px high
- Focus: 3px outline with 2px offset, visible in both themes

## Layout

- Max content width: 1120px
- Reading width: 680px for prose and form guidance
- Mobile first: one column, generous tap targets, no horizontal scrolling
- Tablet/desktop: two-column hero, card grids, and side-by-side tool panels where useful
- Header stays compact; navigation should not disappear into an unresolved menu on small screens

## Components

- Primary button: accent background, high-contrast label, 48px minimum height
- Secondary button: surface background, border, text color
- Quiet action: underlined or subtle text, still 44px target
- Textareas: full width, resize vertically, generous line height, clear focus
- Cards: surface background, 1px border, subtle radius; no fake shadows or badges
- Results: surface-2 or accent-soft background, strong value, calm detail
- Status: calm neutral by default, success/error with explicit text and icon where useful

## Motion

- Short, subtle transitions only
- Respect `prefers-reduced-motion`
- No autoplaying animation or motion that delays reading

## Privacy and content rules

- No fake reviews, ratings, user counts, or statistics
- No analytics or tracking by default
- No external fonts, images, or scripts
- All tool processing stays in the browser
- Advertising is disabled and reserved, not faked
