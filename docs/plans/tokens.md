---
kind: tokens
revision: 6
status: approved
source_url: https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 656315885b7de8a251e3fa242afad26d576b34f619001ea5acfd0b03b2e180e3
content_hash: 57d0bc35a8a19d23ab7bf7c8a8436511761f4e1ab7b5b055aab714726ba8d3fb
open_questions: 0
---
# Color role proposal

Student Figma file / node / read time: Airbnb UI Kit (Community), node `245:3518` ("Colors"), imported 2026-11-19 by `pnpm ds:figma` (first import, 20 colors; the sample colors were removed). The Primary Buttons part node `238:2153` was imported on 2026-11-19 as well; it added two text styles and no new color, so every color row below still cites `245:3518` as the node that declares the primitive. No new Figma read happened for revision 4: the student re-sent the same `245:3518` link, the hook pre-read it at 2026-11-19 10:31, and its 20 declared colors are identical to the imported primitives.

Revision 4 scope (chosen in chat on 2026-11-19):
1. **Make the primary scheme blue.** The student was asked where the blue values should come from, because node `245:3518` declares exactly one blue and no lighter/darker blue step. The student chose **"Use this file's blue #004CC4"**, so `primary`, `primary-hover` and `primary-active` all bind to the already-imported primitive `link` (`#004CC4`, node `245:3518`). No hex is invented, no `color-mix()` and no nearest-color approximation is used.
2. **Color tokens only.** The student chose **"Color tokens only"** for this palette node: revise this role table, no new component and no palette showcase part. This repeats the revision-2 answer "Blue palette only" for the same node.
3. **Keep every other revision-3 row unchanged**, including the four roles the Primary Buttons part needs (`focus-ring`, `focus-ring-gap`, `surface-disabled`, `loading-dot-inactive`), which revision 3 recorded but which were never prepared, approved or applied.

Consequences the student was told in chat before choosing, recorded here so the review is honest:
- **Hover and pressed look identical to the base state.** `primary`, `primary-hover` and `primary-active` carry one value, because the file declares no second blue step and the kit forbids deriving one. `src/components/Button/Button.css` maps `.ds-button--primary:hover` / `:active` to those two roles, so the primary button will change color on hover/press by no amount. A real blue ramp (base / hover / active) still needs a Figma node that declares three blue steps; when the student sends it, the AI runs `pnpm ds:figma "<link>"` and raises the revision.
- **`primary` and `info` now carry the same value.** `info` stays on `link` `#004CC4` (it has been there since revision 1 and nothing else in the file is blue), so informational UI and primary UI are no longer distinguishable by color. Flagged for review below, not silently "fixed".
- **The coral primitives stay in the palette but no role points at them.** `primary-01` `#F6475F`, `primary-02` `#FF385C`, `accent-01` `#F6D7DF` and `accent-02` `#D03660` remain imported Figma primitives; they are only reachable through roles, so after this revision nothing renders coral through a role.
- **The coral gradient tokens are untouched.** `--gradient-primary-buttons-1…6` hold Figma's exact red-to-pink gradient values and are Figma-owned; there is no blue source for them, so they stay coral. Checked on 2026-11-19: they are referenced only by their own definitions in `src/tokens/tokens.css` and by no component CSS, so they recolor nothing today. If the Primary Buttons part is later built exactly per Figma node `238:2153`, its fill comes from those coral gradients and a blue `primary` role will not recolor it.

Revision 5 scope (chosen in chat on 2026-12-10): **five new roles for the Card part**, Figma node
`238:2550` (303×387, variant `cardType = "Default Card"`), read in detail by the prompt hook on
2026-12-10. The AI ran `pnpm ds:figma "<238:2550 link>"` the same day: 0 Figma calls (cached read),
**Added** `Body Copy/14pt Semibold` and `Body Copy/14pt Regular`, **Changed** none, **Kept** 21. That
node declared **no new color**, so every primitive below is still the one imported from `245:3518`
and no revision-4 row changes value or role. The student was shown one recommended role table in chat
and chose **"Use these roles"**.

Why these five and not existing roles: the Card read uses `#5E5E5E` (Neutral 08) for its subtitle and
dates, `#B0B0B0` (Neutral 06) for the media block, `#222222` at 30% (Shade 02 - 30%) plus `#FFFFFF`
for the heart icon, and `#DDDDDD` (Neutral 03) plus `#FFFFFF` for the five photo dots. Only `#222222`
already has a matching role (`text`), which the title, price, rating value and star icon reuse. For
the rest, an existing role either carries a **different value** (`text-secondary` is `#717171`, not
`#5E5E5E`; `loading-dot-inactive` is `#EBEBEB`, not `#DDDDDD`) or carries the same value under a
**different role name** (`border-strong` for an edge, `border` / `surface-disabled` for a hairline and
an inactive control fill, `surface` / `surface-raised` / `on-primary` for panels and a label on blue).
Substituting a near color is forbidden, and repurposing a shared role would silently recolor other
parts, so each gets its own role. No revision-4 role is repurposed and no color value is invented.

Consequences the student was told in chat before choosing, recorded here so the review is honest:
- **`text-tertiary` is an imperfect name.** Its value `#5E5E5E` is *darker* than `text-secondary`
  `#717171`, so the name describes this file's importance ordering rather than lightness. The student
  was offered a rename through "Change some roles" and chose the table as proposed.
- **Four primitives now carry two roles each.** `shade-01` → `surface`, `surface-raised`, `on-primary`
  and now `on-media`; `neutral-03` → `border`, `surface-disabled` and now `indicator-inactive`;
  `neutral-06` → `border-strong` and now `media-placeholder`; `shade-02` → `text` and `focus-ring-gap`.
  Each pairing is deliberate and justified in its row; if a later Figma node declares a distinct value
  for any of these roles, only that role moves.
- **`icon-on-media-scrim` cannot carry its own alpha.** The imported primitive `shade-02-30` is stored
  as plain `#222222`; Figma sent the 30% only as `fill-opacity` on the heart path and as the variable
  *name* "Shade 02 - 30%". The role therefore supplies the hue and the component keeps
  `fill-opacity: 0.3` from the source SVG. No `color-mix()`, no `rgb()` literal and no approximation.
- **`media-placeholder` doubles as the no-image surface.** The Card media layer is named "image" in
  Figma but is a flat `#B0B0B0` rectangle; the student chose a real `image` + `alt` prop with this
  role showing behind or instead of a picture. No picture is invented, downloaded or placeholder-ed.

Revision 6 scope (chosen in chat on 2026-12-10): **five new roles for the Navigation part**, Figma node
`239:2831` (1440×81 desktop bar, layer name "Navigation"), read in detail by the prompt hook on
2026-12-10. The AI ran `pnpm ds:figma "<239:2831 link>"` the same day: 0 Figma calls (cached read),
**Added** `Body Copy/13pt Regular`, **Changed** none, **Kept** 20. That node declared **no new
color** — its seven variables (Shade 01/02, Neutral 02/03/07/08, Primary 02) are all primitives
imported from `245:3518` already — so every row below still cites `245:3518` as the node that
declares the primitive, and no revision-4 or revision-5 row changes value or role. The student was
shown one recommended role table in chat and chose **"Use these roles"**.

Why these five and not existing roles: the Navigation read uses `#EBEBEB` (Neutral 02) for the two
pill borders and the two vertical dividers, `#FF385C` (Primary 02) for the 32px search button and the
12px badge dot, `#717171` (Neutral 07) for the avatar circle and `#FFFFFF` for the silhouette clipped
inside it. The `#FFFFFF` / `#DDDDDD` / `#222222` / `#5E5E5E` uses are already covered by `surface`,
`border`, `text` and `text-tertiary`. For the rest, the only same-value role carries a **different
role name** (`loading-dot-inactive` for #EBEBEB, `text-secondary` for #717171) or a **different
value** (`primary` is `link` #004CC4, not #FF385C, by the student's own revision-4 choice).
Substituting a near color is forbidden and repurposing a shared role would silently recolor other
parts, so each gets its own role. No earlier row is repurposed and no color value is invented.

Consequences the student was told in chat before choosing, recorded here so the review is honest:
- **Coral re-enters the palette through a role.** Revision 4 left `primary-01/02` and `accent-01/02`
  unreachable; `action-brand` and `notification` now bind `primary-02` #FF385C. `primary` stays blue,
  so this file will show a blue `primary` and a coral `action-brand` side by side. That is the sourced
  design, not a mistake, but it is a visible inconsistency to flag at review.
- **Two roles share #FF385C and two share #717171 / #EBEBEB / #FFFFFF.** `action-brand` +
  `notification` on primary-02; `avatar-placeholder` + `text-secondary` on neutral-07;
  `border-subtle` + `loading-dot-inactive` on neutral-02; `on-avatar` + `surface`, `surface-raised`,
  `on-primary`, `on-media` on shade-01. Each pairing is justified in its own row; if a later Figma
  node declares a distinct value for one of them, only that role moves.
- **The `#737373` avatar mask needs no role.** That circle is an alpha mask in the source, so its fill
  never renders. It is not in the imported palette and no role is proposed for it.
- **The search pill's shadow stays unmapped.** Figma sends `drop-shadow(0px 4px 2px rgba(0,0,0,0.04))`;
  the layout shadow tokens are `sm`/`md`/`lg` with different values and a token plan can only add color
  roles. The student chose **"Leave the shadow out"**, so no shadow token is added or approximated and
  the Navigation plan records the omission.

Grounds and who decides: the Figma file declares **primitives only** (`primary-01/02`, `accent-01/02`, `neutral-01…08`, `shade-01/02`, `error-01/02`, `link`, `discounts`) and no semantic roles, so every row below is an AI proposal taken from those Figma names and values. Revision 1 was accepted as a bundle; the four Primary-Buttons rows were accepted as the bundle shown in chat on 2026-11-19; the three blue primary rows are the student's own choice of value and are recorded in the Q&A below.

Rows the file cannot support well, still flagged for review:
- `primary-hover` / `primary-active` — one blue step only, so all three primary roles share `link`. Distinct hover/pressed blues need a Figma node that declares them.
- `info` — same value as `primary` now (`link` `#004CC4`); the file declares no second blue to separate the two roles.
- `warning` — the file has no amber/orange. `error-02` (#C13515) is its most orange-leaning color, so it is proposed for `warning` as well as `danger` until a distinct warning color is exported from Figma.
- `surface-raised` — the file declares one white only (`shade-01`), so raised surfaces reuse it and are separated by the shadow tokens.
- `focus-ring`, `focus-ring-gap`, `surface-disabled`, `loading-dot-inactive` — kept from revision 3, where they were chosen for the Primary Buttons part (Figma node `238:2153`). Note for the review: no `docs/plans/components/Button.md` exists in this repo today (only `Text.md` and `Icon.md`), and `src/components/Button/Button.css` does not reference these four roles yet, so they are applied ahead of the part that needs them.

Typography keeps the starter defaults (no typography plan, no font question). The two text styles imported from node `238:2153` (`Body Copy/16pt Semibold`, `Body Copy/13pt Semibold`) already exist as `--text-type-*` / `--font-weight-type-*` layout tokens and need no role decision here.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node number | Raw value | Grounds |
|---|---|---|---|---|
| bg | neutral-01 | 245:3518 | #F7F7F7 | Lightest step of the file's neutral ramp; page canvas so white cards stand out. |
| surface | shade-01 | 245:3518 | #FFFFFF | The file's only pure white ("shade-01"); cards and panels on the gray page. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Same white as `surface` because the file declares one white only; raised layers are separated by shadow tokens, not by another color. |
| border | neutral-03 | 245:3518 | #DDDDDD | Light hairline step of the neutral ramp; the file's divider gray. |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Clearly darker neutral step for emphasized edges (inputs, outlined controls). |
| text | shade-02 | 245:3518 | #222222 | The file's dark base ("shade-02"); its name and usage are body copy on white. |
| text-secondary | neutral-07 | 245:3518 | #717171 | Mid-dark neutral step; still readable on white, the file's secondary copy gray. |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Light neutral step that stays visible but reads as inactive. |
| primary | link | 245:3518 | #004CC4 | Revision-4 change, the student's choice "Use this file's blue #004CC4". `link` is the only blue primitive node 245:3518 declares, so the brand fill moves from coral `primary-02` to this exact declared value. Shared with `info`, `primary-hover` and `primary-active`; the reason for sharing is that the file declares no other blue. |
| primary-hover | link | 245:3518 | #004CC4 | Revision-4 change. The role must stay bound (Button.css maps `:hover` to it) but the file declares no lighter blue step, and deriving one is forbidden, so it shares `link`. Consequence, told to the student before the choice: hover looks identical to the base state. |
| primary-active | link | 245:3518 | #004CC4 | Revision-4 change. Same as `primary-hover`: the file declares no darker blue step, so the pressed state shares `link` and looks identical to the base state. It takes the place of coral `accent-02` by the student's choice. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White label on the blue primary; the highest-contrast foreground the file declares. Unchanged row, its grounds text now says blue instead of coral. |
| danger | error-02 | 245:3518 | #C13515 | Figma's own "error-02" dark red. |
| success | discounts | 245:3518 | #008A05 | The file's only green ("discounts"), used for positive/savings meaning. |
| warning | error-02 | 245:3518 | #C13515 | The file declares no amber/orange; `error-02` is its most orange-leaning color, so it is shared with `danger` until a distinct warning color is exported. |
| info | link | 245:3518 | #004CC4 | Figma's declared "link" blue, unchanged since revision 1. Now the same value as `primary`; flagged for review above rather than re-bound to a color the file does not declare. |
| focus-ring | neutral-04 | 245:3518 | #D3D3D3 | Revision-3 role, kept. Figma node 238:2180 / 238:2183 draws the focused Primary Button with a 2px `#D3D3D3` border on the button itself; that is the file's declared `neutral-04`, and no existing role carries this value (`border` is #DDDDDD, `border-strong` is #B0B0B0), so substituting one would change the design. |
| focus-ring-gap | shade-02 | 245:3518 | #222222 | Revision-3 role, kept. The same two focus variants put a 4px `#222222` band around that border (outer radius 12). The value is the file's `shade-02`; sharing the primitive with `text` is deliberate — it is the file's only dark step, and here the role is a focus band, not copy. |
| surface-disabled | neutral-03 | 245:3518 | #DDDDDD | Revision-3 role, kept. Figma nodes 238:2186 / 238:2158 (disabled) and 238:2168 / 238:2174 (loading) fill the Primary Button with flat `#DDDDDD` instead of the gradient. The value is the file's `neutral-03`; sharing the primitive with `border` is deliberate — one role names a hairline, this one names an inactive control fill. |
| loading-dot-inactive | neutral-02 | 245:3518 | #EBEBEB | Revision-3 role, kept. The loading indicator of nodes 238:2168 / 238:2174 is a 36x8 Figma SVG of three r=4 dots: the first is `#EBEBEB` (the file's `neutral-02`) and the other two are white. No existing role carries #EBEBEB, so the dimmed dot needs its own role; the two white dots reuse `on-primary` because they are this button's foreground in the same state. |
| media-placeholder | neutral-06 | 245:3518 | #B0B0B0 | Revision-5 role for the Card part, Figma node `238:2550`, layer `238:2495` (named "image", 303x287, radius 12). Figma fills that block with its declared Neutral 06. `border-strong` already carries neutral-06 but names an emphasized edge, not a media surface, so the primitive is shared deliberately and the role is new. It is also the surface shown when the Card's optional `image` prop is absent. |
| text-tertiary | neutral-08 | 245:3518 | #5E5E5E | Revision-5 role for Card node `238:2550`, layers `238:2501` ("Yosemite National Park") and `238:2502` ("Oct 23 - 28"), which Figma binds to its declared Neutral 08. No existing role carries #5E5E5E: `text-secondary` is neutral-07 #717171, a different value, and substituting the nearest color is forbidden. Name flagged to the student in chat — #5E5E5E is darker than `text-secondary`, so the name follows this file's importance order, not lightness. The student chose "Use these roles". |
| icon-on-media-scrim | shade-02-30 | 245:3518 | #222222 | Revision-5 role for the Card heart icon, node `238:2496`. The Figma path carries `fill="#222222"` with `fill-opacity="0.3"` and the file declares the variable "Shade 02 - 30%". The imported primitive `shade-02-30` stores #222222 without the alpha, so the 30% stays as `fill-opacity: 0.3` next to this role; the pair reproduces the source exactly with no `color-mix()` and no approximation. |
| on-media | shade-01 | 245:3518 | #FFFFFF | Revision-5 role for foreground drawn on top of the Card media block: the heart's 2px white stroke (node `238:2496`) and the active photo dot (node `238:2509`, circle 1). Three existing roles already carry shade-01 — `surface`, `surface-raised` and `on-primary` — but they name a panel, a raised panel and a label on the blue primary; none names a foreground on a photo, so the primitive is shared deliberately and the role is new. |
| indicator-inactive | neutral-03 | 245:3518 | #DDDDDD | Revision-5 role for the four inactive photo dots of Card node `238:2509` (circles 2-5; the fifth is r=2 in the source and stays that way). `border` and `surface-disabled` carry neutral-03 but name a hairline and an inactive control fill; `loading-dot-inactive` is neutral-02 #EBEBEB, a different value. Shared primitive, distinct role. |
| border-subtle | neutral-02 | 245:3518 | #EBEBEB | Revision-6 role for the Navigation part, Figma node `239:2831`: the search pill's 1px border (layer `27:9260`), the avatar pill's 1px border (layer `I8:194;6:747`) and the two 24px vertical dividers between the pill's labels (layers `I27:9260;27:9203` and `I27:9260;27:9205`, 1px `#EBEBEB` strokes rotated 90°). `loading-dot-inactive` is the only other role on neutral-02 and names a dimmed loading dot, not an edge or a divider, so the primitive is shared deliberately and the role is new. |
| action-brand | primary-02 | 245:3518 | #FF385C | Revision-6 role for the Navigation search button, layer `I27:9260;27:9207`: a 32px circle filled with the file's declared Primary 02. `primary`, `primary-hover` and `primary-active` are bound to `link` #004CC4 by the student's revision-4 choice and rebinding them would recolour Button and every other consumer, so the coral action fill gets its own role. The value is the imported primitive exactly; nothing is derived, mixed or approximated. |
| notification | primary-02 | 245:3518 | #FF385C | Revision-6 role for the 12px badge dot on the Navigation avatar, layer `I8:194;6:792` (circle r=5.5 filled #FF385C with a 1px white stroke, positioned over the avatar circle's top-right). A badge is a different role from a clickable action fill, so it does not reuse `action-brand`; the two share primary-02 deliberately and either can move later without the other. |
| avatar-placeholder | neutral-07 | 245:3518 | #717171 | Revision-6 role for the Navigation avatar's 30px circle, layer `I8:194;6:790`, which Figma fills with its declared Neutral 07. `text-secondary` carries the same value but names secondary copy, so the primitive is shared deliberately — the same pattern as revision 5's `media-placeholder` on neutral-06. It is the surface behind the user silhouette, not text. |
| on-avatar | shade-01 | 245:3518 | #FFFFFF | Revision-6 role for the white person silhouette clipped inside that avatar circle, mask group `I8:194;6:793` (head circle r=6.5625 and body circle r=11.25, both #FFFFFF, clipped by a 24.375px alpha mask whose own #737373 fill never renders and therefore needs no role). `on-media` names a foreground on a photo, `on-primary` a label on the action fill and `surface` a panel, so this fifth role on shade-01 is new. The badge dot's 1px white ring reuses `surface`, the pill surface it knocks out against, so no extra role is added for it. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.66:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| text-tertiary | bg | 6.05:1 | pass |
| text-tertiary | surface | 6.48:1 | pass |
| text-tertiary | surface-raised | 6.48:1 | pass |
| on-primary | primary | 7.42:1 | pass |
| on-primary | primary-hover | 7.42:1 | pass |
| on-primary | primary-active | 7.42:1 | pass |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 5.18:1 | pass |
| warning | surface | 5.54:1 | pass |
| success | bg | 4.23:1 | warning |
| success | surface | 4.53:1 | pass |
| info | bg | 6.92:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student review

- Revision 1 (approved, applied): the whole coral role table was accepted, and the student chose "Keep coral #FF385C" for `primary`.
- Revision 2 (never approved, superseded by revision 3): asked with `ask_user_question` on 2026-11-19 —
  - Q: This node is the Figma "Colors" palette page, not a component — what should I do with it? → A: "Blue palette only" — revise the token plan so the roles use blue; no new component or showcase part (chosen in chat).
  - Q: Where should the blue values come from? → A: "I'll send a Figma link with blues" — the student supplies a Figma node that declares blue steps (chosen in chat). That link has not arrived, so revision 2 stayed blocked with three unfilled rows.
- Revision 3 (never approved, superseded by revision 4): decisions asked with `ask_user_question` on 2026-11-19 while planning the Primary Buttons part (Figma node `238:2153`) —
  - Q: The Figma fill is a red-to-pink gradient saved as exact tokens, and the blue palette is still waiting for a Figma node that declares blue steps — how should I handle this part? → A: "Figma now, blue later" — build `variant="primary"` exactly per Figma with the gradient fills; the blue scheme stays deferred (chosen in chat).
  - Q: The 4 new roles must be applied before the button can be styled, and they live in this file, whose revision 2 was blocked on the blue node — which way? → A: "Coral now, blue later" — revision 3 restores the approved revision-1 coral rows plus the 4 new roles; blue becomes a later revision (chosen in chat).
  - Q: How should the four unmapped Figma colors get their roles? (recommended table shown in chat: focus-ring #D3D3D3, focus-ring-gap #222222, surface-disabled #DDDDDD, loading-dot-inactive #EBEBEB) → A: "Use these roles" (AI proposal, chosen in chat).
  - Revision 3 was never prepared, approved or applied; `src/tokens/tokens.css` still carries the revision-1 roles today.
- Revision 4 decisions, asked with `ask_user_question` on 2026-11-19 after the student re-sent the `245:3518` link with "change the color scheme to blue":
  - Q: This Colors node declares only one blue (`link #004CC4`) and no lighter/darker blue steps. Where should the blue primary values come from? (options offered: send a Figma node with blues; use this file's blue #004CC4 — with the stated consequence that hover and pressed look identical to the base state; keep coral for now) → A: "Use this file's blue #004CC4" — `primary`, `primary-hover` and `primary-active` all bind to the imported primitive `link` (chosen in chat).
  - Q: "Implement this design" — the node is a palette sheet, so what should actually be built? (options offered: color tokens only; also build a Colors showcase part; also a Colors page on my website) → A: "Color tokens only" — revise this role table, no new component and no showcase part (chosen in chat).
- Revision 5 decisions, asked with `ask_user_question` on 2026-12-10 while planning the Card part (Figma node `238:2550`):
  - Q: Should the five new colour roles be bound exactly as proposed in the table shown in chat? (recommended table shown in chat: `media-placeholder` #B0B0B0, `text-tertiary` #5E5E5E, `icon-on-media-scrim` #222222 @ 30%, `on-media` #FFFFFF, `indicator-inactive` #DDDDDD; plus the star icon reusing the existing `text` role) → A: "Use these roles" (AI proposal, chosen in chat).
  - The student was also told in chat that `text-tertiary` (#5E5E5E) is darker than `text-secondary` (#717171) and was offered a rename through "Change some roles"; the table was accepted as proposed.
  - Related Card decisions taken in the same two chat rounds and recorded here because they justify the roles: the media block is a real `image` + `alt` slot with `media-placeholder` behind it; the heart is a decorative graphic; the five dots are a static decorative graphic; the card is an inert surface; the card keeps its sourced 303px width; `children` is dropped. Those live in `docs/plans/components/Card.md`.
- Revision 6 decisions, asked with `ask_user_question` on 2026-12-10 while planning the Navigation part (Figma node `239:2831`):
  - Q: Should the five new colour roles be bound exactly as proposed in the table shown in chat? (recommended table shown in chat: `border-subtle` #EBEBEB, `action-brand` #FF385C, `notification` #FF385C, `avatar-placeholder` #717171, `on-avatar` #FFFFFF; plus `surface`, `border`, `text`, `text-tertiary` and `on-primary` reused unchanged) → A: "Use these roles" (AI proposal, chosen in chat).
  - Q: The search pill carries `drop-shadow(0px 4px 2px rgba(0,0,0,0.04))`, no shadow token carries that value and a token plan can only add colour roles — what should I do? (options offered: leave the shadow out; use `--shadow-sm` 0 1px 2px / 6%; use `--shadow-md` 0 4px 12px / 8%) → A: "Leave the shadow out" — no shadow token is added and no near value is substituted (chosen in chat).
  - The student was also told in chat that revision 4 made `primary` blue, so binding coral #FF385C to `action-brand` puts a blue `primary` and a coral action fill side by side; the table was accepted as proposed.
  - Related Navigation decisions taken in the same chat rounds, recorded here because they justify the roles: the part is named `Navigation`; the three Figma instances ("Drop down", "Login", "Logo") are built inside this one part rather than imported as kit parts; the logo uses the PNG exported from the Figma node; the bar keeps its sourced fixed 1440px width; the five actionable areas are three real buttons plus two real links; only a `:focus-visible` ring is added, with no hover or pressed visuals because the source sends none. Those live in `docs/plans/components/Navigation.md`.
- Every row above is filled from an imported Figma primitive and its exact declared value, so the plan has no unfilled row and `open_questions: 0`.
- Next steps in order: `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` (computes the contrast table and the hashes; it does not approve) → the AI summarizes role → color in chat → the AI asks "Approve revision 6" / "Change something" → only after the student picks approval does the AI change the `status:` line alone and run `pnpm ds:apply-token-plan docs/plans/tokens.md`.
- No `.ds/*.json`, `src/tokens/**` or component file is edited by hand; the student is never asked to open or edit this file.
- Still wanted later, unchanged: a Figma node that declares three blue steps, so `primary-hover` and `primary-active` can differ from `primary` and `info` can be separated from `primary`.
