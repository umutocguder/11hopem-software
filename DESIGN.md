---
name: 11Hopem
description: A carbonless multi-part work-order pad — two inks, ruled structure, typed serials, nothing boxed as a card.
colors:
  paper: "#f4efe0"
  paper-sunk: "#ece5d2"
  paper-edge: "#ded5bd"
  carbon-pink: "#e9b4bf"
  carbon-blue: "#c0cde0"
  ink: "#1a1a18"
  ink-soft: "#4c483f"
  ink-faint: "#5f5b4f"
  stamp: "#b2201c"
  stamp-soft: "rgba(178, 32, 28, 0.12)"
  live: "#1d6b3f"
  live-soft: "rgba(29, 107, 63, 0.12)"
  rule: "rgba(26, 26, 24, 0.26)"
  rule-strong: "rgba(26, 26, 24, 0.62)"
  rule-hair: "rgba(26, 26, 24, 0.14)"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.5rem, 1rem + 4.6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.7rem, 1.05rem + 2vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.06rem + 0.6vw, 1.45rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.022em"
  lead:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.26vw, 1.14rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.004em"
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.004em"
  label:
    fontFamily: "'Courier Prime', 'Courier New', Courier, monospace"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.17em"
  serial:
    fontFamily: "'Courier Prime', 'Courier New', Courier, monospace"
    fontSize: "1.14rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
    fontFeature: "tabular-nums"
  figure:
    fontFamily: "'Courier Prime', 'Courier New', Courier, monospace"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
    fontFeature: "tabular-nums"
  quote:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 0.6
    letterSpacing: "0em"
  form-data:
    fontFamily: "'Courier Prime', 'Courier New', Courier, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
    fontFeature: "tabular-nums"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  lg: "5px"
  xl: "6px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xs}"
    padding: "13px 24px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.stamp}"
    textColor: "#ffffff"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "13px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-whatsapp-hover:
    backgroundColor: "{colors.live}"
    textColor: "#ffffff"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    padding: "13px 8px"
  button-ghost-hover:
    textColor: "{colors.stamp}"
  signature-field:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xs}"
    padding: "17px 30px"
  signature-field-hover:
    backgroundColor: "{colors.stamp}"
    textColor: "#ffffff"
  work-order-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "16px 0"
  work-order-row-hover:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.stamp}"
  ledger-row:
    backgroundColor: "transparent"
    textColor: "{colors.stamp}"
    padding: "12px 16px 12px 0"
    typography: "{typography.serial}"
  form-block:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "24px"
  ruled-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "32px 24px"
  ruled-row-hover:
    backgroundColor: "{colors.paper-sunk}"
  input-field:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "10px 12px"
    typography: "{typography.form-data}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.xs}"
    padding: "4px 9px"
    typography: "{typography.label}"
  tag-live:
    backgroundColor: "transparent"
    textColor: "{colors.live}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  tag-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  stamp-mark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.stamp}"
    rounded: "0"
    padding: "4px 10px"
  icon-check:
    backgroundColor: "transparent"
    textColor: "{colors.live}"
    size: "13px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    padding: "7px 10px"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.stamp}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.xs}"
    padding: "7px 13px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: 11Hopem

## Overview

**Creative North Star: "İrsaliye Koçanı — the carbonless work-order pad"**

Every surface of this site is the top copy of a numbered multi-part work-order pad. The page ground is newsprint ivory; the second and third copies show as a painted carbon-pink and carbon-blue band along the right edge, separated from the top sheet by a dashed perforation line. Structure comes from ruling, not from boxing: hairline row rules, 4px double rules under every masthead, dashed perforations as the only section divider. What the visitor is offered is *written into the form* — job, duration, delivery, standing terms — in the columns of a work table, rather than claimed in adjectives above a row of equal icon cards.

The density is that of a real printed form: tight leading on the display line (1.02), generous section rhythm (`--section-y` 64–108px), and no decorative breathing room anywhere. Emphasis is carried by weight and by rule weight, never by gradient, glow, or shadow. The palette is deliberately two inks — a typewriter near-black and a rubber-stamp red — so that red reads as a stamp mark and not as a brand accent. A single third colour reports machine state and nothing else.

The confirmed rejection is the software-agency arrangement this category always ships: a centred headline over subcopy over two buttons over a row of equal icon-and-text cards. Nothing on this page is a card. Components inherited from the previous visual world keep their class names but have been re-specified as ruled rows and bordered form blocks; read them by behaviour, not by name.

**Key Characteristics:**
- Newsprint-ivory sheet with carbon copies painted at the right edge and a dashed perforation between them
- Two inks only: typewriter near-black and rubber-stamp red; one reserved third colour for machine state
- Ruled, never boxed: 1px hairline rules, 4px double rules under mastheads, dashed perforation as the only divider
- Archivo as display voice, Courier Prime as form voice; every serial, duration and quantity in tabular mono
- Flat by construction: no shadows at rest anywhere except the two overlays that must float
- The `.work-order` / `.signature-row` / `.ledger` triad carries the hero; the rotated rubber stamp is applied only to statements that are true

## Colors

Two inks on newsprint ivory, with the pad's stack showing as pink and blue carbon at the sheet edge; a single reserved green reports live machine state.

### Primary
- **Rubber-Stamp Red** (`{colors.stamp}`): the stamp ink. It carries every serial, quantity and duration figure, the rotated `.stamp-mark`, the ledger values, hover state on links and rows, the focus ring, text selection, and the FAQ open-state border. It is never a background except on button hover.
- **Typewriter Near-Black** (`{colors.ink}`): the writing ink and the structural ink at once. Body text, display lines, every 2px component border, the filled signature field, the solid "popular" tag.

### Secondary
- **Field Green** (`{colors.live}`): reserved. It reports machine state and nothing else — the status dot, the live-system badges, the operations-console links in the nav/drawer/footer, the WhatsApp button hover, and verified-row marks in the comparison table. It must never be used as decoration or as a third brand colour.

### Neutral
- **Newsprint Ivory** (`{colors.paper}`): the top copy, the page ground behind every region.
- **Ruled Field** (`{colors.paper-sunk}`): the sunk fill inside a form — alternate sections, hovered rows, input backgrounds, table header cells, the marquee band, the footer.
- **Pad Stack** (`{colors.paper-edge}`): the body ground visible under the sheet, reading as the cut edge of the pad.
- **Carbon Pink** (`{colors.carbon-pink}`) / **Carbon Blue** (`{colors.carbon-blue}`): the second and third copies, painted as a right-edge gradient band `--sheet-edge` wide (0–74px desktop, 16px ≤1024px, 10px ≤640px).
- **Soft Ink** (`{colors.ink-soft}`) / **Faint Ink** (`{colors.ink-faint}`): secondary prose and field labels respectively. Faint ink is a label colour, not a body colour.
- **Rule / Rule-Strong / Rule-Hair** (`{colors.rule}`, `{colors.rule-strong}`, `{colors.rule-hair}`): row rules, double rules and perforations, and intra-list separators. All three are ink at reduced alpha; there is no separate border hue.

### Named Rules
**The Two Inks Rule.** Near-black and stamp red are the only inks on the sheet. Any new element picks one of them plus a paper tone; a new hue is a bug unless it is reporting machine state.

**The Reserved Green Rule.** Field green means "this is running." If an element is not reporting the state of a live system, it does not get green.

**The Stamp Means True Rule.** Stamp red marks facts the build can defend — a counted number of live systems, a real duration, a real serial. It never decorates a claim.

## Typography

**Display Font:** Archivo (self-hosted, weights 400/500/600/700/800, latin + latin-ext; fallback 'Helvetica Neue', Arial)
**Body Font:** Archivo
**Label/Mono Font:** Courier Prime (self-hosted, 400/700, latin + latin-ext; fallback 'Courier New', Courier)

**Character:** A heavy industrial grotesk set as if typed over a printed form, against a true typewriter mono that carries everything a form would have in handwriting or a stamped figure. Both faces ship from `assets/fonts/` with latin-ext so Turkish diacritics never fall back. The ramp below is the normative source: ad-hoc sizes written during the build were snapped back onto these tokens rather than the tokens widened to accommodate them.

### Hierarchy
- **Display** (800, `clamp(2.5rem, 1rem + 4.6vw, 4.75rem)`, 1.02, -0.04em): the hero line only, capped at 19ch. Below 640px the ramp is deliberately shortened to `clamp(2rem, 1.1rem + 3.6vw, 2.5rem)` so the work table stays inside the first viewport.
- **Headline** (800, `clamp(1.7rem, 1.05rem + 2vw, 2.6rem)`, 1.04, -0.035em): section mastheads, left-aligned in the left grid column with the standfirst beside it.
- **Title** (700, `clamp(1.2rem, 1.06rem + 0.6vw, 1.45rem)`, 1.25, -0.022em): the name of a ruled row or a form block.
- **Lead** (400, `clamp(1rem, 0.96rem + 0.26vw, 1.14rem)`, 1.6): the hero subtitle (max 64ch) and spotlight prose.
- **Body** (400, 1rem, 1.6, -0.004em): prose; section standfirsts max out around 58ch.
- **Label** (Courier Prime 700, 0.78rem, 0.17em, uppercase): the way a form names a field — column headers, masthead items, drawer and footer group titles, form labels, the signature note. Tracking drops to 0.14em on table headers and form labels, 0.1em on tags and nav links.
- **Serial** (Courier Prime 700, tabular-nums, stamp red): every serial number, metric, duration and ledger value. The ledger sits at 1.14rem; a handful of counters still carry local sizes (1.6rem metric banner, 1.15rem case metric, 1.1rem estimator step).
- **Figure** (`--fs-figure`, Courier Prime 700, 1.5rem, tabular-nums, stamp red): a serial or counter set as a figure rather than inline data — process numbers, AI step numbers, guarantee indices, the estimator's timeline output.
- **Quote** (`--fs-quote`, Archivo 800, 2rem, line-height 0.6, stamp red): the hanging quote mark on the founder quote, set as a mark in the margin rather than a side tab.
- **Form data** (Courier Prime 400, 0.84–0.92rem, tabular-nums): durations, delivery words, package feature lines, spec rows, input values.

### Named Rules
**The Typed Figure Rule.** No number is ever set in the display face. Serials, quantities, durations and dates are Courier Prime 700 with `font-variant-numeric: tabular-nums` so columns of figures align like a printed form.

**The Field Label Rule.** Small tracked caps in the mono face are the only label device, and only for short labels. A sentence never gets tracked caps — the announcement bar explicitly drops back to sentence case at 0.01em tracking.

**The No Kicker Rule.** No eyebrow, kicker or tag label sits above a heading. Section mastheads carry their eyebrow slot as `display: none`, and the hero's label row was rebuilt as a masthead (`11Hopem / Ankara` left, `İş Emri No 000247` right, 4px double rule beneath) — form furniture, not a kicker.

## Layout

A single centred column: `--content-max` 1200px, gutters `clamp(18px, 3.4vw, 44px)`, with every container adding `--sheet-edge` to its right padding so no content ever runs under the carbon band. Section rhythm is `--section-y` `clamp(64px, 7vw, 108px)` and spacing is a 4px-based step scale (4/8/12/16/20/24/32/40/48/64/80/96).

The hero is one full-width column (the right-hand stat panel was retired, not restyled): masthead → display line → subtitle → `.work-order` table → `.signature-row` → `.ledger`. The work table is a three-column grid (2.4fr / 0.8fr / 1fr for job / duration / delivery) narrowing to 1.9fr/0.8fr/1fr ≤1024px and collapsing to a two-line row with the column head hidden ≤640px. The ledger is `repeat(auto-fit, minmax(190px, 1fr))` with zero gap, so cells meet on shared rules.

Region grids are all gapless-and-ruled or small-gap-and-bordered: services and AI cards are `auto-fit minmax(280px, 1fr)` with `gap: 0` and shared 1px rules; packages, process, guarantees, references and testimonials are `auto-fit minmax(230–290px, 1fr)` with a 16px gap and their own 2px borders. Section mastheads are a 1fr / 0.8fr grid with heading left and standfirst right, collapsing to one column at 880px.

Breakpoints in use: 1024px (nav collapses to the drawer, two-column layouts stack, sheet edge drops to 16px), 900px (the work-order stamp moves to lead the table), 880px (masthead stacks), 640px (single-column controls, sheet edge 10px, shortened display ramp), 560px (hero stats grid, now retired). Fixed header is 60px (56px ≤1024px) with `scroll-padding-top: 92px`.

## Elevation & Depth

**No shadows at rest, anywhere.** `--shadow-sm`, `--shadow-card` and `--shadow-card-hover` are all declared as `none`, and every inherited component explicitly resets `box-shadow: none`. Depth is paper depth: the top sheet (`body::before`) sits over the pad stack and the carbon band, and the dashed perforation (`body::after`) is the line where one sheet ends and the next begins. Within the sheet, hierarchy comes from rule weight — hairline (1px, 14% ink) for list separators, row rule (1px, 26%) for table and grid rules, 4px double (62%) under a masthead, 2px dashed for a signature or section break — and from the sunk fill of a ruled field. Hover is a fill change, never a lift: `transform: none` is asserted on every inherited hover.

### Shadow Vocabulary
- **Pop** (`box-shadow: 0 18px 44px -22px rgba(26, 26, 24, 0.55)`; dark `0 18px 44px -20px rgba(0,0,0,0.8)`): the only shadow token, used solely by things that genuinely float off the pad — the nav dropdown slip, the modal dialog, and the pulled-out drawer.

### Named Rules
**The Paper-Flat Rule.** Surfaces are flat. If a new element wants depth, give it a rule or a sunk fill; `--shadow-pop` is for overlays only and nothing else may claim it.

**The Perforation Is Structure Rule.** The `repeating-linear-gradient` at `body::after` (and the matching one on the drawer's leading edge) is the sheet's perforation, the device the whole world is recognised by. A mechanical stripe/gradient check flags it; it stays. Do not "fix" it.

## Shapes

Effectively square. The radius scale runs 2–6px and only its smallest step is in real use: `--r-xs` (2px) on every bordered block, button, tag and input frame, `--r-sm` (3px) on the navbar and drawer emblem, `--r-full` reserved for the 6px state dot. Nothing is pill-shaped; `.pill-bg` is transparent and pill borders resolve to a plain rule.

The form language is border weight: 2px solid ink for a form block (3px for a featured package), 1px rules for rows within one, 4px double for a masthead or a block's footer, 2px dashed for a signature rule or a section head. Inputs have no box — background fill plus a single 2px bottom rule. The one rotation in the system is the `.stamp-mark` at `-3.5deg` with 2.5px stamp-red border and 0.86 opacity. Avatar circles and the founder frame are the only images; the founder portrait is forced to `grayscale(1) contrast(1.08)` so no photographic colour enters the two-ink world.

## Components

### Buttons
- **Shape:** near-square (2px radius), 2px ink border, mono-free display face at 700, 0.02em tracking, 1.35 line-height.
- **Primary:** filled ink on paper text, 13px 24px (`.btn-lg` 16px 30px). Hover inverts to stamp red with white text.
- **Secondary / Ghost:** transparent with the same 2px ink border, filling to ink on hover. Ghost drops the border entirely and becomes a dashed underline in soft ink at 5px offset, turning stamp red on hover.
- **WhatsApp:** identical to secondary at rest; hovers to field green (the one place a button touches the reserved colour, because it opens a live channel).
- **Focus:** global 2px stamp-red outline at 2px offset, square corners.

### Chips
- **Style:** mono 700 at 0.76rem, 0.1em tracking, uppercase, transparent ground, 1px rule border, 2px radius, 4px 9px padding. This single specification covers every inherited tag, pill and badge class.
- **Variants:** live badge and operations pill swap text and border to field green (the pill adds `live-soft` fill on hover and never wraps); the "popular" package badge is solid ink with paper text and hangs 11px above its block's top edge.
- **Filter chips** (portfolio tabs, FAQ pills, estimator options): 2px rule border at rest, border and text going to full ink on hover, and inverting to solid ink with paper text when active.

### Cards / Containers
There are no cards. Two container behaviours replace them:
- **Ruled row** (services, AI cards, hero stats, metric banner cells): no border of its own, no radius, no shadow; 1px right and bottom rules shared with its neighbours in a gapless grid, 32px/24px padding, filling to the ruled-field tone on hover. Last-in-row and last-row rules are removed so the grid closes cleanly.
- **Form block** (packages, guarantees, process steps, references, testimonials, FAQ items, the contact form, the estimator, disclaimer boxes): transparent ground, 2px solid ink border, 2px radius, no shadow and no backdrop filter, 24–32px padding, filling to the ruled-field tone on hover with no lift. A featured block goes to 3px border and a sunk ground. Internal structure is 1px hairline rules; a block's footer is a 4px double rule.
- **Internal padding:** 16px (compact), 20px (steps), 24px (default), 32px (spotlights and banners).

### Inputs / Fields
- **Style:** mono 0.92rem on a ruled-field ground, no border except a 2px bottom rule, square corners, 10px 12px padding. The label above is mono 700 tracked caps in faint ink.
- **Focus:** the bottom rule turns stamp red; the outline is suppressed in favour of that single line.
- **Placeholder:** faint ink. Textareas are min 112px, vertical resize only.

### Navigation
- **Style:** fixed 60px bar on a 94%-opaque paper ground with a saturating blur, no border until scrolled, then a strong rule. Links are mono 700 at 0.84rem, 0.1em tracking, uppercase, soft ink, going stamp red on hover and when active — with no underline or indicator bar.
- **Dropdown:** a pulled-out carbon slip — 330px, paper ground, 2px ink border, `--shadow-pop`, rows separated by hairline rules and filling to the sunk tone on hover. Dropdown icons are suppressed; operations rows read in field green.
- **Drawer** (≤1024px): a full-height sheet pulled from the pad, `min(430px, 94vw)` from the right, 320ms slide, no left border — instead a 2px dashed perforation drawn down its leading edge. Header closes with a 4px double rule; link groups are hairline-ruled rows. Language choice is a 6-up grid of square mono buttons.
- **Utility bar:** above the header, sunk ground, mono, sentence-case for the sentence and tracked caps for the two controls, with a static field-green state dot.

### The Work Order (signature component)
The hero's offer is a three-column ruled table under a 4px double top rule: `YAPILACAK İŞ / SÜRE / TESLİM` as mono tracked-caps column heads, then one hairline-ruled row per package carrying job name (display 700), duration and delivery (mono, tabular). Rows are links; hovering fills the row with the sunk tone and turns the job name stamp red. Standing terms sit under the last row in faint mono. A rotated `.stamp-mark` reporting the true count of live systems hangs off the table's right shoulder (32px above the rule); below 900px it reorders to lead the table instead of trailing it.

### The Signature Row (signature component)
The primary action is a filled field, not a button: solid ink, display 700 at 1.02rem, 17px 30px, hovering to stamp red. Beside it a flexible dashed signature rule (2px dashed, min 240px) holds the mono tracked-caps turnaround note and the secondary WhatsApp link, which carries no underline until hover so nothing competes with the line you sign on. Stacks full-width below 640px.

### The Ledger (signature component)
Proof is a typed ledger, not an avatar cluster: a definition list in an auto-fit gapless grid, each cell a baseline-aligned row with a mono faint-ink term and a stamp-red tabular value, separated by shared 1px rules. Right rules drop on the last cell and on mobile.

### Icons
Five drawn SVG marks, and only five: sun and moon (theme toggle), hamburger (drawer open), cross (drawer close) and the shared tick. All are a 24-unit viewBox with `fill: none`, `stroke: currentColor`, `stroke-width: 1.6` and round caps, rendered at 13–18px. The tick (`.icon-check`, `M4.5 12.5l5 5 10-11`, 13px, `vertical-align: -1px`) is the one mark that repeats: it carries every affirmative row in the comparison table, every package feature line and the estimator's deliverables list, in field green because it reports something that is the case. One mark reused across all of them is the system; a second tick drawn at a different weight is drift. Every inherited icon slot (`.service-icon`, `.package-icon`, `.guarantee-icon`, `.ai-card-icon`, `.dropdown-icon`, and the rest) is set to `font-size: 0` and then `display: none` — the slot was removed rather than refilled, because one generic repeated mark reads as a placeholder and a work-order pad has field labels, not pictograms.

### Brand Emblem (documented exception)
The navbar and drawer emblem renders `favicon.svg`, a full-colour blue/cyan 11H monogram, at 27px with a 3px radius. It is the single source for the favicon and the ICO/PNG set, and PRODUCT.md binds the navbar emblem and the favicon to stay pixel-identical. It therefore remains full-colour inside a two-ink world by product commitment. This is the only sanctioned colour exception; do not generalise from it, and do not recolour the emblem to match the inks.

## Do's and Don'ts

### Do:
- **Do** build structure from rules: 1px hairline (`{colors.rule-hair}`) inside a list, 1px row rule (`{colors.rule}`) between grid cells, 4px double (`{colors.rule-strong}`) under a masthead or above a block's footer, 2px dashed for a signature line or a section head.
- **Do** set every serial, quantity, duration and date in Courier Prime 700 with `font-variant-numeric: tabular-nums`, in stamp red when it is a headline figure.
- **Do** name fields with short mono tracked caps (0.78rem, 0.17em, uppercase, faint ink), and drop back to sentence case the moment the string becomes a sentence.
- **Do** add `--sheet-edge` to the right padding of any new full-width container so content never runs under the carbon band.
- **Do** express hover as a fill change to `{colors.paper-sunk}` with `transform: none`.
- **Do** keep the `body::after` perforation gradient and the drawer's dashed leading edge; they are the world's recognition cue, and a mechanical stripe check flagging them is a false positive.
- **Do** draw any new icon as inline SVG with `fill: none`, `stroke: currentColor`, `stroke-width: 1.6`, round caps, at 13–18px, and reuse an existing mark before drawing another one.
- **Do** apply `.stamp-mark` only to a statement the build can defend as true.

### Don't:
- **Don't** put an eyebrow, kicker or tag label above a heading. The slot is suppressed on purpose; a masthead row of form furniture is the replacement.
- **Don't** stand a unicode glyph or emoji in for an icon — no ✓, ★, →, ·, or emoji as a mark. Draw it as SVG or delete the slot.
- **Don't** introduce a third colour. Two inks plus paper tones; field green only when the element reports live machine state.
- **Don't** ship a card: no boxed tile with its own radius, shadow, gradient edge or lifting hover. A new region is a set of ruled rows or bordered form blocks.
- **Don't** add a shadow to anything that is not an overlay; `--shadow-pop` belongs to the dropdown, the modal and the drawer alone.
- **Don't** use a radius above 2px on a content block, and don't make anything pill-shaped.
- **Don't** set a number in Archivo, and don't use a gradient or coloured text fill for emphasis — `.gradient-text` resolves to flat stamp red for exactly this reason.
- **Don't** reintroduce a decorative `::before` accent bar or top-edge gradient on a block; those pseudo-elements are explicitly disabled.
- **Don't** animate a state dot. A paper pad does not pulse, and the dots are not wired to live data; a static mark with its label is the honest version.
- **Don't** let colour photography into the sheet; portraits are forced to greyscale with a slight contrast lift.
- **Don't** give an identity tile its own hue. Initials and avatars sit on an ink or paper tone, the way the founder portrait is already forced to greyscale; a per-person colour is a hue the two-ink world does not have, and an inline style is not a token.
