---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/26121548D?node-id=239-2831
facts_complete: true
open_questions: 0
---

# Component implementation plan — Navigation

Build target: Figma node **`239:2831`** (1440×81, layer name "Navigation", variant property
`type = "Main Navigation"`), implemented as a **new** kit part `Navigation`. All ten questions are
answered and the token roles this part needs were approved and applied as `docs/plans/tokens.md`
revision 6 on 2026-12-10. The source contains **one state only** — no hover, pressed, focus or
disabled specimen. No implementation file has been touched yet.

## 1. Request and applied rules

- Requested work: "build the Navigation component for me and update the storybook", link to node
  `239:2831`. The first link the student sent (`234:2096`) is the documentation **section** that
  holds this instance; its read returned sparse metadata only and it is context, not a target.
- Common rules read: `docs/ai/work-card.md` v1 (§§0–7).
- Figma file / node / read time / cache: file `FNAQobisu71Q9FhrJ1kVnu` ("26121548D"), node
  **`239:2831`**, read in detail by the prompt hook on 2026-12-10. Facts file:
  `node_modules/.cache/ds-figma/facts-FNAQobisu71Q9FhrJ1kVnu-239-2831.md` plus its full base code
  `facts-FNAQobisu71Q9FhrJ1kVnu-239-2831-239-2831.tsx`.
- Assets: the facts file lists 12 assets that were not inlined. All 12 were downloaded from the
  Figma asset server on 2026-12-10 into `var/figma-assets/nav/` and read, so every icon's geometry,
  size, stroke and color below is measured, not guessed.
- Token import run by the AI on 2026-12-10: `pnpm ds:figma "<239:2831 link>"` — 0 Figma calls (cached
  read). **Added** `Body Copy/13pt Regular`; **Changed** none; **Kept** 20. The node declared **no
  new color**, so no palette change came from it. `Gradient 01/02/03` values were not sent by Figma
  and no token was made; this part uses no gradient.
- Token roles: `docs/plans/tokens.md` **revision 6** (approved in chat, applied with
  `pnpm ds:apply-token-plan`) added the five roles this part needs — `border-subtle`,
  `action-brand`, `notification`, `avatar-placeholder`, `on-avatar`. Semantic tier went 25 → 30 and
  all five are present in `src/tokens/tokens.css`.
- Target code/token baseline: `src/tokens/tokens.css` as regenerated on 2026-12-10 (primitive 20 ·
  layout 58 · semantic 30).

## 2. Component role and the AI's interpretation

| Item | Confirmed fact and source | AI interpretation | Student's confirmation |
|---|---|---|---|
| Part role | Node `239:2831` is a 1440×81 bar holding a brand mark, one search control, one link and two icon buttons (facts file, base code). The section text at `234:2099` calls it "Navigation that helps users move between different pages or sections". | A site **header**, not a list of navigation links: only "Become a Host" is an actual link today. Root element `<header>` with class `ds-navigation` and `data-testid="ds-navigation"`. | **Confirmed** — Q-10: `<header>` (chosen in chat). |
| Clickable areas | The source has four visually separate controls: the pill instance `27:9260`, the text `I8:194;8:187`, the globe group `I8:194;6:807`, the avatar pill `I8:194;6:802`; plus the logo `8:192`. | Five actionable areas: logo link, search-pill button, host link, globe button, avatar button. The three text segments inside the pill ("Anywhere", "Any week", "Add guests") are **not** separate controls — the source has them as one instance with no per-segment interaction data. | **Confirmed** — Q-07 "Buttons + real links" (chosen in chat). |
| Click / selection behaviour | Figma sends no interaction data for this node. | Search pill, globe and avatar are `<button type="button">` calling `onSearchClick` / `onLanguageClick` / `onMenuClick`. "Become a Host" is `<a href={hostHref}>`, the logo is `<a href={logoHref}>`. No panel, menu, dropdown or route is invented: the callbacks only report the click. | **Confirmed** — Q-07 (chosen in chat). |
| Keyboard / focus scope | No focus specimen in the source. | Native `<button>`/`<a>` semantics, so Enter and Space work with no extra code. Tab order follows source order: logo → search pill → host link → globe → avatar. `:focus-visible` on each of the five controls uses the Button part's ring (`2px` outline `--color-focus-ring` + `4px` band `--color-focus-ring-gap`). The ring wraps **each control itself**, never the whole bar. No `:hover` and no `:active` rule at all. | **Confirmed** — Q-08 "Focus ring only, no hover" (chosen in chat). |
| Disabled behaviour | No disabled specimen in the source. | No `disabled` prop is added: nothing in the source or the answers defines a disabled look, and inventing one would add an unsourced visual state. The controls are real buttons and links, so a consumer can still pass `disabled` through the spread props on a button; no story shows a disabled state. | Recorded as an interpretation; approved with this plan. |
| Badge dot | The base state contains a 12px coral dot with a 1px white ring on the avatar (`I8:194;6:792`). | It is part of the base state, so it renders unconditionally. No `hasNotification` prop: the source sends no variant without it. | Recorded as an interpretation; approved with this plan. |

## 3. Existing parts and change scope

- Same-role existing parts: **none**. `src/components/` has no Navigation/Header/Navbar part, and
  `docs/plans/components/` holds only `Button.md`, `Card.md`, `Icon.md`, `Text.md`. The kit's
  existing `Dropdown` is **not** a match: the Figma instance is named "Drop down" but its original
  component/set name is unknown, and matching by name is required — matching by appearance is
  forbidden (Q-02).
- Conventions reused from the most recent approved part (`Card`, revision 2): `forwardRef` +
  `HTMLAttributes` spread, `ds-<name>` / `ds-<name>__<element>` classes, semantic and layout tokens
  only, `calc(var(--spacing) * n)` for measured values that are not 4px multiples, `line-height:
  normal`, inline SVG glyphs whose colors come from CSS, hand-written stories with real `play`
  assertions on computed styles.
- Existing consumers affected: **none** — this is a new part and nothing imports it.
- Files to change (all new, nothing existing is modified):
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
  - `src/components/Navigation/logo.png` — the 102×32 PNG exported by Figma for layer `8:192`,
    copied byte-for-byte from `var/figma-assets/nav/imgLogo.png` (Q-03). Imported with
    `import logoSrc from "./logo.png"`; `src/vite-env.d.ts` already references `vite/client`, which
    declares `*.png` modules, so `pnpm typecheck` accepts it.
- Note, not a change: `taxonomy.json`'s "Navigation (Global)" category lists `Navbar`, `Header`,
  `NavigationMenu` and others but not the bare word `Navigation`, so the docs coverage table will
  report this part as *unclassified*. That is cosmetic and this plan does not edit `taxonomy.json`;
  say so and it becomes a separate one-word change.

## 4. Nested parts

The three Figma instances directly below the requested node, exactly as the pre-analysis reported
them. Their original component/set names are **not exposed** by the metadata or the generated code,
so none of them could be matched to a kit part by name; the student resolved all three rows.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Drop down (`I239:2831;27:9260`) | unknown — not exposed by metadata or generated code; the layer is named "Drop down" | none confirmed | Navigation (`239:2831`) | none — drawn inside this part from the Figma SVG, as `.ds-navigation__search` | confirmed |
| Login (`I239:2831;8:194`) | unknown — not exposed by metadata or generated code; the layer is named "Login" | none confirmed | Navigation (`239:2831`) | none — drawn inside this part from the Figma SVG, as `.ds-navigation__actions` | confirmed |
| Logo (`I239:2831;8:227`) | unknown — not exposed by metadata or generated code; the layer is named "Logo" | none confirmed | Navigation (`239:2831`) | none — the PNG Figma exported for layer `8:192`, rendered as `<img>` inside `.ds-navigation__logo` | confirmed |

- All three rows were resolved by the student in chat (Q-02 for the three instances, Q-03 for the
  logo's source file); none is an AI interpretation marked confirmed by the AI.

- No kit component is imported by this part, and no kit part is modified. Because nothing is
  imported, there is no child `data-testid` to render inside the composite root and no
  child-to-composite callback to wire; the three areas are this part's own elements and its own
  callbacks. Evidence: `src/components/` contains no part whose original Figma name matches
  "Drop down", "Login" or "Logo", and the kit's `Dropdown` was explicitly not substituted.
- The adopted starter parts `Text` and `Icon` are **not** used, matching the Card precedent: labels
  are real `<p>`/`<span>` elements carrying the imported `--*-type-body-copy-*` tokens, and the five
  glyphs are inline SVG in this part's own TSX so their geometry and stroke stay sourced.

## 5. Full list of Figma states and sizes

| Figma node / combination | Read evidence | Event or persistent state | Applies to | Values/structure differing from base | Icons present | Code API / CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| `239:2831` base, `type = "Main Navigation"`, 1440×81 | facts `.md` + `.tsx`, hook read 2026-12-10; 12 assets downloaded and read the same day | click on each of the five controls; `:focus-visible` on each of the five controls | the whole bar | — this is the base state | all 12 assets present | `.ds-navigation` root; `__logo`, `__search`, `__search-fields`, `__search-divider`, `__search-submit`, `__actions`, `__host`, `__language`, `__menu`, `__avatar`, `__badge` | confirmed |

- Focus ring scope and grounds: the ring wraps **each control itself** — the 50px pill, the host
  link's text box, the 16px globe button, the 81×38 avatar pill and the logo link — never the whole
  1440px bar. Values come from the Button part's Figma focus variants `238:2180` / `238:2183`
  (2px `#D3D3D3` outline + 4px `#222222` band), which is where `--color-focus-ring` and
  `--color-focus-ring-gap` were sourced; nothing was read for this node, so the student chose it
  (Q-08).
- States genuinely absent from the source: hover, pressed, focused, disabled, loading; a narrower or
  mobile layout; a guest-vs-authenticated avatar; a pill with different label widths; an unread-vs-read
  badge. None of these is drawn, faked or exposed as a prop.
- Unread / failed / truncated reads: none for the target. The earlier `234:2096` section read was
  sparse by design (section node) and is context only. The `.md` facts file was cut mid-code and the
  remainder was read from the named `.tsx` variant file, which the facts file itself points to.

## 6. Color, alpha and design-token mapping

All values are the Figma-declared variables for this node (Shade 01/02, Neutral 02/03/07/08,
Primary 02). Every color is referenced through the **semantic** layer; no primitive, hex, `rgb()`
literal, `color-mix()` or nearest-color substitution appears in the CSS.

| Element / state | Figma value · alpha / variable | primitive | semantic role | Computed CSS value | Value and role match | Notes |
|---|---|---|---|---|---|---|
| Bar fill | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-surface` | `rgb(255,255,255)` | match | Opaque, so no parent canvas shows through. |
| Bar border (1px) | `#DDDDDD` · 1 / Neutral 03 | neutral-03 | `--color-border` | `rgb(221,221,221)` | match | Width from `--border-width-thin`. |
| Search pill fill | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-surface` | `rgb(255,255,255)` | match | `surface-raised` carries the same value; `surface` is used because the source names one white and the shadow that would separate them is left out (Q-06). |
| Search pill border (1px) | `#EBEBEB` · 1 / Neutral 02 | neutral-02 | `--color-border-subtle` | `rgb(235,235,235)` | match | New role, tokens revision 6. |
| Two vertical dividers (1×24, 1px stroke) | `#EBEBEB` · 1 / Neutral 02 | neutral-02 | `--color-border-subtle` | `rgb(235,235,235)` | match | Same role as the pill edge: one hairline value in this design. |
| "Anywhere", "Any week" | `#222222` · 1 / Shade 02 | shade-02 | `--color-text` | `rgb(34,34,34)` | match | 13px / 590. |
| "Add guests" | `#5E5E5E` · 1 / Neutral 08 | neutral-08 | `--color-text-tertiary` | `rgb(94,94,94)` | match | 13px / 400. Role added in tokens revision 5. |
| Search button circle (32px) | `#FF385C` · 1 / Primary 02 | primary-02 | `--color-action-brand` | `rgb(255,56,92)` | match | New role, tokens revision 6. `--color-primary` is blue `#004CC4` by the student's revision-4 choice and is **not** used here. |
| Magnifier glass + handle (2px stroke) | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-on-primary` | `rgb(255,255,255)` | match | Foreground on the action fill. |
| "Become a Host" | `#222222` · 1 / Shade 02 | shade-02 | `--color-text` | `rgb(34,34,34)` | match | 14px / 590. |
| Globe icon (1.5px stroke ×3 paths) | `#222222` · 1 / Shade 02 | shade-02 | `--color-text` | `rgb(34,34,34)` | match | Icon reuses the `text` role, Card precedent. |
| Hamburger icon (1.5px stroke ×3 lines) | `#222222` · 1 / Shade 02 | shade-02 | `--color-text` | `rgb(34,34,34)` | match | Same as above. |
| Avatar pill fill | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-surface` | `rgb(255,255,255)` | match | |
| Avatar pill border (1px) | `#EBEBEB` · 1 / Neutral 02 | neutral-02 | `--color-border-subtle` | `rgb(235,235,235)` | match | |
| Avatar circle (30px) | `#717171` · 1 / Neutral 07 | neutral-07 | `--color-avatar-placeholder` | `rgb(113,113,113)` | match | New role, tokens revision 6; `text-secondary` holds the same value but names copy. |
| Person silhouette (head + body) | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-on-avatar` | `rgb(255,255,255)` | match | New role, tokens revision 6. |
| Badge dot fill | `#FF385C` · 1 / Primary 02 | primary-02 | `--color-notification` | `rgb(255,56,92)` | match | New role, tokens revision 6. |
| Badge dot ring (1px stroke) | `#FFFFFF` · 1 / Shade 01 | shade-01 | `--color-surface` | `rgb(255,255,255)` | match | Reuses `surface`: the ring is the pill surface the dot knocks out against. No extra role. |
| Focus ring (all five controls) | not in this node's source | neutral-04 / shade-02 | `--color-focus-ring` + `--color-focus-ring-gap` | `rgb(211,211,211)` / `rgb(34,34,34)` | chosen, not sourced | Q-08; values sourced from Button focus variants `238:2180`/`238:2183`. |

- Component fill vs. Figma parent background: the bar's own fill is opaque `#FFFFFF` with a 1px
  `#DDDDDD` border, so the parent canvas is irrelevant to this part's appearance. Stories keep the
  default Storybook canvas and do not paint an invented page background behind the bar.
- Several candidates shared one value; choice grounds: `#FFFFFF` has five roles (`surface`,
  `surface-raised`, `on-primary`, `on-media`, `on-avatar`) — each use above takes the role whose name
  matches its job (panel fill, foreground on the action fill, foreground on the avatar). `#EBEBEB`
  has two (`loading-dot-inactive`, `border-subtle`) — the loading-dot role names a different job and
  was rejected. `#FF385C` has two (`action-brand`, `notification`), deliberately split so a click
  target and a badge can diverge later.
- New tokens and why existing ones cannot serve: see `docs/plans/tokens.md` revision 6, rows
  `border-subtle`, `action-brand`, `notification`, `avatar-placeholder`, `on-avatar`. Generation path
  was `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` → chat summary → student approval →
  `pnpm ds:apply-token-plan docs/plans/tokens.md`; verified present in `src/tokens/tokens.css`.
- **Left out on purpose:** the search pill's `drop-shadow(0px 4px 2px rgba(0,0,0,0.04))`. No shadow
  token carries that value (`--shadow-sm` is `0 1px 2px / 6%`, `--shadow-md` `0 4px 12px / 8%`), a
  token plan can only add color roles, and the student chose "Leave the shadow out" (Q-06). No
  `box-shadow` is written for the pill and no near value is substituted.
- Alpha: every fill and stroke in this node is fully opaque. The only alpha in the source is the
  shadow above, which is left out.
- Radius: the pill's `500px` and the avatar pill's `29px` both map to the existing `--radius-full`
  (9999px). On a 50px-tall and a 38px-tall box, CSS clamps any radius above half the height to the
  same fully-rounded pill, so the rendered shape is identical to the source — not an approximation.
  The 30px avatar circle and the 32px search circle are SVG circles, so no radius token is involved.

## 7. Source icons and assets

All 12 assets below were downloaded from the Figma asset server on 2026-12-10 into
`var/figma-assets/nav/` and read, so the geometry in the last column is the source's own. Each is
rewritten as inline SVG JSX in `Navigation.tsx` (except the PNG), with fills and strokes coming from
`Navigation.css`; no SVG is used as an `img src`, no multicolor glyph is flattened, and `currentColor`
is not used because every glyph here carries two colors or a color that differs from its text.

| Asset / Figma node | Source file / vector | Size · color · stroke · rotation | States where it appears | States where it does not | Confirmed |
|---|---|---|---|---|---|
| `imgLogo` · `8:192` | PNG, `37640204d9db…png` | 102×32 raster, no stroke, no rotation | base | every other state (none exist) | confirmed — copied to `src/components/Navigation/logo.png` (Q-03) |
| `imgLine1` · `I27:9260;27:9203` | SVG `5b09306cf0eb…` | source 24×1, `line` y=0.5 x 0→24, 1px stroke `#EBEBEB`, wrapper rotates it 90° → rendered 1×24 vertical | base | — | confirmed — rotation folded into the JSX geometry: 1×24 SVG, line x=0.5 y 0→24 |
| `imgLine2` · `I27:9260;27:9205` | SVG `904f422b97a5…` | identical to `imgLine1` | base | — | confirmed — same element, second instance |
| `imgGroup2` · `I27:9260;27:9207` | SVG `ae77ff1a55e7…` | 32×32: `circle` r=16 fill `#FF385C`; `circle` cx15 cy15 r=4 2px stroke `#FFFFFF`; `line` (17.0503,17.4645)→(21.2929,21.7071) 2px stroke `#FFFFFF`; no linecap declared, so none is added | base | — | confirmed |
| `imgFrame17` · `I8:194;6:761` | SVG `e461e6a97d9d…` | 14×9.5: three `line`s x 0→14 at y 0.75 / 4.75 / 8.75, 1.5px stroke `#222222` | base | — | confirmed — placed at left 12, top 13.5 inside the avatar pill, which is where the source's `inset -18.75%` puts the 9.5px canvas under its 8px box |
| `imgGroup3` · `I8:194;6:790` | SVG `5cae5529ec09…` | 30×30: `circle` r=15 fill `#717171` | base | — | confirmed |
| `imgEllipse8` · `I8:194;6:792` | SVG `b7532e0505b0…` | 12×12: `circle` r=5.5 fill `#FF385C`, 1px stroke `#FFFFFF` (source declares no stroke-width, so 1 is the default and is kept) | base | — | confirmed — center lands at (28,4) of the 32×34 avatar group |
| `imgGroup5` · `I8:194;6:795` | SVG `d652e8e77de9…` | 24.375×24.375 `circle` fill `#737373`, used **only** as an alpha mask | base | — | confirmed — its fill never renders, so `#737373` needs no token and none is proposed; reproduced as an SVG `clipPath` circle r=12.1875 centered (17,17) |
| `imgGroup6` · `I8:194;6:796` | SVG `deaef81606f1…` | 22.5×33.75: `circle` r=6.5625 at (11.25,6.5625) + `circle` r=11.25 at (11.25,22.5), both fill `#FFFFFF` | base | — | confirmed — inside the clip: head center (17,15.1225) r 6.5625, body center (17,31.0625) r 11.25 |
| `imgEllipse11` · `I8:194;6:803` | SVG `a3904f2c47e1…` | 17.5 canvas, `circle` r=8, 1.5px stroke `#222222`; the layout box is 16×16 and the canvas overflows 0.75px on each side | base | — | confirmed — composed into one 16×16 globe SVG, `circle` cx8 cy8 r8, `overflow: visible` |
| `imgEllipse12` · `I8:194;6:804` | SVG `8d49ec30b4dc…` | 7.5×17.5 canvas, `ellipse` rx=3 ry=8, 1.5px stroke `#222222`; center lands at (8,8) of the same 16×16 box | base | — | confirmed — `ellipse` cx8 cy8 rx3 ry8 |
| `imgLine8` · `I8:194;6:806` | SVG `837914201…` | 16×1.5 canvas, `line` y=0.75 x 0→16, 1.5px stroke `#222222`; the source puts its center at y=8.25 of the 16×16 box, 0.25px below the circle's center | base | — | confirmed — kept at y=8.25 exactly as sourced, not "corrected" to 8 |

## 8. Public API and real functionality

| Prop / event | Grounds | Default / allowed values | Real behaviour / result | Keyboard / disabled handling | Confirmed |
|---|---|---|---|---|---|
| `logoHref` | The logo is a brand mark in a site header; the source sends no destination | `string`, **required** | Renders `<a class="ds-navigation__logo" href>` wrapping the `<img>` | Native link: Enter activates, Tab reaches it first | Q-07, Q-09 |
| `logoAlt` | The PNG has no text in the design, so its name cannot be sourced | `string`, **required** | Becomes the `<img alt>`, the link's accessible name | — | Q-09 |
| `location` | Figma copy `I27:9260;27:9202` | `string`, default `"Anywhere"` | First pill segment, 13px/590 `--color-text` | Inside the pill button's name | Q-07 |
| `dates` | Figma copy `I27:9260;27:9204` | `string`, default `"Any week"` | Second pill segment, 13px/590 `--color-text` | Inside the pill button's name | Q-07 |
| `guests` | Figma copy `I27:9260;27:9206` | `string`, default `"Add guests"` | Third pill segment, 13px/400 `--color-text-tertiary` | Inside the pill button's name | Q-07 |
| `onSearchClick` | The pill is one instance and reads as the search entry point | `(event: MouseEvent<HTMLButtonElement>) => void`, optional | Fires on click and on Enter/Space; nothing opens, because no panel exists in the source | `<button type="button">`, native keyboard | Q-07 |
| `hostHref` | Figma copy "Become a Host" is a link-styled label with no destination in the source | `string`, **required** | Renders `<a class="ds-navigation__host" href>` | Native link | Q-07, Q-09 |
| `hostLabel` | Figma copy `I8:194;8:187` | `string`, default `"Become a Host"` | The link's text and accessible name | — | Q-07 |
| `languageLabel` | The globe icon has no text in the design | `string`, **required** | Becomes the globe button's `aria-label` | Icon-only button must be named | Q-09 |
| `onLanguageClick` | Icon-only control, no behaviour in the source | `(event: MouseEvent<HTMLButtonElement>) => void`, optional | Fires on click and on Enter/Space | `<button type="button">` | Q-07 |
| `menuLabel` | The avatar pill has no text in the design | `string`, **required** | Becomes the avatar button's `aria-label` | Icon-only button must be named | Q-09 |
| `onMenuClick` | Icon-only control, no behaviour in the source | `(event: MouseEvent<HTMLButtonElement>) => void`, optional | Fires on click and on Enter/Space. No `aria-haspopup`/`aria-expanded`: no menu exists in the source, so claiming one would be speculative | `<button type="button">` | Q-07 |
| `className` | Kit convention (Card, Button) | `string`, optional | Appended to `ds-navigation` on the root | — | convention |
| `...rest` | Kit convention: `Omit<HTMLAttributes<HTMLElement>, "className">` | — | Spread onto the `<header>` root | — | convention |

- No `type`/`variant` prop: Figma's code exposes `type?: "Main Navigation"` with a single value and
  the read found no other variant, so there is nothing to switch.
- Every control is a real element, so there is no `as` prop, no `role` override and no
  `onClick` on a `<div>`.

## 9. Q&A and the student's decisions

| ID | Unresolved item and grounds | Options / impact of each | Student's answer | Status |
|---|---|---|---|---|
| Q-01 | The node is not a Component or Component Set, so the part name is not decided | "Navigation" (matches the layer name) / "Header" / "NavBar" — each sets the folder, class prefix and test id | Q: What should this part be called? → A: "Navigation" (chosen in chat) | resolved |
| Q-02 | Three instances ("Drop down", "Login", "Logo") have unknown original component names, so no kit match is allowed | Build all three inside this part / treat them as separate shared components and plan each first / leave out the pill and the actions | Q: How should I treat them? → A: "Build all three inside this part" (chosen in chat) | resolved |
| Q-03 | The logo is a 102×32 raster PNG and `my-assets/images/` is empty | Use the PNG exported from Figma / student drops their own file into `my-assets/images/` / make it a prop with no picture | Q: Where should the logo come from? → A: "Use the PNG from Figma" (chosen in chat) | resolved |
| Q-04 | The source is absolutely positioned in a fixed 1440px frame | Fixed 1440px as sourced / fluid width with the same measured sizes (would invent the in-between behaviour) | Q: How wide should the component be? → A: "Fixed 1440px as sourced" (chosen in chat) | resolved |
| Q-05 | Five colors have no semantic role with a matching job | Use the recommended five-role table / change some roles | Q: Should the five new colour roles be bound exactly as proposed? → A: "Use these roles" (AI proposal, chosen in chat) — recorded in `docs/plans/tokens.md` revision 6 | resolved |
| Q-06 | The pill's `0 4px 2px rgba(0,0,0,0.04)` shadow has no token and a token plan cannot add one | Leave it out / `--shadow-sm` / `--shadow-md` — the last two are approximations | Q: What should I do about the shadow? → A: "Leave the shadow out" (chosen in chat) | resolved |
| Q-07 | Figma sends no interaction data | Three buttons + two real links / five buttons / inert like Card | Q: How should the five actionable areas behave? → A: "Buttons + real links" (chosen in chat) | resolved |
| Q-08 | No hover, pressed, focus or disabled specimen exists | Focus ring only from the Button part's tokens / no focus styling at all / student sends hover+focus variants | Q: What should the interaction states be? → A: "Focus ring only, no hover" (chosen in chat) | resolved |
| Q-09 | The globe, the avatar pill and the logo have no text in the design, and the two links have no destinations | Required props with neutral demo values in the stories / required props with the student's own values / optional labels (leaves controls unnamed) | Q: How should accessible names and hrefs be handled? → A: "Required props + neutral demo values" — stories pass `"Language"`, `"Menu"`, `"Logo"`, `"/host"`, `"/"`; these five are demo data chosen by the student, **not** Figma copy (chosen in chat) | resolved |
| Q-10 | The root landmark cannot be decided from the picture | `<header>` / `<nav>` / `<div>` | Q: Which root element should Navigation render? → A: "`<header>`" (chosen in chat) | resolved |

Every fact, state, token, asset and API row above was updated with these answers, so
`open_questions: 0` and `facts_complete: true`. The demo values from Q-09 appear only in
`Navigation.stories.tsx`; the component itself has no invented default for any of the five.

## 10. Verification plan

| Check | Expected from the source | Method | Evidence of completion |
|---|---|---|---|
| Base state and canvas background | 1440×81 bar, opaque `#FFFFFF` fill, 1px `#DDDDDD` border, nothing transparent | real Storybook iframe + `getComputedStyle` in `play` | to be filled after the run |
| Measured geometry | logo 102×32 at (79,20); pill at (543,16), 50px tall, padding 8/28/8/8, inner gap 16, gap 24 to the 32px circle, `--radius-full`; actions box 249×38 at (1110,20) with the host text at top 11, the globe at (128,11) and the avatar pill 81×38 at (168,0) | `play` assertions on computed styles at source scale | to be filled after the run |
| Colors and roles | all 18 rows of §6 at their computed values; no primitive or literal in the CSS | `play` computed-style assertions + `pnpm ds:guard` (G1 token rule) | to be filled after the run |
| Typography | "Anywhere"/"Any week" 13px/590, "Add guests" 13px/400, "Become a Host" 14px/590, all `line-height: normal`, letter-spacing 0 | `play` computed-style assertions against the `--*-type-body-copy-*` tokens | to be filled after the run |
| Icons and where they appear | 5 glyphs inline in the DOM (2 dividers, magnifier, hamburger+avatar group, globe) with the §7 geometry and strokes; the logo `<img>` present with its `alt`; the `#737373` mask never rendered as a color | DOM queries + attribute/computed-style assertions in `play` | to be filled after the run |
| Clicks | `onSearchClick`, `onLanguageClick`, `onMenuClick` each fire once on a real click; the two anchors carry the exact `href` | Storybook `play` with `fn()`, `userEvent.click` and call assertions | to be filled after the run |
| Tab and focus | Tab order logo → search → host → globe → avatar; `:focus-visible` shows the 2px + 4px ring on the focused control only; no `:hover` rule exists in the CSS | `play` with `userEvent.tab()`; CSS read-through for hover rules | to be filled after the run |
| Absent states | no hover, pressed, disabled or loading story exists; no static look-alike state is faked | story file review | to be filled after the run |
| Nested parts identity | nothing is imported, so no child `data-testid` is expected; the three areas are this part's own elements | `ai:verify` DOM check + §4 evidence | to be filled after the run |
| Common rules and consumers | no existing file changed, no consumer broken, tokens only from the semantic layer | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Navigation`, `pnpm ai:verify Navigation` | to be filled after the run |

Required commands, all run by the AI: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`,
`pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the source are
reported separately; nothing not yet run is described as passed.

## 11. Student review

- Student's changes and decisions on this plan's content: Q-01 … Q-10 in §9, all chosen in chat on
  2026-12-10; the five color roles were approved separately as `docs/plans/tokens.md` revision 6
  ("Approve revision 6") and applied before this plan was written.
- Approved revision: **pending** — this file is `status: review-required` at revision 1.
- Conditions remaining before implementation: the student's approval of revision 1. Nothing else is
  outstanding: facts, assets, tokens, API and behavior are all settled above.
