# CodeRabbit login — auth rail ("sidebar") design reference

Measured from the live page `https://app.coderabbit.ai/login` on 2026-12-15 at a
1440x1000 viewport (headless Chrome 141, `en-US`, light mode default). Values
are computed styles plus sampled screenshot pixels; `sidebar.png` is the rail
cropped to its 432 px column, `login-full.png` is the whole page.

## Layout

Two columns fill the viewport; the rail is the right one.

| Part           | Value                                                           |
| -------------- | --------------------------------------------------------------- |
| Rail width     | `30%` at `lg` (`md:50%`), 432 px at 1440 → x 1008-1440          |
| Rail padding   | `40px` horizontal (`lg:px-10`), `32px` vertical (`py-8`)        |
| Content block  | `max-width 420px`, centred, 352 px here                         |
| Content flow   | vertical, `gap 24px`, all text centred                          |
| Rail bg        | `#121014`                                                       |
| Page bg (left) | `#1c191f` (noise/grain texture overlay)                         |
| Column split   | no border — only the `#121014` vs `#1c191f` difference          |
| Alignment      | content vertically centred (`my-auto`), footer pinned to bottom |

## Type

Font: **Geist Variable** (`ui-sans-serif` stack). The hero column uses
**Hack** (mono) for its body copy; the rail does not.

| Element                      | Size / line | Weight | Tracking          | Colour    |
| ---------------------------- | ----------- | ------ | ----------------- | --------- |
| "Sign into CodeRabbit"       | 22 / 28     | 500    | -0.4 px           | `#efedf0` |
| "Welcome back, …"            | 16 / 22     | 400    | normal            | `#b5b2b9` |
| Button labels                | 14 / 20     | 400    | normal            | `#efedf0` |
| "or"                         | 12          | 400    | 0.6 px, uppercase | `#b5b2b9` |
| "New to CodeRabbit? Sign up" | 14 / 18     | 400    | 0.14 px           | `#b5b2b9` |
| Footer legal                 | 12 / 16     | 400    | normal            | `#b5b2b9` |

## Provider buttons (4)

Split button: label area + chevron area, one rounded surface.

- Total `280 x 40`, radius `8px`, fill `#121014`, 1 px ring `#322f37`
  (Tailwind `shadow-[0_0_0_1px]` on the wrapper, not a border).
- Left button: `247 px` wide, padding `0 8px`, label 14 px centred, 14 px
  provider glyph in front with a `8px` gap.
- 1 px vertical separator `#322f37`, `h 16px`, at x +247.
- Chevron button: `32 x 40`, 16 px chevron.
- Gap between buttons: `12px` (`gap-3`).
- Hover: `#efedf0` overlay via `::before` at low opacity on the whole surface
  (rule present in the stylesheet; opacity/percentage **not measured**).

## Divider and single sign-on

- "or" row: `280 x 16`, 12 px uppercase label, two `flex-1` 1 px hairlines
  `#322f37`, `8px` gap either side of the label.
- SSO button: `280 x 32`, radius `8px`, fill = white tint over the rail
  (rendered `#1e1d20`), label 14 px `#efedf0` with 14 px key glyph.
- Then "New to CodeRabbit? **Sign up**" — link is `#efedf0` underlined.

## Footer

Bottom of the rail, `12px/16px` `#b5b2b9`, with `Terms of Use` and
`Privacy Policy` as `#ffa057` underlined links.

## Notes / gaps

- Hover, focus and pressed visuals were not captured (no interaction was
  performed on the page).
- Semantic tokens seen in markup: `bg-cui-base-0`, `text-cui-primary`,
  `text-cui-secondary`, `border-cui-neutral`, `bg-cui-tint`, `--cui-accent`.
  Resolved values are the hex colours above.
- The left hero panel (grain texture, "You're 2 clicks away…", trial chips) is
  visible in `login-full.png` but is out of scope here.
