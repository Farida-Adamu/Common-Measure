# Handoff: A Common Measure — Marketing Site

A 3-page editorial marketing site for **A Common Measure**, a Paris-based
research studio. Quiet, type-led, neutral with a single lime accent.
The design is **high-fidelity** — colors, type, spacing, and interactions
are intended to be implemented exactly as shown.

---

## About the design files

The files in this bundle are **design references created in HTML** —
prototypes that show intended look and behavior. They are not production
code to copy directly.

Your task is to **recreate these HTML designs in the target codebase's
existing environment** (React, Next.js, Astro, plain HTML, etc.), using
its established patterns, component library, and routing conventions.
If no environment exists yet, choose whatever framework best fits the
project — the design has no framework requirements.

The Babel / inline React used in the prototype is purely a prototyping
convenience; production should use a normal build pipeline.

---

## Fidelity

**High-fidelity.** All colors, font sizes, spacing values, animation
timings and copy below are final. Match them exactly. Placeholder
content (project tiles, About body copy) is clearly marked and will be
replaced by the client.

---

## Pages

1. **Homepage** — `Homepage.html`
2. **Case Studies** — `Case Studies.html`
3. **About** — `About.html`

A persistent header (wordmark + circular hamburger) and a full-bleed
overlay menu appear on every page. A ghost-type footer ("common /
measure") closes every page.

---

## Design tokens

### Color

| Token            | Value                     | Usage                                              |
|------------------|---------------------------|----------------------------------------------------|
| `--ivory`        | `#F4EFE7`                 | Page background, default surface                   |
| `--lime`         | `#BFCC52`                 | Accent — services section, CTA, contact block, pills, diamond marks |
| `--lime-deep`    | `#A8B544`                 | Hover state for lime surfaces                      |
| `--charcoal`     | `#1B1B1B`                 | Body text, headings, CTA arrow chip                |
| `--muted`        | `rgba(27,27,27,0.48)`     | Secondary text (subtitles, breadcrumbs, meta)      |
| `--hairline`     | `rgba(27,27,27,0.11)`     | Default 0.5px divider                              |
| `--hairline-strong` | `rgba(27,27,27,0.14)`  | Section-level dividers                             |
| `--ghost`        | `rgba(27,27,27,0.07)`     | Giant footer ghost type                            |

Placeholder swatches used on Case Studies thumbs:
`#A8B544`, `#C7D266`, `#9CAA3F` — lime family, slightly varied for rhythm.

### Typography

Both families are loaded from Google Fonts:
```
Inter: 400, 500, 600, 700, 800
Playfair Display: italic 400, 500, 600
```

- **Inter** — all UI text, labels, body copy, ghost footer
- **Playfair Display Italic** — display headings, the "rhetorical"
  emphasis inside Inter sentences (e.g. *instruments*, *stories*),
  serif numerals on counters, About lead quote

Letter-spacing is generally negative on display (`-0.012em` → `-0.02em`)
and slightly positive on uppercase eyebrows (`+0.12em` → `+0.14em`).

### Spacing scale

The single horizontal padding token is:
```
--pad: clamp(20px, 3.5vw, 56px);
```
applied to nav, sections, lists, contact block.

Vertical section padding uses `clamp()` consistently — typical pattern:
```
clamp(40px, 6vw, 84px)   /* small section gap */
clamp(56px, 8vw, 110px)  /* section padding */
clamp(80px, 12vw, 180px) /* page-head top space */
```

### Borders & radii

- All dividers are **0.5px** — never 1px. Use `border: 0.5px solid` (or
  `1px` at `transform: scaleY(0.5)` if the platform won't render 0.5px).
- Card / CTA radius: 10–12px (driven by the size preset on the CTA)
- Thumbnail radius: 2px (intentionally near-square)
- Pills: `border-radius: 999px`
- Buttons (menu): 999px (perfect circle, 40×40px)

### Animation

| Element            | Duration | Easing                                | Property            |
|--------------------|----------|---------------------------------------|---------------------|
| Accordion expand   | 450ms    | `cubic-bezier(.2,.7,.2,1)`            | `max-height`        |
| Accordion + → ×    | 350ms    | `cubic-bezier(.2,.7,.2,1)`            | `transform: rotate(45deg)` |
| CTA arrow nudge    | 250ms    | `ease`                                | `transform: translateX(3px)` |
| Menu overlay       | 300ms    | `ease`                                | `opacity`           |
| Card / row hover   | 250ms    | `ease`                                | `background`, arrow `transform` |
| Ticker marquee     | 38s      | `linear`, infinite                    | `transform: translateX(0 → -50%)` |

The ticker pauses on `:hover`.

---

## Shared chrome (all pages)

### Sticky header

- Container: `padding: 22px var(--pad);` flex row, justify-between
- Left: **wordmark** — two stacked lines
  - Line 1: "A Common Measure" — Inter 700, 13.5px, `letter-spacing: 0.08em`, uppercase
  - Line 2: "Research Studio" — Playfair italic 400, 14px, `--muted`
- Right: **menu button** — 40×40 circle, 0.5px hairline border, two
  stacked 14×1.25px charcoal bars at 4px gap; hover fills 4% black and
  darkens border to 22%.
- On scroll past 8px, the header gains a 0.5px bottom hairline border
  (only — no shadow, no background change).

### Menu overlay (full ivory page)

- Opens from header button → `fixed inset:0; z-index:100; opacity 0→1 over 300ms`
- Top: same wordmark on left, 40×40 circular close (× drawn with two
  rotated 16×1.25px bars)
- Body grid: `2fr | 1fr`
  - Left column — link list (vertical, 6px gap):
    1. **Index** → `Homepage.html`
    2. **Case Studies** → `Case Studies.html`
    3. **About** → `About.html`
    4. **Contact** → `mailto:hello@commonmeasure.studio`
    Each link is Playfair italic 500, `clamp(40px, 7vw, 96px)`, letter-spacing `-0.015em`. Hover shifts 8px right and recolors to `--lime-deep` over 200ms.
  - Right column — meta blocks (Inter 13, `--muted`):
    - **Studio** — `12 rue de la Roquette, 75011 Paris, France`
    - **Contact** — `hello@commonmeasure.studio`
    - **Office hours** — `Mon — Fri, 09:00 — 18:00 CET`
- Escape key closes the overlay.

### Ghost footer (all pages)

- Two stacked words rendered as enormous Inter 800 in `--ghost`:
  - Top: "common"
  - Bottom: "measure"
- Font size: `clamp(180px, 28vw, 460px)`, line-height `0.82`,
  letter-spacing `-0.045em`, horizontally centered, no wrap.
- A single 12px lime dot sits at top-right of the footer block.
- Footer height: `clamp(260px, 30vw, 420px)` on Homepage; pages with
  more content close earlier — match each page's existing value.

---

## Page 1 — Homepage

`data-screen-label`s in source: `01 Hero`, `02 Services`, `04 Ticker`,
`05 About`, `06 Footer`. (No `03` — Selected Work was removed at the
client's request; do not add it back.)

### 01 Hero

- Grid: `1fr | var(--cta-col)` (right column ~280px min) — bottom-aligned.
- Top padding: `clamp(80px, 14vw, 220px)`. Min-height: `78vh`.
- **Headline** (left):
  - Copy: "We design *instruments* and craft *stories* through which institutions come to understand the world, and act on what they find."
  - *instruments* and *stories* are Playfair italic 500; rest is Inter 700.
  - Inter size: `clamp(26px, 3.4vw, 46px)`, line-height `1.16`, `letter-spacing: -0.018em`, `max-width: 26ch`, `text-wrap: balance`.
- **CTA card** (right, "compact" preset is the shipped default):
  - Background `--lime`, charcoal text, `padding: 16px 20px`, radius `10px`, min-height `72px`
  - Label "Get in Touch" — Inter 600, 16px, `letter-spacing: -0.01em`
  - Arrow chip: 34px charcoal circle, lime 18px arrow (NE/right glyph drawn in SVG)
  - Whole card is a link → `mailto:hello@commonmeasure.studio`
  - Hover: background → `--lime-deep`; arrow translates +3px on X
- The CTA has three size presets — `compact` (default), `regular`, `large`. Ship `compact`. Other presets exist only because of the live Tweaks panel and can be omitted in production.

### 02 Services (accordion)

- Full-bleed lime section. `padding: clamp(40px, 6vw, 80px) var(--pad) clamp(56px, 8vw, 110px)`.
- Header row: eyebrow "OUR PRACTICE" (Inter 600, 12px, +0.14em, uppercase, with a 16×1.5px charcoal bar before it). Bottom-bordered by a 0.5px `--hairline-strong`. **No count on the right.**
- Four rows. Each row:
  - Border-bottom 0.5px `--hairline-strong`
  - Trigger button (full-width, 28px vertical padding):
    - Name — Playfair italic 500, `clamp(26px, 3vw, 38px)`, line-height 1.1
    - Right icon — 28×28 plus drawn with two 1.5px bars; rotates 45° → × when row opens
  - Body — animates from `max-height: 0` to its scroll height with a 450ms cubic-bezier ease; padding `4px 4px 36px`. Grid `1.1fr | 1fr` with `clamp(20px, 4vw, 80px)` gap.
    - Left: description paragraph, 16.5px, line-height 1.55, color `rgba(27,27,27,0.78)`, `max-width: 56ch`.
    - Right: numbered sub-services list (10px gap, no bullets). Each item has a 22px-wide tabular index "01", "02"… in Inter 600 11px +0.1em uppercase at 55% black, followed by 14px label at 82% black.
- **Single-open behavior** — only one row open at a time; clicking the open row closes it; default state on load = first row open.

#### Service content (final)

| # | Name              | Description (final copy)                                                                                                                                                                  | Sub-services                                                                              |
|---|-------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| 1 | Research Design   | We translate consequential questions into rigorous, fundable research programs. Mixed-method study design, sampling strategy, and instrument development built to withstand scrutiny — and to surface findings that move decisions. | Study design & methodology · Survey instrument design · Qualitative protocols · Sampling & ethics review |
| 2 | Inquiry           | Fieldwork and analysis carried out by senior researchers. We work directly with communities, archives, and institutional partners — collecting evidence that is precise, contextual, and accountable to the people it concerns. | Fieldwork & interviews · Quantitative analysis · Document & policy review · Synthesis & sense-making |
| 3 | Data Design       | We turn data into legible, defensible artifacts: dashboards, indices, visual essays, and printed reports. Every chart we publish is editorially edited — built to clarify, not to perform. | Indicators & indices · Editorial visualisation · Dashboards & tools · Print & report design |
| 4 | Knowledge Systems | Long-term infrastructure for organisations that produce knowledge as their core output. Taxonomies, internal databases, and publishing pipelines — designed so that what you learn today is still useful in ten years. | Taxonomy & data models · Internal databases · Publishing pipelines · Documentation & training |

### 04 Ticker

- Single horizontal bar; ivory background, top and bottom 0.5px hairlines.
- **Left label "WHO WE WORK WITH"** — ivory background (matches the section), 18×26px padding, Inter 700 13px +0.12em uppercase, charcoal text, 14px gap before label, prefixed by an 8×8 lime square rotated 45° (a diamond). 0.5px right hairline separator.
- **Track** — flex 1, overflow hidden. Two 48px-wide ivory→transparent fades cover the left and right edges (`::before`/`::after` on the track).
- **Strip** — duplicated list of items animated `translateX(0 → -50%)` linearly over 38s; pauses on hover.
- Each item: Inter 600 13px +0.12em uppercase, color `rgba(27,27,27,0.66)`, 18px vertical padding, 36px horizontal padding, 28px gap between the lime diamond and the label.
- **Final item list** (exact, in this order):
  1. Foundations
  2. Development Institutions
  3. Civil Society
  4. Design Studios
  5. Think Tanks

### 05 About teaser

- Ivory section, `padding: clamp(36px, 5vw, 64px) var(--pad)`. Flex
  row, space-between. **No divider line between this section and the footer.**
- Left: italic quote — "A collective working at the intersection of data and communication." — Playfair italic 400, `clamp(20px, 2.1vw, 30px)`, line-height 1.25, `max-width: 22ch`.
- Right: "ABOUT THE STUDIO ↗" — Inter 700 13px +0.12em uppercase, 1.5px lime bottom border, 6px bottom padding. Hover swaps border to charcoal; arrow translates +2px/-2px.
- Links to `About.html`.

### 06 Footer
Shared ghost footer described above.

---

## Page 2 — Case Studies

`data-screen-label`s: `01 Header`, `02 List`, `03 Contact`, `04 Footer`.

### 01 Header

- `padding: clamp(80px, 12vw, 180px) var(--pad) clamp(40px, 6vw, 72px);`
- Grid `1.4fr | 1fr`, bottom-aligned, with a 0.5px hairline at the bottom.
- Left:
  - Breadcrumb (Inter 600 11.5px +0.12em uppercase, `--muted`): `Index / Case Studies` (Index is a link)
  - Title "Case / studies" — Playfair italic 500, `clamp(48px, 8vw, 112px)`, line-height 0.98, `letter-spacing: -0.02em`. Rendered as `Case<br>studies`.
- Right: lede paragraph (Inter 400, `clamp(15px, 1.2vw, 18px)`, line-height 1.5, max-width 42ch, color 78% black). Final copy below.

### 02 List

- Section-head row: eyebrow "RECENT & ONGOING" (with the same 16×1.5px **lime** bar marker — note: lime, not charcoal, distinct from Services). 0.5px hairline-strong bottom border.
- Each row is a full-width link with grid columns: `minmax(220px, 22%) | 1fr | auto`, 22px vertical padding, 0.5px hairline-strong bottom border, charcoal text.
- Each row "bleeds" its hover background `--pad` outwards via a `::before` pseudo-element positioned `inset: 0 calc(-1 * var(--pad))`. On hover the background tints `rgba(191,204,82,0.10)`.
- **Thumbnail** (left): 120px height, 16:9 aspect, lime-family fill with a 38°-rotated diagonal-stripe pattern (5–7px stroke at 5–7% black). Bottom-left mono caption "— Project still" in 9.5px JetBrains Mono / monospace fallback, 55% black.
- **Main** (center): vertical 6px gap:
  - "No. 01 · 2025 — ongoing" — first part Inter 600 12px uppercase +0.1em `--muted`, second part Playfair italic 14px no-transform.
  - Title — Playfair italic 500, `clamp(26px, 3.2vw, 44px)`, line-height 1.05.
  - Client/subtitle — Inter 400 14.5px, 66% black.
- **Meta** (right): horizontal 20px gap:
  - Tags (lime pills) wrapped, right-aligned, max-width 280px
  - 36×36 NE arrow chip (no chip — just the SVG icon)
- Hover: row tint as above, arrow recolors to `--lime-deep` and shifts `translate(3px, -3px)`, thumbnail gains a lime gradient overlay.

#### List content (final)

All three are placeholders the studio is using until they have real
case studies. **Do not invent fake clients.**

| # | Year line          | Title                                          | Subtitle                              | Tags                              |
|---|--------------------|------------------------------------------------|----------------------------------------|-----------------------------------|
| 01 | 2025 — ongoing    | A method, not yet a portfolio                  | Internal — a note on starting out      | Research Design · Studio          |
| 02 | Open brief        | Looking for our first collaborator             | Reserved — your project here           | Inquiry · Data Design             |
| 03 | In preparation    | A field guide we're writing as we go           | Studio publication — forthcoming       | Knowledge Systems · Editorial     |

### 03 Contact

- Full-bleed lime band. Grid `1.2fr | 1fr`, vertically centered, `clamp(56px, 8vw, 110px)` vertical padding.
- Left: Playfair italic 500 heading, `clamp(32px, 4.4vw, 64px)`, max-width 16ch — final copy: "Have a question that deserves a careful answer?"
- Right (justify-self end): mailto link. Inter 600 `clamp(18px, 1.6vw, 22px)`, charcoal, 1.5px charcoal bottom border, 8px bottom padding, with a `↗` glyph that translates `(3px, -3px)` on hover.
- Mailto target: `hello@commonmeasure.studio`.

### 04 Footer
Shared ghost footer.

---

## Page 3 — About

`data-screen-label`s: `01 Header`, `02 Lead`, `03 Body`, `04 At a glance`, `05 Contact`, `06 Footer`.

### 01 Header
- `padding: clamp(80px, 12vw, 180px) var(--pad) clamp(32px, 5vw, 60px);`
- Breadcrumb `Index / About`
- Title "About" — Playfair italic 500, `clamp(48px, 9vw, 132px)`, line-height 0.96.

### 02 Lead (the studio quote)
- Grid `0.32fr | 1fr` with `clamp(24px, 5vw, 96px)` gap, 0.5px hairline top border.
- Left column: sticky label (top: 100px) — Inter 600 11.5px +0.14em uppercase `--muted`, prefixed by a 16×1.5px lime bar marker.
  Label text: "The studio".
- Right column: lead quote, Playfair italic 500, `clamp(28px, 3.4vw, 52px)`, line-height 1.18, max-width 22ch.
  **Final copy** (verbatim — the client provided this):
  > Common Measure is a research studio in Paris integrating the *shared experimental character of design.* We believe research that cannot be communicated is not yet complete.

  The phrase "shared experimental character of design" is highlighted with a **lime marker underline** drawn as a CSS background gradient stopping at 62% height (so it sits behind the bottom 38% of the line like a highlighter swipe), using `rgba(191,204,82,0.55)`, with `padding: 0 0.04em` so it extends slightly past the glyphs.

### 03 Body ("What we do")
- Same `0.32fr | 1fr` grid pattern with hairline top.
- Left label: "What we do".
- Right: a dashed-border placeholder block (22/24px padding, 0.5px dashed `rgba(27,27,27,0.22)`, 4px radius) containing:
  - Inter 600 11px uppercase eyebrow "Copy in progress"
  - Playfair italic 17px line about more text coming soon.
- **This is a known placeholder** — the client will supply real copy. Implementation should keep the same column structure; replace the dashed block with real paragraphs styled at `clamp(16px, 1.15vw, 19px)`, line-height 1.65, color 82% black, max-width 60ch.

### 04 At a glance
- Same column pattern. Left label "At a glance".
- Right: 2-column grid (`gap: 28px 48px`) of small fact cells:
  - "Founded" — `2025, in Paris`
  - "Disciplines" — `Research, data design, knowledge systems`
  - "Working languages" — `English & French`
  - "Currently" — `Open to first collaborators`
- Each cell: Inter 600 11px +0.12em uppercase `--muted` key, followed by a Playfair italic 500 value at `clamp(22px, 2vw, 30px)`, max-width 22ch.

### 05 Contact
Same component as on Case Studies — lime band with heading + mailto.
About-page heading copy: "Tell us what you're trying to understand."

### 06 Footer
Shared ghost footer.

---

## Responsive behavior

Single mobile breakpoint at `max-width: 900px`:
- Hero: collapses to single column, reduced top padding.
- Services accordion body: stacks description over sub-list (`1fr`).
- Case Studies header: collapses to single column, top-aligned.
- Case Studies rows: stack thumb / main / meta into a vertical column; thumb grows to 200px height.
- About lead/body/at-a-glance: collapse to single column; sticky label becomes static.
- Menu overlay body: single column.
- Contact band: single column, mailto justifies start.

There is no tablet breakpoint — the design fluid-clamps between 900px and the full design width.

---

## State management

- **Services accordion** — single integer state ("which row index is open", -1 if all closed). Default 0 (first open).
- **Menu overlay** — boolean open/closed; locks body scroll while open; closes on Escape.
- **Sticky nav border** — boolean derived from `window.scrollY > 8`; only used to toggle the bottom hairline.
- **Ticker** — pure CSS animation; no JS state.

No data fetching is needed for any page in this scope. Future
versions will populate the Case Studies list from a CMS — at that
point each row should accept `{ number, yearLine, title, subtitle,
tags[], thumbColor }` and render the same row component.

---

## Assets

- **Fonts** — Inter and Playfair Display, both loaded from Google Fonts. No self-hosted asset files.
- **No images.** Project thumbnails are drawn as solid lime swatches with a CSS-generated diagonal stripe SVG pattern — when real case studies arrive they will replace these with actual project stills.
- **No icon library.** All icons (menu bars, accordion +, NE arrow, close ×) are drawn inline either as SVG or with two absolutely-positioned bars. List of icons used:
  - Menu hamburger — two stacked 14×1.25px bars
  - Close × — two rotated 16×1.25px bars
  - Accordion + → × — two crossed bars, container rotates 45°
  - CTA right arrow (hero) — SVG `M4 9h10M9 4l5 5-5 5`, 18×18
  - NE arrow (work rows, case studies, about-link suffix) — SVG `M10 22L22 10M22 10H12M22 10V20`, 32×32 (rendered 36×36 on rows)
  - Lime diamond (ticker items, ticker label, sub-section markers) — 8×8 lime square rotated 45°

---

## Copy reference (all final, client-supplied)

| Where                                  | Copy                                                                                                                      |
|----------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| Wordmark line 1                        | A Common Measure                                                                                                          |
| Wordmark line 2                        | Research Studio                                                                                                           |
| Hero                                   | We design *instruments* and craft *stories* through which institutions come to understand the world, and act on what they find. |
| CTA                                    | Get in Touch → `mailto:hello@commonmeasure.studio`                                                                        |
| Services eyebrow                       | OUR PRACTICE                                                                                                              |
| Ticker label                           | WHO WE WORK WITH                                                                                                          |
| Ticker items                           | Foundations · Development Institutions · Civil Society · Design Studios · Think Tanks                                     |
| Homepage quote                         | A collective working at the intersection of data and communication.                                                       |
| About lead                             | Common Measure is a research studio in Paris integrating the *shared experimental character of design.* We believe research that cannot be communicated is not yet complete. |
| Case Studies lede                      | A working catalogue of the research, data, and publishing projects we take on — selected for what they reveal about method, not for prestige. Each entry traces the question we were asked, the instruments we designed, and what the work made visible. |
| Case Studies contact heading           | Have a question that deserves a careful answer?                                                                           |
| About contact heading                  | Tell us what you're trying to understand.                                                                                 |
| Email                                  | hello@commonmeasure.studio                                                                                                |
| Studio address (menu meta)             | 12 rue de la Roquette, 75011 Paris, France                                                                                |
| Office hours (menu meta)               | Mon — Fri, 09:00 — 18:00 CET                                                                                              |

---

## Files in this bundle

- `Homepage.html` — homepage prototype
- `Case Studies.html` — case studies list prototype
- `About.html` — about page prototype
- `tweaks-panel.jsx` — used by the prototype's live design-tweaking
  panel only. **Not part of production.** Discard.
- `README.md` — this document
- `screenshots/` — reference captures of each page, ordered top-to-bottom:
  - `Homepage_01_hero.png` — hero + CTA
  - `Homepage_02_services.png` — Our Practice accordion (first row open)
  - `Homepage_03_ticker.png` — Who We Work With ticker + about teaser
  - `Homepage_04_footer.png` — ghost-type footer
  - `CaseStudies_01_header.png` — title + lede + breadcrumb
  - `CaseStudies_02_list.png` — three list rows
  - `CaseStudies_03_contact.png` — lime contact band + footer
  - `About_01_header.png` — page title
  - `About_02_lead.png` — lead quote with lime marker highlight
  - `About_03_at_a_glance.png` — fact-cell grid
  - `About_04_contact.png` — contact band + footer

---

## Implementation notes for the developer

- **Drop the Tweaks panel and the Babel/React inline scripts.** The
  prototype uses inline React via Babel-in-browser only because it's a
  prototype. In a real codebase, render the same markup with whichever
  templating layer the project uses (React component, Astro `.astro`
  file, Next.js `page.tsx`, plain HTML — anything).
- **The 0.5px hairlines are intentional.** If the framework or
  rendering target doesn't support sub-pixel borders, use the
  `transform: scaleY(0.5)` trick on a 1px element rather than rounding
  up to 1px — the design depends on hairline visual weight.
- **`text-wrap: balance` is used** on the hero headline. If the build
  target needs to support older browsers, fall back gracefully (the
  layout still works without it, the wrapping is just less even).
- **Selected Work is intentionally absent from the homepage.** The
  client removed it; do not re-add. All project surfacing lives on the
  Case Studies page.
- **Placeholder content** is clearly marked in two places: the three
  Case Studies rows, and the "What we do" block on About. Both should
  remain placeholder-shaped (same layout, same dimensions) until the
  client supplies real copy.
