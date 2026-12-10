<!-- @ds-generated d70f0bacb659999c — `pnpm ds:gen` 이 만든 파일입니다.
   Made from the real public exports, starter baseline and student review versions
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. -->
# Parts catalog

Schema: 1; Inventory: 7b8e0bc28f07afbddd0251b63a2ffa7ea28964081a254fbac7a937b3c7497299; Tokens: 6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc

Look up parts: pnpm ds:catalog [part names...]. The command only reads the current code, starter baseline and student review records and works out the latest state.
An unchanged starter part can use its full public API and shipped states. A changed part is blocked until the student checks it with pnpm ds:review <Name>; that approval is valid only for the recorded props/states. If only token values change after a student review, behavior approval still counts and visuals become needs_review. Do not use failed, unreadable or stale parts.
Native attributes show what the type allows. They are not permission to override a part's look on a page. Auto check results are not_run in this version.
A default of unknown does not mean there is no value. Notes from the code do not replace usage examples or an accessibility review.
Starter baseline: scripts/starter-catalog-baseline.json. Release maintainers update it with pnpm ds:starter-baseline. Student review records: .ds/catalog-review.json (the generator only reads them).

## Accordion

Role: A stack of titled sections that open and close.
Import: `import { Accordion } from "@/components/Accordion"`
Source: `src/components/Accordion/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: AccordionProps; Cannot resolve imported file: src/components/Accordion/index.ts → ./Accordion
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A stack of titled sections that open and close.
> 
> Follows the WAI-ARIA accordion pattern. Each title is a **button**, so Enter and Space just work;
> only moving between titles is added on top (↑↓ Home End).
> `aria-expanded` and `aria-controls` tie each title to its panel.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"671536dddf64984a820ae5de739c50ad3bf1186a27481ea25d1324f20ba413dd","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Badge

Role: (no role written)
Import: `import { Badge } from "@/components/Badge"`
Source: `src/components/Badge/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: BadgeProps; Cannot resolve imported file: src/components/Badge/index.ts → ./Badge
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b187bbab2e43c6ba285c2c3e49320ba5903e725d63482fd556eb9cbdc1e4320a","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Breadcrumb

Role: A trail of links showing where the current page sits in the site.
Import: `import { Breadcrumb } from "@/components/Breadcrumb"`
Source: `src/components/Breadcrumb/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: BreadcrumbProps; Cannot resolve imported file: src/components/Breadcrumb/index.ts → ./Breadcrumb
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A trail of links showing where the current page sits in the site.
> 
> The last item is the **current page**, so it is not a link — it gets `aria-current="page"` and
> stays as plain text. A link that leads to the page you are already on confuses people.
> The separators are `aria-hidden`, so screen readers don't read out "slash".

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"66fb77f3da67fa7c617d3a38fdafe8571bcefcdbe7176d7017f684ed04668cf7","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Button

Role: A button that runs the main action. Use only one Primary button per screen.
Import: `import { Button } from "@/components/Button"`
Source: `src/components/Button/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ButtonProps; Cannot resolve imported file: src/components/Button/index.ts → ./Button
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"f4adbcecdd0616b2012ca44e42f199060984dcbd8287308dfec7edb294c1fd5b","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Card

Role: A stay/listing card: photo, location, subtitle, dates, rating and price per night. Figma node 238:2550 sends no hover, pressed, focus or disabled specimen, and the student chose an inert surface, so this part has no click target and no Tab stop of its own. The heart and the dots are decorative in the source and stay decorative here.
Import: `import { Card } from "@/components/Card"`
Source: `src/components/Card/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: CardProps; Cannot resolve imported file: src/components/Card/index.ts → ./Card
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A stay/listing card: photo, location, subtitle, dates, rating and price per night.
> Figma node 238:2550 sends no hover, pressed, focus or disabled specimen, and the student chose an
> inert surface, so this part has no click target and no Tab stop of its own. The heart and the dots
> are decorative in the source and stay decorative here.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"ef6d57c851fb8fa9a6f78865a19ab7619a1e2ef8ddd816866a2ec1dd76ee85b9","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Checkbox

Role: A checkbox for turning one option on or off.
Import: `import { Checkbox } from "@/components/Checkbox"`
Source: `src/components/Checkbox/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: CheckboxProps; Cannot resolve imported file: src/components/Checkbox/index.ts → ./Checkbox
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A checkbox for turning one option on or off.
> 
> Uses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.
> The ref points to the input (so a form library's register attaches to it directly).
> `indeterminate` is a DOM property, not an HTML attribute, so it is set in an effect.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"44d10ee9c92237c8f884248273cf5b4359e762d94a41e8199532a9814e2be752","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## CodeSnippet

Role: A piece of code to show and copy.
Import: `import { CodeSnippet } from "@/components/CodeSnippet"`
Source: `src/components/CodeSnippet/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: CodeSnippetProps; Cannot resolve imported file: src/components/CodeSnippet/index.ts → ./CodeSnippet
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A piece of code to show and copy.
> 
> A successful copy is announced **in words** — if only the icon changes, screen reader users can't tell whether it was copied.
> The result is written into an `aria-live="polite"` region.
> `inline` renders only `code`, with no button.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"41d61dd0e2382c5da5b3ed41d563786b1c082819747aef2bb1f5460513a3ce43","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## ComboBox

Role: Combo box — a choice you narrow down by typing.
Import: `import { ComboBox } from "@/components/ComboBox"`
Source: `src/components/ComboBox/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ComboBoxProps; Cannot resolve imported file: src/components/ComboBox/index.ts → ./ComboBox
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Combo box — a choice you narrow down by typing.
> 
> How it differs from Dropdown: the trigger is a **text input**, so you narrow the list by typing.
> `aria-autocomplete="list"` tells screen readers that "typing narrows the list".
> The number of results is read out through `aria-live` — seeing the list shrink must not be the only way to notice it.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a17889cad2b5674e1f74072ce49966ade92c76e207b0983d232a77ee4d144f33","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## ContainedList

Role: A list with a title.
Import: `import { ContainedList } from "@/components/ContainedList"`
Source: `src/components/ContainedList/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ContainedListProps; Cannot resolve imported file: src/components/ContainedList/index.ts → ./ContainedList
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A list with a title.
> 
> The title and the list are tied together with `aria-labelledby`, so screen readers first say "what this is a list of".
> If items can be clicked, use a `button` — an `li` with only onClick can't be pressed with the keyboard.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"964f56240a09ba2e54c0ced7d052521e20eaa25debcf02d9884c483c214162ff","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## ContentSwitcher

Role: A row of options that switches the content shown in one place.
Import: `import { ContentSwitcher } from "@/components/ContentSwitcher"`
Source: `src/components/ContentSwitcher/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ContentSwitcherProps; Cannot resolve imported file: src/components/ContentSwitcher/index.ts → ./ContentSwitcher
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A row of options that switches the content shown in one place.
> 
> Unlike Tabs, it does not hold the panels itself — it is a **selection tool** that changes what is shown in the same spot.
> That is why `role="radiogroup"` is the right fit. With tablist, screen readers would go looking for panels.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a2f3c7e88f1253d91ff59fa955a7343ee8fc4434a752751b7a1a8324ab0ad6b8","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## DatePicker

Role: A date input with a pop-up calendar.
Import: `import { DatePicker } from "@/components/DatePicker"`
Source: `src/components/DatePicker/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: DatePickerProps; Cannot resolve imported file: src/components/DatePicker/index.ts → ./DatePicker
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A date input with a pop-up calendar.
> 
> **The text input is always there too.** With only a calendar, entering "1987-03-02" would mean
> pressing the previous-month button hundreds of times. The calendar is a helper.
> 
> The calendar is a `role="grid"` and the keyboard is essential.
>   ←→↑↓ one day / one week  ·  PageUp/Down one month  ·  Home/End start/end of the week  ·  Esc close
> Today is marked with `aria-current="date"`, and the chosen day with `aria-selected`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"ee2c52c05e254548bc46300acab44f748662a0978b5ef9583723f9d3f10a17e2","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Dropdown

Role: A custom-built dropdown for picking one option.
Import: `import { Dropdown } from "@/components/Dropdown"`
Source: `src/components/Dropdown/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: DropdownProps; Cannot resolve imported file: src/components/Dropdown/index.ts → ./Dropdown
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A custom-built dropdown for picking one option.
> 
> Follows the WAI-ARIA combobox + listbox pattern. If a native `select` can do the job, use `Select` —
> the native one works much better on mobile. Use this one only when the options need formatting.
> 
> Focus stays on the trigger, and `aria-activedescendant` points to the active option.
> If focus moved to each option, screen readers would announce it as if you had left the list.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"10ba1e236e013bf5a9017af3f289eec16730fc83433063476167ccdb42320ffa","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## FileUploader

Role: A control for choosing and uploading files.
Import: `import { FileUploader } from "@/components/FileUploader"`
Source: `src/components/FileUploader/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: FileUploaderProps; Cannot resolve imported file: src/components/FileUploader/index.ts → ./FileUploader
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A control for choosing and uploading files.
> 
> **A drop area on its own is not enough.** Dragging only works with a mouse, so keyboard users could not add files.
> That is why the dropArea variant also has a real `label`+`input[type=file]` button inside it.
> Progress and failure are read out through `aria-live` — a color change in the list alone does not get the message across.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"19d53cd963e7b4817eacd7b72042e63896a040da27ed147a7a7996345df92b24","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Icon

Role: A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.
Import: `import { Icon } from "@/components/Icon"`
Source: `src/components/Icon/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: IconProps; Cannot resolve imported file: src/components/Icon/index.ts → ./Icon
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"52839d6a379218f497b9ef080ad03ba62fbcfdf904500860a30baf5e2cbd9e95","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## IconButton

Role: A button that shows only an icon. It is square, and `label` is its accessible name.
Import: `import { IconButton } from "@/components/IconButton"`
Source: `src/components/IconButton/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: IconButtonProps; Cannot resolve imported file: src/components/IconButton/index.ts → ./IconButton
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A button that shows only an icon. It is square, and `label` is its accessible name.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"74a4638b24ae113ea5b8bf70d9b03c70e1dda3ebad5d38eb0453ee84f8469cde","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## InlineLoading

Role: A small progress indicator that sits next to a button or form. It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.
Import: `import { InlineLoading } from "@/components/InlineLoading"`
Source: `src/components/InlineLoading/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: InlineLoadingProps; Cannot resolve imported file: src/components/InlineLoading/index.ts → ./InlineLoading
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A small progress indicator that sits next to a button or form.
> It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a3c610b57b5a9abad6e44f5346143c205718b4dbfff85844888287f9c9342679","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Link

Role: A text link. Use it only to go to another page — to run an action, use Button.
Import: `import { Link } from "@/components/Link"`
Source: `src/components/Link/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: LinkProps; Cannot resolve imported file: src/components/Link/index.ts → ./Link
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A text link. Use it only to go to another page — to run an action, use Button.
> 
> When disabled, it removes `href` and adds `aria-disabled`. `<a>` has no disabled attribute, so
> changing only the class would still take you to the page when clicked.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"6b438dbfa9b2754bc5f64b9692c889d17186aa6db40486a1fe79f3c1ba592b07","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Loading

Role: A loading indicator (spinner).
Import: `import { Loading } from "@/components/Loading"`
Source: `src/components/Loading/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: LoadingProps; Cannot resolve imported file: src/components/Loading/index.ts → ./Loading
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A loading indicator (spinner).
> 
> It has `role=status`, so screen readers read the label. The spinner is only decoration, so it is hidden from them.
> For users who have turned on reduced motion, the spinning stops (CSS).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"97e280436f6c7f5b48fc28ffaa22839ad36a4dc801a8b58ebc6d89567f466e15","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Modal

Role: A dialog that opens on top of the page.
Import: `import { Modal } from "@/components/Modal"`
Source: `src/components/Modal/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ModalProps; Cannot resolve imported file: src/components/Modal/index.ts → ./Modal
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A dialog that opens on top of the page.
> 
> It always does three things — if any one is missing, keyboard users get stuck or lost.
>   1. Focus trap: Tab never moves outside the modal
>   2. Esc closes it
>   3. When it closes, **focus goes back to where it was before it opened**
> 
> It is attached to body with `createPortal`. This is the only way to keep it from being
> cut off by a parent's `overflow: hidden` or `transform`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"2bb4664900c0901593674bc9d069ec9ed11f57e5f0373f7bfee01001fee84a89","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## MultiSelect

Role: A dropdown for choosing several options.
Import: `import { MultiSelect } from "@/components/MultiSelect"`
Source: `src/components/MultiSelect/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: MultiSelectProps; Cannot resolve imported file: src/components/MultiSelect/index.ts → ./MultiSelect
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A dropdown for choosing several options.
> 
> The list has `aria-multiselectable="true"`, and each option's `aria-selected` tells whether it is chosen.
> The number of chosen options is read out with `aria-live` — a count badge alone can only be seen, not heard.
> The list **stays open** after you choose an option (because the point is to choose several).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"ae3eab1beb9619fe8f7f76e8564af8b06a00cb1ad87e40d06df7b147a3a5562b","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Navigation

Role: The site's top bar: brand mark, search pill, host link, language button and account button. Figma node 239:2831 sends one state only, so there is no hover, pressed or disabled look here — the five controls are real links and buttons with a keyboard-visible focus ring and nothing else. The badge dot on the avatar is part of the base state and always renders.
Import: `import { Navigation } from "@/components/Navigation"`
Source: `src/components/Navigation/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: NavigationProps; TypeScript 2307: Cannot find module './logo.png' or its corresponding type declarations.; Cannot resolve imported file: src/components/Navigation/index.ts → ./Navigation
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> The site's top bar: brand mark, search pill, host link, language button and account button.
> Figma node 239:2831 sends one state only, so there is no hover, pressed or disabled look here —
> the five controls are real links and buttons with a keyboard-visible focus ring and nothing else.
> The badge dot on the avatar is part of the base state and always renders.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"29ed574f1122a30d6e1f5e506577f9805e32887344b1da97792edb28d340e4d8","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Notification

Role: A notification message.
Import: `import { Notification } from "@/components/Notification"`
Source: `src/components/Notification/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: NotificationProps; Cannot resolve imported file: src/components/Notification/index.ts → ./Notification
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A notification message.
> 
> `danger` uses `role="alert"`, so the screen reader **interrupts** what it is saying to read it. The others use `role="status"`
> and are read after the screen reader finishes what it is saying — an informational message should not interrupt the user's work.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"af0ad2ba6916fb58784c64f982cab2b840ed81b22b92be2d8b00311cec3089de","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## NumberInput

Role: A field for entering a number.
Import: `import { NumberInput } from "@/components/NumberInput"`
Source: `src/components/NumberInput/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: NumberInputProps; Cannot resolve imported file: src/components/NumberInput/index.ts → ./NumberInput
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A field for entering a number.
> 
> It uses `input[type=number]` but adds its own up/down buttons — the browser's built-in spinner
> is too small to press easily and cannot be given an `aria-label`.
> The Up/Down arrow keys are handled here instead of by the browser, so the value stays within `min` and `max`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"cb2a87a0ce2818197aff83c5bfad23ffd0abc77c87f8417488dc36e1fbe1b724","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## OverflowMenu

Role: A "more actions" menu behind a three-dot button.
Import: `import { OverflowMenu } from "@/components/OverflowMenu"`
Source: `src/components/OverflowMenu/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: OverflowMenuProps; Cannot resolve imported file: src/components/OverflowMenu/index.ts → ./OverflowMenu
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A "more actions" menu behind a three-dot button.
> 
> Inside `role="menu"` you move with the **arrow keys, not Tab** (the WAI-ARIA menu pattern).
> That is why items have tabIndex -1 and the code moves focus itself.
> The trigger has `aria-haspopup="menu"` so screen readers announce that it opens a menu.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"15d86b3396a46be11435b67e0c3788424fb78922eea5bb3d94fe5b1a6912bc36","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Pagination

Role: Controls for moving between pages.
Import: `import { Pagination } from "@/components/Pagination"`
Source: `src/components/Pagination/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: PaginationProps; Cannot resolve imported file: src/components/Pagination/index.ts → ./Pagination
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Controls for moving between pages.
> 
> `nav` + `aria-label` give the area a name, and the current page gets `aria-current="page"`.
> The ellipsis is an `aria-hidden` mark, not a button, so it is not in the Tab order.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"0fd7571b7997520d9306eff4693ecd0af020700f7e59d14df237caf2616c7c2f","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Popover

Role: A small pop-up panel that opens next to a button.
Import: `import { Popover } from "@/components/Popover"`
Source: `src/components/Popover/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: PopoverProps; Cannot resolve imported file: src/components/Popover/index.ts → ./Popover
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A small pop-up panel that opens next to a button.
> 
> It is different from Tooltip — **it can contain buttons and links.** So it opens on click, not on
> hover (if it opened on hover, it would close while you move the mouse, and you could not click inside).
> When it opens, focus moves to the first element inside; when it closes, focus goes back to the trigger.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"d3cddb10a9826f655885f657457b8ccf1b9a20b002ad98f9bdcc840a781362f1","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## ProgressBar

Role: A bar that shows how far a task has progressed.
Import: `import { ProgressBar } from "@/components/ProgressBar"`
Source: `src/components/ProgressBar/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ProgressBarProps; Cannot resolve imported file: src/components/ProgressBar/index.ts → ./ProgressBar
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A bar that shows how far a task has progressed.
> 
> `role="progressbar"` + `aria-valuenow/min/max`. **When indeterminate, valuenow must be left out** —
> if the value is unknown and you put 0, screen readers wrongly read "0%".
> Finished and failed are not shown by color alone; they are also written as text.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"cfb191580690f783ccfb11d31fe5cbf3488db8d87d905a72f78cfaea3b1f5ffc","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## ProgressIndicator

Role: A step-by-step progress tracker.
Import: `import { ProgressIndicator } from "@/components/ProgressIndicator"`
Source: `src/components/ProgressIndicator/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ProgressIndicatorProps; Cannot resolve imported file: src/components/ProgressIndicator/index.ts → ./ProgressIndicator
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A step-by-step progress tracker.
> 
> The current step gets `aria-current="step"`. Complete / current / upcoming are not told apart **by color alone**;
> a symbol (✓ · ! · number) is shown too — color-blind users also need to see how far they have come.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"ff672a6f11b532386f26a5ece97e3a0646919e386cf2ea6ddeec9b46da1ae84f","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## RadioButton

Role: A radio button for choosing one option from a set.
Import: `import { RadioButton } from "@/components/RadioButton"`
Source: `src/components/RadioButton/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: RadioButtonProps; Cannot resolve imported file: src/components/RadioButton/index.ts → ./RadioButton
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A radio button for choosing one option from a set.
> 
> Without `items`, it draws one native `input[type=radio]` (group several by giving them the same name).
> With `items`, it draws a group with fieldset + legend — moving with the arrow keys is handled by
> the native radios that share the same name. ref points to the input for a single radio, or to the first input for a group.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"274e8a0a36db07b961c4a386d60dcf346e6f9908b02194f46a47fd857db7ff41","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Search

Role: Search field.
Import: `import { Search } from "@/components/Search"`
Source: `src/components/Search/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: SearchProps; Cannot resolve imported file: src/components/Search/index.ts → ./Search
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Search field.
> 
> `input[type=search]` + a magnifying-glass icon + a clear button. The outer wrapper is a `role=search` landmark.
> The clear button appears once there is a value, and Esc also clears it. The ref points to the input.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"8429984139f9a9489e26a88bfa141e705f694d94b87fd71244fc0a1f64fe70c0","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Select

Role: Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support. Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.
Import: `import { Select } from "@/components/Select"`
Source: `src/components/Select/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: SelectProps; Cannot resolve imported file: src/components/Select/index.ts → ./Select
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support.
> Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"f9ab016bdb6d55329741437f8f4d92c2b3be4f3fb78d6e2bbbf865577fdf16b1","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Skeleton

Role: Loading placeholder.
Import: `import { Skeleton } from "@/components/Skeleton"`
Source: `src/components/Skeleton/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: SkeletonProps; Cannot resolve imported file: src/components/Skeleton/index.ts → ./Skeleton
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Loading placeholder.
> 
> The skeleton itself carries no meaning, so it is `aria-hidden`. To announce "loading", put
> `aria-busy` on the surrounding area or use Loading. Override the size with style/className.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b5d5b78331e3a6b0be16a5bb670a7d919030ee9e22a152ef88d1d27d9870b5ea","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Slider

Role: A slider for picking a number by dragging a handle along a track.
Import: `import { Slider } from "@/components/Slider"`
Source: `src/components/Slider/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: SliderProps; Cannot resolve imported file: src/components/Slider/index.ts → ./Slider
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A slider for picking a number by dragging a handle along a track.
> 
> Uses the native `input[type=range]`, because the browser already handles the arrow, Home, End
> and PageUp/Down keys and `aria-valuenow` correctly.
> Building it by hand means re-implementing all of that, and something usually gets missed.
> 
> The number box beside it is **a second control for the same value**, so screen readers
> are shown it as one thing (the box is not `aria-hidden`; it shares the slider's label instead).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"32c6b83fa2d44c1398af302833c389f4480efbab777867ff39e4ccb8d1f95d5c","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## StructuredList

Role: A list laid out in rows and columns, like a simple table.
Import: `import { StructuredList } from "@/components/StructuredList"`
Source: `src/components/StructuredList/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: StructuredListProps; Cannot resolve imported file: src/components/StructuredList/index.ts → ./StructuredList
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A list laid out in rows and columns, like a simple table.
> 
> Lighter than DataTable, and meant for choosing **only one** row.
> When selectable, each row gets a real `radio` — with `aria-selected` alone, rows can't be picked with the keyboard.
> When not selectable, it still uses a table (instead of `dl`) rather than a meaningless grid with no `role="table"`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"e9ec05ad0183caa399136894e94819647b3111703f792e6555fa9640f5b91ddc","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Tabs

Role: A row of tabs that switches between panels of content.
Import: `import { Tabs } from "@/components/Tabs"`
Source: `src/components/Tabs/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TabsProps; Cannot resolve imported file: src/components/Tabs/index.ts → ./Tabs
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A row of tabs that switches between panels of content.
> 
> Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
> into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
> The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"d6d443cef2a9b9fa727158409830ff519e4ea1a9b838ea2bea1ae59c45746c8e","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Tag

Role: Category or filter label. If it can be removed (dismissible), a × button follows the text. Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.
Import: `import { Tag } from "@/components/Tag"`
Source: `src/components/Tag/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TagProps; Cannot resolve imported file: src/components/Tag/index.ts → ./Tag
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Category or filter label. If it can be removed (dismissible), a × button follows the text.
> Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"79769b0d7876837ab79a6df5a2947a106bb9e4725fce45c124cba5acffa7bac8","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Text

Role: Single source for static text and native headings. Starter spec Text revision 2.
Import: `import { Text } from "@/components/Text"`
Source: `src/components/Text/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TextProps; Cannot resolve imported file: src/components/Text/index.ts → ./Text
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Single source for static text and native headings. Starter spec Text revision 2.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"0d57b4694c36106cdeb5922d75c0b7af024f92b3e914df98e27d82a34a50076c","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## TextInput

Role: Single-line text input.
Import: `import { TextInput } from "@/components/TextInput"`
Source: `src/components/TextInput/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TextInputProps; Cannot resolve imported file: src/components/TextInput/index.ts → ./TextInput
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Single-line text input.
> 
> The ref points to the `<input>`, so form libraries (register) and focus() work as they are.
> `className` goes on the outer wrapper, which also holds the label and helper text.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a53684a91cb4dea601b94f05217fca41ff6e2d605a0b530ed7637169347f819e","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Textarea

Role: Multi-line text input. The ref points to the `<textarea>`. `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).
Import: `import { Textarea } from "@/components/Textarea"`
Source: `src/components/Textarea/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TextareaProps; Cannot resolve imported file: src/components/Textarea/index.ts → ./Textarea
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Multi-line text input. The ref points to the `<textarea>`.
> `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"25980b9e0796911c28220aa0b86a47bf60c896ba07892da05cd815df74f4f109","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Tile

Role: Tile — a surface that holds content. Each variant behaves differently.
Import: `import { Tile } from "@/components/Tile"`
Source: `src/components/Tile/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TileProps; Cannot resolve imported file: src/components/Tile/index.ts → ./Tile
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> Tile — a surface that holds content. Each variant behaves differently.
> 
>   base        plain surface
>   clickable   the whole tile is one link/button (`<a>` if href is set, otherwise role=button)
>   selectable  role=checkbox — click to select; Space also toggles it
>   expandable  a title button (aria-expanded) opens the details

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"5bf8113236a9e88e3cc73241561ecf54bced73f6ba281ebd3cbca29cfbe1f7e4","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## TimePicker

Role: A field for entering a time.
Import: `import { TimePicker } from "@/components/TimePicker"`
Source: `src/components/TimePicker/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TimePickerProps; Cannot resolve imported file: src/components/TimePicker/index.ts → ./TimePicker
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A field for entering a time.
> 
> Hours and minutes are **each a separate `select`**. A free-text box would have to accept "9 o'clock",
> "09:00", "9 AM" and so on, so checking the input would never end; native selects are also much better on mobile.
> 
> The 12/24-hour format is shown on screen — if only "9:00" is visible, you can't tell whether it is AM or PM.
> The three boxes make up one value, so they are grouped with `fieldset`+`legend` and screen readers read the name only once.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"2b09b1f7de41388d124bb94f6656ae474ecf13091ef9c498c4d2ce04a4ca5216","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Toggle

Role: On/off switch.
Import: `import { Toggle } from "@/components/Toggle"`
Source: `src/components/Toggle/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ToggleProps; Cannot resolve imported file: src/components/Toggle/index.ts → ./Toggle
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> On/off switch.
> 
> WAI-ARIA switch pattern — a `button[role=switch]` with `aria-checked`. The text sits inside the button, so it
> becomes the accessible name, and clicking the text also switches it. Use it only for settings that apply right away (use Checkbox if a form must be submitted).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"710084c0f86466d7b836bcacae0589a7f78f3e8dc876de9c64d479060fca954e","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Toggletip

Role: A small help bubble that opens when you click an info button.
Import: `import { Toggletip } from "@/components/Toggletip"`
Source: `src/components/Toggletip/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: ToggletipProps; Cannot resolve imported file: src/components/Toggletip/index.ts → ./Toggletip
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A small help bubble that opens when you click an info button.
> 
> Sits between Tooltip and Popover. It **opens on click** and can hold links, but unlike Popover it
> does not move focus inside — instead it reads the content aloud through `aria-live`.
> This is the toggletip approach WAI-ARIA recommends.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b9aa4b7ff1f24922a8379272a125976e3d1dad3c02b12d3e8140d3437738529e","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## Tooltip

Role: A short hint that appears when you hover over or focus an element.
Import: `import { Tooltip } from "@/components/Tooltip"`
Source: `src/components/Tooltip/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TooltipProps; Cannot resolve imported file: src/components/Tooltip/index.ts → ./Tooltip
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A short hint that appears when you hover over or focus an element.
> 
> If it opened only on `hover`, keyboard users could never see it, so it also opens on `focus`.
> Don't put buttons or links inside. If people need to interact with it, use Toggletip or Popover.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"63dd4cc7bed4e10f4f4b854df62f34f1d6c8da2640bcf1fa7bbb0982f909304b","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`

## TreeView

Role: A list of items nested in folders that open and close.
Import: `import { TreeView } from "@/components/TreeView"`
Source: `src/components/TreeView/index.ts`
Status: failed; API: unsupported_api; Page use: blocked; Auto checks: not_run
Reason: unsupported_api: unsupported props declaration: TreeViewProps; Cannot resolve imported file: src/components/TreeView/index.ts → ./TreeView
Behavior/structure/API: failed; Visual: unverified

### Public props (! = required, ? = optional)

Notes written in the code (not proof of review):
> A list of items nested in folders that open and close.
> 
> WAI-ARIA tree pattern. The arrow keys mean something different than in a list.
>   →  expands a collapsed branch; if it is already expanded, moves to its first child
>   ←  collapses an expanded branch; if it is already collapsed, moves to its parent
>   ↑↓ moves between visible items (children of collapsed branches are skipped)
> 
> One press of Tab moves into the whole tree (roving tabindex), and inside it the arrow keys move.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c5fbed4cdb9ada347c099d6de68b9876706d2d65df0807e425c33b2a092ee43d","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"6be767336b7304bd61b849b73f5314486cbfa24286778cff658dcfab25f1c3bc"}`
Depends on: `pnpm-lock.yaml`
