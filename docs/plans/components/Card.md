---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/26121548D?node-id=238-2550
facts_complete: true
open_questions: 0
---

# Component implementation plan — Card

Build target: Figma node **`238:2550`** (303×387), variant `cardType = "Default Card"`, implemented
as an in-place update of the existing starter part `Card`. Revision 2 replaced the revision-1 target
`238:2546` when the student sent the direct card link. All ten questions are answered; the design
read is complete for the base state. No implementation file has been touched yet.

## 1. Request and applied rules

- Requested work: "build the Card component for me and update the storybook".
- Common rules read: `docs/ai/work-card.md` v1 (§§0–7).
- Figma file / node / read time / cache: file `FNAQobisu71Q9FhrJ1kVnu` ("26121548D"), node
  **`238:2550`**, read in detail by the prompt hook on 2026-12-10. Facts file:
  `node_modules/.cache/ds-figma/facts-FNAQobisu71Q9FhrJ1kVnu-238-2550.md`. Section `232:1780` was
  read the same day and gave sparse metadata only; it is context, not a target.
- Token import run by the AI on 2026-12-10: `pnpm ds:figma "<238:2550 link>"` — 0 Figma calls (cached
  read). **Added** `Body Copy/14pt Semibold`, `Body Copy/14pt Regular`; **Changed** none; **Kept** 21.
  No new color, so no palette change came from it. `Gradient 01/02/03` values were not sent by Figma
  and no token was made; this card uses no gradient.
- Token roles: five new roles are required (§6). They are written into `docs/plans/tokens.md`
  **revision 5** (`status: review-required`), `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare`
  has been run and filled the contrast table and hashes. The student chose "Use these roles" in chat;
  the revision-5 approval question is still to be asked, and the apply run happens only after it.
- Target code / token baseline: `src/components/Card/*` (starter, unchanged so far) and
  `src/tokens/tokens.css` as regenerated on 2026-12-10.

### Component identity evidence

The generated code for `238:2550` gives the inner root `data-node-id="238:2494"` and props
`cardType?: "Default Card"`. So `238:2550` is an **instance** of a `Card` component whose master root
is `238:2494`, and this instance is the variant **`cardType = "Default Card"`**. The other five
instances in section `232:1780` are most likely other `cardType` variants — not confirmed and out of
scope. Only `Default Card` was read; no hover, pressed, focus or disabled specimen exists.

### Layer facts for 238:2550 (303 wide × 387 tall)

Root: `position: relative`, 303×387, **no background, no border, no shadow, no radius**. Every child
is absolutely positioned in Figma's generated code.

| Node | Layer name | Geometry (from Figma) | Visual |
|---|---|---|---|
| 238:2495 | image | left 0, top 0, 303×287 | background `#B0B0B0`, border-radius 12px (all corners) |
| 238:2496 | heart | left 263, top 16, 24×24 | `imgHeart` SVG filling the box |
| 238:2508 | ellipses | left 127, top 273, 49×6 | `imgGroup1` SVG filling the box |
| 238:2509 | (inner of ellipses) | 49×6 at 0,0 | 5 circles: cx 3 r3 `#FFFFFF`, cx 14 r3 `#DDDDDD`, cx 25 r3 `#DDDDDD`, cx 36 r3 `#DDDDDD`, cx 47 **r2** `#DDDDDD` |
| 238:2498 | Location / Dates | left 0, top 303, flex column, gap 8px, items-start | container |
| 238:2499 | Info | flex column, gap 4px, items-start, 14px, `leading-[normal]`, nowrap | container |
| 238:2500 | (text) | — | "Groveland, California" · SF Pro Semibold 590 · 14px · `#222222` |
| 238:2501 | (text) | — | "Yosemite National Park" · SF Pro Regular 400 · 14px · `#5E5E5E` |
| 238:2502 | (text) | — | "Oct 23 - 28" · SF Pro Regular 400 · 14px · `#5E5E5E` |
| 238:2503 | price | flex, items-center | container |
| 238:2504 | (text) | mixed runs, parent `leading-[0]`, runs `leading-[normal]` | "$289" Semibold 590 14px `#222222` + " night" Regular 400 14px `#222222` |
| 238:2505 | star / price | left 255, top 303, flex, gap 4px, items-center, justify-end | container |
| 238:2506 | (star box) | 16×16, inner inset `4.19% 6.28% 12.34% 6.28%` | `imgStar1` SVG 13.9913×13.3556 |
| 238:2507 | (text) | — | "4.91" · SF Pro Regular 400 · 14px · `#222222` · `leading-[normal]` |

Geometry checks (AI arithmetic on the measured values):
- heart right inset = 303 − (263 + 24) = **16px**; top inset **16px** → top-right corner of the media.
- dots centre = 127 + 49/2 = **151.5** = 303/2 → horizontally centred; bottom = 273 + 6 = 279, i.e.
  **8px above** the media's bottom edge (287) → overlaid on the media.
- content top 303 = media bottom 287 + **16px**.
- Info height = 3 × 17 + 2 × 4 = **59** with `line-height: normal` (≈17px for 14px SF Pro); price top
  = 303 + 59 + 8 = 370, price height 17 → **387** = the measured root height. This confirms
  `line-height: normal` and rules out `--leading-normal` (1.5 → 403px) and `--leading-tight`
  (1.25 → 381px).
- star inset percentages reproduce the SVG box exactly: 16 × (1 − 0.0628 − 0.0628) = 13.99 wide,
  16 × (1 − 0.0419 − 0.1234) = 13.36 tall.
- rating block: 303 − 255 = 48 = star 16 + gap 4 + "4.91" ≈ 28 → flush with the card's right edge,
  sharing top 303 with the Info block's first line.

## 2. Component role and AI interpretation

| Item | Confirmed fact and source | AI interpretation | User confirmation |
|---|---|---|---|
| Part role | Figma variant `cardType = "Default Card"`; layer names "image", "heart", "Location / Dates", "Info", "price", "star / price", "ellipses"; copy "Groveland, California" / "Yosemite National Park" / "Oct 23 - 28" / "$289 night" / "4.91" | A stay/listing card that displays one stay: photo, location, subtitle, dates, rating and price per night | confirmed — Q-05 chose an inert surface, so the part displays and does not act |
| Clickable area | No hover/pressed/focus/disabled specimen exists in the read | **None.** The root is inert, the heart is decorative and the dots are decorative, so the part contains no click target | confirmed — Q-05 "No — inert surface", Q-07 "Decorative graphic", Q-08 "Static decorative graphic" |
| Click / select / open behaviour | Not read | **None in this part.** A consuming page decides what a click does, by wrapping or linking the card itself | confirmed — Q-05 |
| Keyboard / focus scope | Root has no background/border; the starter `.ds-card:focus-visible` draws a 2px `--color-primary` outline at 2px offset | The part has no focusable element, so there is no Tab stop inside it. The existing `.ds-card:focus-visible` rule is **kept unchanged** — it is starter behaviour, not an invented visual, and it still applies if a consumer makes the root focusable through the spread `HTMLAttributes`. No new ring scope is invented | confirmed — Q-05 + work-card §4 "preserve ring scope" |
| disabled behaviour | No disabled specimen | **Not applicable.** The part renders a `<div>` with no interactive element, so there is nothing to disable and no native `disabled` to wire. If a later variant adds a save button, that state needs its own Figma source | confirmed — Q-05, Q-07 |

## 3. Existing parts and change scope

- Same-role existing component: `src/components/Card/` — `Card.tsx`, `Card.css`, `index.ts`, plus
  `Card.stories.tsx` and `Card.figma.tsx`, both carrying the generator mark from `pnpm ds:gen`
  (Figma Card node `0:5400`).
- Existing public API: `CardProps extends HTMLAttributes<HTMLDivElement> { children?: ReactNode }`,
  `forwardRef<HTMLDivElement>`, class `ds-card`, `data-testid="ds-card"`.
- **Consumer survey (checked 2026-12-10):** the only references to `Card` in `src/**/*.{ts,tsx}` are
  `src/components/Card/index.ts`, `Card.stories.tsx` and `Card.figma.tsx`. No other component, doc or
  page imports it and `my-website/` does not exist, so nothing breaks.
- Accepted structural consequence: the starter `Card` is a generic `children`-only surface with
  padding, border, radius, background and shadow. Figma `238:2550` is a specific listing card with
  fixed content slots and a transparent, borderless, shadowless root. Per Q-02 the part is updated in
  place, so the generic surface is replaced by the listing card.
- Files that change: `src/components/Card/Card.tsx`, `src/components/Card/Card.css`,
  `src/components/Card/Card.stories.tsx`, `src/components/Card/Card.figma.tsx`. `index.ts` only
  re-exports `Card` and `CardProps`, so it is unchanged unless the exported type name changes.
- Storybook route: `pnpm ds:gen` currently targets node `0:5400`, and its output for this part is the
  one trivial `Default` story that exists today. Work-card §6 requires autodocs plus real play
  assertions, so the stories are written by hand for node `238:2550`. The generator does not overwrite
  hand-edited generated files — it reports a conflict — so that conflict will be surfaced in the
  report, not hidden. `Card.figma.tsx` Code Connect is pointed at `238:2550` with the real props.
- `src/tokens/tokens.css` is generated and is never hand-edited; the §6 roles go through
  `docs/plans/tokens.md` + `pnpm ds:apply-token-plan`.

## 4. Nested parts

The detailed read of `238:2550` contains **no Figma instances** below the card: the generated code is
only `div`, `p`, `span` and three `img` tags holding inline SVG assets.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: **confirmed.** The full generated code for
  `238:2550` in the facts file contains no `<instance>` child. The six `Card` instances of section
  `232:1780` are the part itself per Q-01/Q-02/Q-09, so they get no rows.
- Kit parts deliberately **not** imported, with reasons: the kit `Icon` part is documented as "a
  single-color SVG icon" with `IconName` limited to `search | close | add` — `imgHeart` and
  `imgGroup1` are multicolour and no heart/star/dots name exists, so all three SVGs are drawn inside
  this part from their exact Figma sources (§7). The kit `Text` part is not used either, because the
  price is one paragraph with two weight runs ("$289" semibold + " night" regular).

## 5. Full list of Figma states and sizes

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Values/structure differing from base | Icon present | Code API / CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2550 · `cardType = "Default Card"` · 303×387 | full design context read 2026-12-10 | base (the only state) | whole card | n/a — this is the base | heart, star, 5 dots | §6 tokens, §7 assets, §8 API | confirmed |
| hover | no specimen in the read | not applicable — the part is inert (Q-05) and holds no interactive child (Q-07, Q-08) | — | — | — | no `:hover` rule is written | confirmed by decision |
| pressed / active | no specimen in the read | not applicable — inert part | — | — | — | no `:active` rule is written | confirmed by decision |
| focus-visible | no specimen in the read | not applicable — nothing in the part is focusable; the starter `.ds-card:focus-visible` rule is kept unchanged for consumers that make the root focusable | root only | unchanged from the starter | — | existing rule preserved | confirmed by decision |
| disabled | no specimen in the read | not applicable — a `<div>` with no interactive element has nothing to disable | — | — | — | no `disabled` prop | confirmed by decision |
| saved / heart-on | the heart source is one path at `fill-opacity 0.3`; no filled variant was sent | out of scope — Q-07 chose a decorative graphic, so there is no on-state | — | — | — | — | confirmed by decision |
| media with a real picture | no photo exists in the read; the layer is a flat `#B0B0B0` rect | persistent, prop-driven (Q-06): `image` + `alt` render an `<img>` over the `media-placeholder` surface | 238:2495 | the placeholder surface stays behind the picture | — | `image` / `alt` props, `.ds-card__image` | confirmed |
| other `cardType` variants (likely the other five section instances) | not read | out of scope for revision 2 | — | — | — | — | confirmed out of scope |

- Exact focus-ring scope and evidence: the part defines none. The preserved starter rule draws a 2px
  `--color-primary` outline with a 2px offset around the root, and can only be reached if a consumer
  makes the root focusable. No Figma focus specimen exists, so nothing is added.
- States/combinations genuinely absent in Figma: none asserted absent — the rows above are absent
  **by the student's decision** that the part is inert and its icons are decorative, which is a
  stronger and recorded basis.
- Further reads needed: none for this revision. A `saved` heart state, any hover visual and any other
  `cardType` variant each need their own Figma source before they can be built.

## 6. Colour, alpha and design-token mapping

Component CSS references semantic/layout tokens only — no primitives, no colour/spacing/radius/font
literals, no nearest-colour substitution.

| Element / state | Figma source value · alpha / variable | primitive | semantic / role | Value in generated CSS | Value·role match | Decision |
|---|---|---|---|---|---|---|
| title 238:2500, price 238:2504, rating 238:2507 | `#222222` alpha 1 · Shade 02 | `shade-02` | `--color-text` (existing) | `#222222` | ✓ exact value and role | use as-is |
| star `imgStar1` fill | `#222222` alpha 1 · Shade 02 | `shade-02` | `--color-text` (existing) | `#222222` | ✓ value; role is "icon takes the text colour" | confirmed — Q-13 folded into the role table the student approved |
| subtitle 238:2501, dates 238:2502 | `#5E5E5E` alpha 1 · Neutral 08 | `neutral-08` | `--color-text-tertiary` (**new**) | `#5E5E5E` | ✓ after revision 5 | new role; `text-secondary` is `#717171`, a different value |
| media background 238:2495 | `#B0B0B0` alpha 1 · Neutral 06 | `neutral-06` | `--color-media-placeholder` (**new**) | `#B0B0B0` | ✓ after revision 5 | new role; `border-strong` shares the value but names an edge |
| heart path fill | `#222222` at `fill-opacity 0.3` · Shade 02 - 30% | `shade-02-30` | `--color-icon-on-media-scrim` (**new**) | `#222222` + `fill-opacity: 0.3` from the source SVG | ✓ after revision 5 | new role; the imported primitive lost the alpha, so the 30% stays as the source's own `fill-opacity` |
| heart path stroke | `#FFFFFF` alpha 1, `stroke-width 2`, round cap/join · Shade 01 | `shade-01` | `--color-on-media` (**new**) | `#FFFFFF` | ✓ after revision 5 | new role; `surface` / `surface-raised` / `on-primary` share the value but name other things |
| active dot (circle 1) | `#FFFFFF` alpha 1 · Shade 01 | `shade-01` | `--color-on-media` (**new**) | `#FFFFFF` | ✓ after revision 5 | same role as the heart stroke — both are foreground on the media |
| inactive dots (circles 2–5) | `#DDDDDD` alpha 1 · Neutral 03 | `neutral-03` | `--color-indicator-inactive` (**new**) | `#DDDDDD` | ✓ after revision 5 | new role; `border` / `surface-disabled` share the value, `loading-dot-inactive` is `#EBEBEB` |

Non-colour tokens, all already present and exact:

| Need | Figma value | Token / value used | Note |
|---|---|---|---|
| card width | 303px | `303px` on `.ds-card` | Q-10: keep the sourced fixed width. This is the source dimension, not an invented one |
| media size | 303×287 | `height: 287px`, width from the card | sourced |
| media radius | 12px | `--radius-lg` | declared, not synthesized ✓ |
| 16px insets / gaps | 16 | `calc(var(--spacing) * 4)` | heart top and right, media→body gap ✓ |
| 8px gaps | 8 | `calc(var(--spacing) * 2)` | body→price gap, dots bottom inset ✓ |
| 4px gaps | 4 | `var(--spacing)` | info line gap, rating gap ✓ |
| 14px semibold 590 | Body Copy/14pt Semibold | `--font-type-body-copy-14pt-semibold`, `--text-type-body-copy-14pt-semibold`, `--font-weight-type-body-copy-14pt-semibold`, `--tracking-type-body-copy-14pt-semibold` | imported 2026-12-10 ✓ |
| 14px regular 400 | Body Copy/14pt Regular | the `-regular` counterparts | imported 2026-12-10 ✓ |
| line height | Figma style says `lineHeight: 100`; Figma's own generated code says `leading-[normal]` | `line-height: normal` | No `--leading-type-*` token exists. `--leading-normal` (1.5) and `--leading-tight` (1.25) are both synthesized and both contradict the measured 387px height (§1 arithmetic). Precedent: `src/components/Button/Button.css` lines 67 and 122 already use the keyword. This is the source's own value, not an approximation |
| star box inset | `4.19% 6.28% 12.34% 6.28%` of a 16×16 box | the same percentages, on a `calc(var(--spacing) * 4)` box | the percentages are Figma's own values and reproduce 13.9913×13.3556 exactly; no token can express them |
| shadow | none in the read | — | the starter `box-shadow: var(--shadow-sm)` has no source here and is removed. `Elevation 03` is not used by this card |
| border | none in the read | — | the starter `border: 1px solid var(--color-border)` has no source here and is removed |
| root background | none in the read | — | the starter `background: var(--color-surface-raised)` has no source here and is removed; the root stays transparent |
| root padding | none in the read | — | the starter `padding: calc(var(--spacing) * 4)` and `gap: calc(var(--spacing) * 2)` have no source here and are removed |
| gradient | none in the read | — | not needed; `Gradient 01/02/03` values were never sent by Figma |

- Component fill vs. Figma parent background: the **root has no fill** — it is transparent, so the
  surface the card sits on shows through around the text. Only the media block has a background. The
  section canvas was not read, so story backgrounds come from an approved source in the story
  parameters, never from component CSS (work-card §6).
- Choice basis when several candidates share a value: `#FFFFFF` had three candidates (`surface`,
  `surface-raised`, `on-primary`) and `#DDDDDD` had two (`border`, `surface-disabled`); none of those
  names describes a foreground on a photo or a photo indicator, so a new role was proposed and the
  student approved it. `#222222` → `text` is an exact role match for copy and is reused for the star.
- New tokens: 5, each with a real use in this part and no same-role duplicate. Path: they are written
  into `docs/plans/tokens.md` revision 5, `--prepare` has been run (contrast table and hashes filled;
  `text-tertiary` measures 6.05:1 on `bg` and 6.48:1 on `surface`/`surface-raised`, all pass; the only
  warning in the table is the pre-existing `success | bg` 4.23:1 from revision 4, unchanged), then the
  chat summary, the "Approve revision 5" question, the `status:` line edit, and the apply run.
- Verification: `pnpm ds:guard` G1 (no primitive or literal colour in component CSS) plus a computed
  style comparison against this table.

## 7. Source icons / assets

All three come from the base read of `238:2550`. Geometry, size, colour, stroke and rotation are
preserved exactly; no flattening, no substitute, no SVG string in an `img src`.

| asset / Figma node | Source vector (from the facts file) | Size · colour · stroke · rotation | Appears in | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| `imgHeart` · 238:2496 | one path `M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z`, `viewBox="0 0 24 24"` | 24×24 · fill `--color-icon-on-media-scrim` at `fill-opacity 0.3` · stroke `--color-on-media`, `stroke-width 2`, round cap and join · no rotation | the base state, always (it is decorative, not conditional) | no other state exists | confirmed — decorative per Q-07, `aria-hidden="true"`, not focusable |
| `imgStar1` · 238:2506 | one 13-vertex star path, `viewBox="0 0 13.9913 13.3556"` | drawn 13.9913×13.3556 inside a 16×16 box at inset `4.19% 6.28% 12.34% 6.28%` · fill `--color-text` · no stroke · no rotation | the base state, whenever `rating` is provided | not rendered when `rating` is absent | confirmed |
| `imgGroup1` · 238:2509 | 5 circles, `viewBox="0 0 49 6"`: cx 3 cy 3 r 3; cx 14 r 3; cx 25 r 3; cx 36 r 3; cx 47 **r 2** | 49×6 · circle 1 `--color-on-media`, circles 2–5 `--color-indicator-inactive` · no stroke · no rotation. The 5th dot really is r=2 and stays r=2 | the base state, always | no other state exists | confirmed — static decorative per Q-08, `aria-hidden="true"` |

`imgHeart` and `imgGroup1` are **multicolour**, so `currentColor` is not allowed for them (work-card
§4). `imgStar1` is monochrome but still keeps its explicit `--color-text` fill so the two recolour
independently. `my-assets/icons/` was **not** used: these are Figma vector sources read from the
design, which §7 requires to be copied as they are; no icon is missing, so no student export is
needed. No `my-assets/images/` picture is used: the media layer is a flat `#B0B0B0` rectangle, and
per Q-06 a picture only enters through the consumer's `image` + `alt` props — never invented,
downloaded or placeholder-ed.

## 8. Public API and real behaviour

`children` is dropped (Q-14), so the props type omits it explicitly.

```ts
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  subtitle?: string;
  dates?: string;
  price?: string;
  priceUnit?: string;   // default " night"
  rating?: string;
  image?: string;
  alt?: string;         // required whenever image is given
}
```

| prop / event | Basis | Default · allowed values | Real behaviour / result | Keyboard · disabled handling | User confirmation |
|---|---|---|---|---|---|
| `title` | 238:2500 "Groveland, California" | `string`, required | line 1 · 14px semibold 590 · `--color-text` · nowrap | none — inert text | confirmed |
| `subtitle` | 238:2501 "Yosemite National Park" | `string`, optional | line 2 · 14px regular 400 · `--color-text-tertiary` · nowrap. Not rendered when absent | none | confirmed |
| `dates` | 238:2502 "Oct 23 - 28" | `string`, optional | line 3 · same treatment as `subtitle`. Not rendered when absent | none | confirmed |
| `price` | 238:2504 run 1 "$289" | `string`, optional | semibold 590 · `--color-text`. The whole price paragraph is not rendered when absent | none | confirmed |
| `priceUnit` | 238:2504 run 2 " night" | `string`, default `" night"` | regular 400 · `--color-text`, in the same paragraph as `price`, including the source's leading space | none | confirmed |
| `rating` | 238:2507 "4.91" + star 238:2506 | `string`, optional | star SVG in a 16×16 box, gap 4px, then the value · regular 400 · `--color-text`. The whole rating block is not rendered when absent | none | confirmed |
| `image` | 238:2495, layer named "image" | `string`, optional | renders an `<img>` filling the 303×287 media block over the `--color-media-placeholder` surface | none | confirmed — Q-06 |
| `alt` | required companion of `image` | `string` | the `<img>`'s accessible name. Required whenever `image` is given; `""` only for a picture the student confirms as decorative | none | confirmed — Q-06 |
| `className`, `ref`, other `HTMLAttributes` | existing starter API | preserved | `className` is appended to `ds-card` for documented layout use; `ref` still points at the root `<div>` | the root stays a non-focusable `<div>` (Q-05) | confirmed |
| `children` | existing starter API | **removed** (Q-14) | the Figma card has fixed slots and no free content area. Removing it breaks no consumer (§3 survey) | — | confirmed — Q-14 |
| events | none | none | the part fires nothing; it is inert (Q-05) with decorative graphics (Q-07, Q-08) | no Tab stop inside the part | confirmed |

Preserved: `data-testid="ds-card"`, root class `ds-card`, `forwardRef`. Element classes added:
`ds-card__media`, `ds-card__image`, `ds-card__save`, `ds-card__dots`, `ds-card__body`,
`ds-card__info`, `ds-card__title`, `ds-card__subtitle`, `ds-card__dates`, `ds-card__rating`,
`ds-card__rating-star`, `ds-card__price`, `ds-card__price-amount`, `ds-card__price-unit`.

DOM structure (flow layout replacing Figma's absolute positioning, reproducing the measured
geometry): root column 303px → `__media` (303×287, radius 12, `media-placeholder`, `overflow: hidden`,
containing the optional `__image`, the `__save` heart at 16px from top and right, and the `__dots`
centred 8px from the bottom) → `__body` (margin-top 16px, flex, `justify-content: space-between`,
`align-items: flex-start`, containing `__info` and `__rating`) → `__price` (margin-top 8px).
`__info` is a column with 4px gaps. Two AI interpretations are flagged here as unsourced but
necessary: `overflow: hidden` on `__media` (so a picture clips to the 12px radius the source draws)
and `object-fit: cover` on `__image` (Figma contains no picture, so no fit is specified).

## 9. Q&A and user decisions

| Question ID | Undetermined item and basis | Options / impact of each | User answer | Resolution |
|---|---|---|---|---|
| Q-01 | Which card node(s) to build | one card / all six / leave out | Q: Which card should I build? → A: One card: 319×268, node 238:2546 (chosen in chat) | resolved, then superseded by Q-09 |
| Q-02 | Part name and ownership | keep `Card` and update in place / new name / leave out | Q: What should the part be called and what happens to the starter Card? → A: Card — update the existing starter Card (chosen in chat) | resolved |
| Q-03 | Revision-1 `Gradient 02` had no value | — | Closed by the read: this card uses no gradient, and Figma never sent `Gradient 01/02/03` | resolved — not needed |
| Q-04 | Revision-1 missing type/elevation tokens | — | Text styles resolved by `pnpm ds:figma` on 2026-12-10 (two 14pt styles added). `Elevation 03` resolved: this card has no shadow | resolved |
| Q-05 | Is the whole card clickable, and what does a click do? | inert surface / `<a href>` / `<button onClick>` | Q: Is the whole card clickable? Figma sent only the base state, so I must not guess this from the picture. → A: No — inert surface (chosen in chat) | resolved |
| Q-06 | Media area 238:2495 — flat `#B0B0B0` rect named "image" | photo slot with `image` + `alt` / flat panel / leave out | Q: The 303×287 rounded block is a flat #B0B0B0 rectangle named "image" — there is no actual photo in the design. How should I build it? → A: Photo slot: image + alt props (chosen in chat) | resolved |
| Q-07 | Heart 238:2496 — real control or decoration? | decorative / real save button with `onSave` / leave out | Q: The heart in the top-right of the photo: is it a real control or decoration? → A: Decorative graphic (chosen in chat) | resolved |
| Q-08 | Dots 238:2508 — meaning and whether data-driven | static decorative / prop-driven indicator / leave out | Q: The five dots overlaid on the photo: what are they? → A: Static decorative graphic (chosen in chat) | resolved |
| Q-09 | Target-node mismatch: Q-01 chose `238:2546` (319×268), the link sent was `238:2550` (303×387) | build `238:2550` / go back to `238:2546` | Q: Earlier you chose node 238:2546 (319×268), but the link you just sent is node 238:2550 (303×387) — a different card. Which one is the target? → A: 238:2550 — the card I just linked (chosen in chat) | resolved |
| Q-10 | Card width — Figma fixes it at 303px | keep 303px / fill with fixed 287px media / fill with 303:287 ratio | Q: Figma fixes the card at 303px wide. Should the component keep that, or stretch? → A: Keep 303px exactly as sourced (chosen in chat) | resolved |
| Q-11 | Line height — no token equals the source | `normal` (matches 387px) / `--leading-tight` (381px) / `--leading-normal` (403px) | Settled by measurement, then reported in the chat summary: Figma's own generated code says `leading-[normal]`, and only `normal` reproduces the measured 387px height (§1). `Button.css` already uses the keyword | resolved — `line-height: normal` |
| Q-12 | Five new semantic colour roles; the Figma file declares primitives only, so all are AI proposals | one recommended table in chat, then "Use these roles" / "Change some roles" | Q: Should the five new colour roles be bound exactly as proposed in the table above? → A: Use these roles (AI proposal, chosen in chat) | resolved — pending the tokens revision-5 approval run |
| Q-13 | May the star icon use `--color-text`? | yes / a separate `icon` role | Asked inside the same role table, which listed the star reusing `--color-text` → A: Use these roles (AI proposal, chosen in chat) | resolved — `--color-text` |
| Q-14 | `children` — the Figma card has fixed slots and no free content area | drop / extra slot below the price / keep but render nothing | Q: The starter Card only accepts children. The Figma card has fixed content slots instead. What should happen to that prop? → A: Drop children (chosen in chat) | resolved |

## 10. Verification plan

Nothing below has been run yet, so nothing is reported as passed.

| Target | Expected result from source | Check method | Evidence of completion |
|---|---|---|---|
| Root | 303px wide, 387px tall with the source copy, transparent, no border, no shadow | real iframe + computed style on `[data-testid="ds-card"]` | |
| Media block | 303×287, radius 12px, `#B0B0B0` via `--color-media-placeholder` | computed style vs. §6 | |
| Heart | 24×24, 16px from the media's top and right; fill `#222222` at 0.3 opacity, white 2px round stroke; `aria-hidden` | DOM measurement + computed style + screenshot vs. the §7 path | |
| Dots | 49×6, horizontally centred, 8px above the media's bottom edge; dot 1 white, dots 2–5 `#DDDDDD`, dot 5 r=2; `aria-hidden` | DOM measurement + screenshot vs. §7 | |
| Text block | body top at 287 + 16 = 303; three info lines with 4px gaps; rating right-aligned on the first line with a 4px gap and a 16×16 star box; price 8px below the info block; total 387px | computed style + measurement vs. §1 arithmetic | |
| Type | 14px, weights 590 and 400, tracking 0, `line-height: normal` | computed style vs. the imported `--*-type-body-copy-14pt-*` tokens | |
| Price mixed runs | "$289" at weight 590 and " night" at weight 400 inside one paragraph | DOM inspection of the two spans | |
| Colours | every colour resolves through a semantic token; no primitive or literal in `Card.css` | `pnpm ds:guard` (G1–G16) | |
| Icons | all three SVGs inline in JSX with source geometry and both colours; no `img src` SVG string | DOM inspection | |
| Optional props | omitting `subtitle`, `dates`, `rating`, `price` or `image` removes exactly that element and leaves the rest at source geometry | story render + DOM assertions | |
| Behaviour | none — the part is inert, so no callback, Tab stop or `disabled` assertion applies | `play` asserts the absence of a Tab stop inside the part | |
| Focus | the preserved `.ds-card:focus-visible` rule is unchanged and unreachable without a consumer-supplied `tabIndex` | code review + real Tab run showing no stop inside the part | |
| Stories | autodocs plus real `play` assertions at source dimensions on an approved background; no fake static state cells | `pnpm ai:verify Card` | |
| Regression | no consumer breaks (§3 survey) | `pnpm typecheck`, `pnpm ai:check Card` | |

Required commands, in order: `pnpm ds:apply-token-plan docs/plans/tokens.md` (only after the
revision-5 approval) → implement → `pnpm ai:check Card` → `pnpm ai:verify Card` → `pnpm typecheck` →
`pnpm ds:guard`. Command results and the visual source comparison are reported separately; a check
not yet run is never described as passed.

## 11. User review

- User corrections/decisions: Q-01…Q-14 above, all chosen in chat on 2026-12-10. The revision-1
  target `238:2546` was replaced by `238:2550` (Q-09), which is why this is revision 2.
- Approved revision: none yet.
- Conditions remaining before implementation:
  1. `docs/plans/tokens.md` revision 5 approved by the student, then `status: approved` written and
     `pnpm ds:apply-token-plan docs/plans/tokens.md` run, so the five roles exist in `tokens.css`.
  2. This plan approved by the student for revision 2, then `status: approved` written here.
  3. Implement `Card.tsx`, `Card.css`, `Card.stories.tsx`, `Card.figma.tsx`; run the §10 commands and
     report results honestly, including any `pnpm ds:gen` conflict on the generated story files.
