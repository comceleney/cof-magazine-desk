# Magazine Production Desk

Internal working hub for the two print magazines produced by Marketing at the
Catholic Order of Foresters: *Catholic Forester* (quarterly, member-facing) and
*Catholic Agent & Advisor* (biannual, agent-facing).

Three people use it: Connor McEleney (editor), Amanda Martin and Jakeel Johnson
(graphic designers).

Everything on the page exists because something went wrong in a proof once. It
is a standing reference, not a document to read front to back.

## What's in it

| Section | What it does |
|---|---|
| 1. This week | The current issue's final-week plan, one card per day. The current day highlights itself. |
| 2. The schedule | Backward-schedule calculator. Enter an in-home date, get all fourteen milestones in business days. |
| 3. House style | Ten rule cards. Each rule traces to a specific proof error. |
| 4. Proof checklist | Twenty-seven standing checks with boxes. Run on every round. |
| 5. Photography | The workflow, including the interview-closing photo ask. |
| 6. Specs | Trim, bleed, stock, ad sizes, file formats. Shaded cells still need confirming with the printer. |
| 7. Who does what | Roles and the correction loop. |
| 8. Standard emails | Four templates: interview request, case study request, advertiser specs, archive pull. |

## Running it

One file, no build step, no dependencies, no network. Roboto is embedded in
the page as a variable-weight WOFF2 data URI, so the type is right on a machine
that has never installed it and on a network that blocks Google Fonts.

```
open index.html
```

Or serve it locally if you want the checkboxes to persist reliably:

```
python3 -m http.server 8000
# then http://localhost:8000
```

The page makes no outside requests at all. Open it on a plane and it looks the
same.

## Updating for a new issue

Four edits, all in `index.html`.

1. **Ship date.** In the `<script>` at the bottom, find the block marked
   `EDIT HERE WHEN A NEW ISSUE STARTS` and change `SHIP`. Months are
   zero-indexed: December is `11`.
2. **Day cards.** In section 1, there are five `<div class="day"
   data-date="YYYY-MM-DD">` blocks. Change the dates, the headings
   (`Mon 12/7`) and the task lists. The `data-date` must match the heading or
   the wrong card highlights.
3. **Band text.** The `<div class="band">` just under the masthead carries the
   ship date and the freeze rule in prose. Change both dates.
4. **Carried-over list.** The brick-bordered box at the foot of section 1 holds
   what survived the last proof round. Replace it or delete the whole
   `<div class="open">`.

The schedule calculator in section 2 needs nothing: change the in-home date in
the field and it recomputes.

## Checkbox state

The proof checklist saves ticks to `localStorage` under the key
`caa-proof-check-v1`, in each person's own browser. It does not sync. That is
deliberate: three people running the same checks independently catches more
than one person running them once.

Two consequences worth knowing. Opening the file straight off disk
(`file://`) makes some browsers refuse `localStorage`, so ticks may not survive
a reload; serve it over http if that matters. And bumping the version suffix on
that key in the script is a clean way to force everyone's list to clear at the
start of an issue.

## Hosting

The page is static, so anything that serves a file will host it.

GitHub Pages is the obvious choice, with one catch: on a free account Pages
only publishes from a **public** repo. This page names colleagues and describes
internal process. If the repo stays private, share it by giving Amanda and
Jakeel collaborator access and letting them pull, or export the file and put it
on the company's own intranet or shared drive.

A `noindex, nofollow` meta tag and a `.nojekyll` file are both already in place.
The first keeps it out of search results if it ever does go public; the second
stops Pages trying to run the file through Jekyll.

## Conventions

- One file. No framework, no bundler, no npm. A graphic designer should be able
  to fix a typo without installing anything.
- The first `<style>` block is the embedded Roboto, about 120KB of base64. Scroll
  past it; nothing in there needs editing. Licensed under the SIL Open Font
  License 1.1, text in `FONT-LICENSE.txt`.
- Styles live in `<style>` blocks next to the section they belong to, not in one
  stylesheet at the top. Find the section, find its CSS.
- Colors are CSS custom properties defined once on `:root`, with dark-mode
  values redefined in two blocks below. Never hard-code a hex value in a
  component rule or it will be unreadable in one of the two themes.
- Rounded corners, soft shadows and tinted card headers come from `--r`, `--sh`
  and `--sunk`. Change those three and the whole page changes with them.
- The page must not scroll horizontally at 400px wide. Tables are wrapped in
  `.wrapx` for that reason.
