# Magazine Production Desk

Internal working hub for the two print magazines produced by Marketing at the
Catholic Order of Foresters: *Catholic Forester* (quarterly, member-facing) and
*Catholic Agent & Advisor* (biannual, agent-facing).

Three people use it: Connor McEleney (editor), Amanda Martin and Jakeel Johnson
(graphic designers).

Everything on the page exists because something went wrong in a proof once. It
is a standing reference, not a document to read front to back.

## What's in it

Ten views, routed on the URL hash, so `#corrections` and `#flatplan` are
linkable and the back button works.

| View | What it does |
|---|---|
| Today | Live ship banner and working-day countdown, an editable day-by-day week, what carried over from the last proof, and the issue settings that drive every other view. |
| Flat plan | All pages laid out in spreads. Click a page to set status, owner and what's on it. Progress bar across the top, copyable as text. |
| Corrections | Build the numbered correction list the house rule requires. Add by page and severity, sorted front to back, copy as a ticked list ready to paste into email. |
| Checklist | Twenty-seven standing checks in five groups, with per-group progress and a round selector. Copy what's still unchecked. |
| Schedule | Backward-schedule calculator. Enter an in-home date, get fourteen milestones in business days. Printer lead defaults to 10, Sheridan's documented 9-10 business days from approved press files. |
| House style | Nineteen rule cards with a live filter, tagged by source: the COF Magazine & Writing Style Guide of January 4 2024, or additions settled for the agent book. |
| Design | The InDesign build in thirteen filterable steps: file prep, InCopy, paragraph styles, columns and fitting, color, photos and captions, galleries, Court News and Matching Funds, contents, standing pages, QR codes, approvals, stock. |
| Publishing | Proof books, DSC export, InSite upload and approval, the `_R1` rule, postage statements, Library of Congress, PagePro. |
| Specs & roles | Printer specs and file naming, outside contacts by name and role, who does what, the correction loop. |
| Emails | Four templates. Fill the highlighted fields and the draft fills itself in, then copy. |

Chat is not a view. It is a single docked box fixed to the bottom right of
every page, open by default on a desktop and collapsed on a phone, with the
state remembered. Nine emoji reactions sit on each message and on every
correction row. Without the shared connection the dock explains itself rather
than showing an empty box.

The sidebar carries live counts: corrections still open, checks still unchecked,
pages not yet approved.

A search box in the top bar walks the rendered text of every view plus the
chat, so all 80 corrections, every style rule and every InDesign step are
findable by any word. Press `/` or Ctrl+K to focus it, arrow keys to move,
Enter to jump; the target scrolls into view and flashes. Matches are attributed
to the nearest block element, so adding a view needs no indexing work.

You can edit and delete your own chat messages, never anyone else's. An edit
stamps `ed` and the message shows "edited"; a delete removes the message and
its reactions. Delete asks twice rather than using `confirm()`, which artifact
viewers refuse.

A pasted image or GIF link renders inline. The URL must be https and either end
in .gif/.png/.jpg/.webp or come from a known media host (giphy, tenor, imgur).
Anything else from another person stays plain text, because a URL someone else
typed is untrusted. The GIF button in the composer searches GIPHY. `GIPHY_KEY` near the picker
is a client-side key by design, like the Firebase one: no billing attached,
only a rate limit, and rotating it is one paste. Rating is pinned to `pg`,
this being a work tool. Every URL GIPHY returns is checked against the same
media-host test as a pasted link before it is rendered or sent.

Both the picker and inline images need the network: inside the Claude artifact
the CSP blocks api.giphy.com and media.giphy.com, so GIFs are a GitHub Pages
feature.

Chat messages can be replied to: hover a message, press the arrow, and the
quoted text is stored as a snapshot on the reply so it survives the original
being deleted. Clicking a quote jumps to the original when it is still loaded.

## The data it ships with

A browser that has never opened the page starts loaded with the real Volume III
issue, taken from the second-proof review: all 24 pages named in the flat plan,
and all 80 proof items on the correction list, 20 of them critical and 7 already
marked fixed. **Reload Volume III data** in Issue settings puts it back.

Two things are deliberately left blank.

**Page owners.** Nobody is assigned. Who owns which spread is a staffing
decision, not something to guess at, and it is the first thing to set.

**The checklist.** Every box is unticked, with the round set to 3. A checklist
that arrives pre-ticked is worse than no checklist, because it reports work that
nobody did. You tick a box when you have actually looked.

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

## Starting a new issue

No code. On the **Today** view, under Issue settings, change the title, the
ship date, the copy freeze date and the page count, then press **Reset for a
new issue** (twice, it asks). That clears the flat plan, the checklist and the
corrections, and rebuilds the banner, the countdown and the page grid.

**The week is editable in the page.** Press *Edit the week* on the Today view
and every day becomes a set of fields: label, tag, date, and one box per task,
with buttons to add or remove tasks and days. The carried-over list at the foot
edits the same way. Wrap text in `**stars**` to bold it. The date on each card
is what decides which one highlights as today, so keep it honest.

*Rebuild from ship date* throws away the tasks and lays out five blank weekdays
ending on the ship date, which is the fastest way to start a new issue's week.

Nothing about the week lives in the HTML any more. `SEED_WEEK` and
`SEED_CARRIED` near the top of the `<script>` are only the starting data for a
browser that has never opened the page.

## The special edition desk

`special-edition/` is a second copy of the desk for the 2026 special edition of
*Catholic Forester*, served at
comceleney.github.io/cof-magazine-desk/special-edition/. Same views, same
code, its own data:

- **Its own browser storage.** `cof-desk-se26-v2` instead of `cof-desk-v2`,
  and its own chat-seen stamp, so the two desks never read each other's
  state. Your name, theme and dock setting are shared, on purpose.
- **Its own shared data.** Everything lives under `desk/se26b` in the same
  Firebase project, set by `ROOT` near the top of its script. The existing
  rules on `desk` already cover it, so there is nothing to change in the
  Firebase console. The chat is separate from the main desk's chat.
- **Seeded with the 32-page running order** (covers included, the gallery
  at six pages) and an empty correction list.
  It seeds the shared store only when `desk/se26b/settings` is empty. (The
  main desk checks `corr` instead, which is fine for Vol. III with 57 items
  but would let every visitor re-push their copy of a new issue that has no
  corrections yet.)
- **Its own manifest and service worker**, scoped to `/special-edition/`,
  so it installs as a separate app. Icons come from the parent folder.
- **Its own icon.** CF in white on COF blue (#235DAB), no gold, in
  `special-edition/favicon-cf*`. The letters are outlined from Roboto Bold and
  centered on their ink, so they sit dead center at every size. The main desk
  keeps its CA&A icon.
- **Proof book reviewers** on the Publishing view are still the CA&A list.
  Edit `REVIEWERS` in `special-edition/index.html` if the member book goes
  to different people.

Each desk links to the other from the foot of the sidebar.

## Telling the two desks apart

Two desks run the same code, so each one says which issue it is in five
places, and none of them depends on noticing a color:

- **A ribbon** across the top of every view, in caps: *Editing Catholic Agent
  & Advisor, Vol. III* on navy, or *Editing Catholic Forester, 2026 Special
  Edition* on plum. It is sticky and it prints, so a correction list on paper
  says which book it belongs to.
- **Destination labels** at the point of entry: "Adding to" on the
  corrections form, "Editing" in the flat plan page panel, "Posting to" above
  the chat box.
- **Tab titles** built from the issue name: *CA&A Vol. III Desk* and *CF 2026
  Special Edition Desk*.
- **Confirmations name the issue.** Every press-twice button says what it is
  about to clear ("Press again to clear CA&A Vol. III"). Reload and Paste data
  in now ask twice too; they used to replace the shared data on one press.
- **Chrome color.** The special edition swaps the accent, the Today band and
  the chat header to plum, #5B2A6E in light mode and #D3AEE3 in dark. Plum is
  a deliberate departure from the COF palette, because two COF blues are too
  close to tell apart with one desk on screen. Status colors are identical on
  both desks and must stay that way.

All of it reads the issue title from Issue settings, so a new issue renames
the ribbon, the labels and the tab by itself. The tokens are `--desk`,
`--desk-ink`, `--desk-soft` and `--desk-txt`, in the last `<style>` block of
each file. Every text pair clears 4.5:1 in both themes.

## Page status colors

Each color family says whose hands the page is in:

| Stage | Status | Color |
| --- | --- | --- |
| | Empty | gray |
| Editorial | Assigned | purple |
| Editorial | Copy in | blue |
| Design | Designing | yellow |
| Design | Designed | orange |
| Sign-off | Proofed | light green |
| Sign-off | Approved | deep green |

Red is kept out of the flat plan on purpose: it means a critical
correction and nothing else. The legend under the flat plan groups the
statuses the same way, the summary line counts every stage, and the page
panel's status buttons carry the same swatches. Colors are `--pg0` to `--pg6`,
with tile ink at 6:1 or better in light mode and 4.7:1 or better in dark.

## Page owners

A page can have any mix of Connor, Amanda and Jakeel. In the page panel,
each name toggles on or off and **Nobody** clears them all. Owners are
stored in the page's existing `o` field as codes joined with `+` in a fixed
order (`A+J`), so a one-owner page looks exactly as it always did and older
copies of the desk still read it. On the tile, one owner is the usual circle;
several stack as initials in a slim upright badge, and the title keeps a
strip clear beside it (three lines at most on a shared page; the full name is
in the tooltip). The plain-text export, screen-reader labels and change
highlights all name every owner.

## Reactions

Small things that make the desk answer back. All of them stand still for
anyone whose system asks for reduced motion.

- **Ship countdown.** A lava lamp behind the days-left count that reacts to
  the calendar: slow and cool at five working days out, quicker and pinker
  each day, every color at once on ship day (`data-heat` 0 to 4 on
  `#topChip`, set in `renderToday`). On ship day, or any day after, the Today
  band shows **Files are uploaded and approved**. Pressing it saves
  `settings/shipped` as the files date, throws confetti, turns the chip mint
  and gold, and offers Undo. The other desks see it arrive and get their own
  confetti once per browser. Because `shipped` holds the files date it was
  pressed for, moving the date or starting a new issue clears it.
- **Satisfying checks.** Ticking a correction (in the list or the flat plan
  page panel) or a checklist item draws a small burst at the box, fades the
  strike in, and shows an Undo toast for about five seconds.
- **Last updated.** The foot of the sidebar shows when the page was last
  published, read from the Last-Modified time GitHub Pages sends, so every
  push updates it with nothing to edit. A sweep of the lava lamp's colors
  crosses it once on load and again on hover. If the desk was published since
  this browser last opened it, a **New** pill pops in beside it for about 12
  seconds.
- **View changes** slide in from the side the view sits on in the sidebar.
- **Swipe to tick.** On a touch screen, swipe a correction right past about
  90px to tick it off, or reopen it under Ticked off. A shorter swipe springs
  back; a vertical drag scrolls as usual.
- **Change highlights.** Page and correction writes carry who made them
  (`by`, the browser's id, and `bn`, the name from the chat box). When one
  arrives from someone else, the page tile or correction row glows for six
  seconds with "Amanda · Designing" and a toast says what happened. Your own
  echoes never light up, and the first snapshot after loading is applied
  quietly. People who never typed a name in the chat show as "Someone".

## Live sync

Off by default. `FB` at the top of the `<script>` is `null`, and the page is
local to each browser.

To turn it on, paste a Firebase web config into `FB`. The flat plan, the
correction list, the week and the issue settings then become shared between
everyone with the link, updating in about a second. Writes go to the smallest
path that changed (`desk/fp/6`, `desk/corr/41/done`), so two people working
different pages never overwrite each other.

Chat lives at `desk/chat`, message reactions at `desk/chatrx`, correction
reactions at `desk/corrrx`, typing state at `desk/typing`.

Typing is broadcast, not faked. A keystroke writes `{name, timestamp}` at most
once every 1.8s; viewers ignore any entry older than 4s and `onDisconnect`
clears it when a tab closes, so a shut laptop cannot leave a ghost typing
forever. Each node has its own subscription, so a chat
message does not re-render the flat plan.

Text written by other people is set with `textContent`, never `innerHTML`.
Shared data is untrusted input, including names and message bodies.

**Typing:** pushes from text fields are debounced, and neither a local save nor
a remote update is allowed to rebuild a field that currently has focus.
Rebuilding a textarea mid-sentence throws away the cursor. If you add a new
text input, guard it the same way with `isFocused` and `typingNow`.

**The proof checklist is never shared, in either mode.** Three people running
the same checks independently catches more than one person running them once,
and a shared checklist quietly becomes one person's checklist.

Setup, about ten minutes:

1. console.firebase.google.com, Add project. Skip Analytics.
2. Build, Realtime Database, Create database. Pick a US region. Start in
   **locked mode**.
3. Rules tab, replace with:

   ```json
   { "rules": { "desk": { ".read": "auth != null", ".write": "auth != null" } } }
   ```

4. Build, Authentication, Get started, Sign-in method, enable **Anonymous**.
5. Project settings, General, Your apps, Web (`</>`), register the app, copy
   the `firebaseConfig` object.
6. Paste it into `FB` and push.

The SDK loads from `gstatic.com` only when `FB` is set, so with sync off there
are still no network requests at all.

**What this is not.** Anyone who can open the page gets an anonymous sign-in,
so anyone with the URL can read and write the shared data. The rules stop
drive-by scanners, not a person with the link. That is the same exposure the
page itself already has, and the data is production status rather than anything
confidential, but it is a real decision and not a technical oversight.

If the Firebase CDN is blocked on the network, the page falls back to local
mode and the chip says so. Nothing breaks.

## State and handoff

Everything you tick, type or set lives in `localStorage` under the single key
`cof-desk-v2`, in that one browser. There is no server, so nothing syncs by
itself.

That is fine for the checklist, where three people running the same checks
independently is the point. It is a problem for the flat plan and the
correction list, which are shared objects. The handoff for those is manual and
deliberate: **Copy all data** on the Today view puts the whole state on your
clipboard as JSON, and **Paste data in** loads someone else's. Send it in a
message, or keep a copy in the issue folder as a save point before a big
change.

The flat plan and the correction list also copy out as plain text, which is
usually what you actually want to send.

Opening the file straight off disk (`file://`) makes some browsers refuse
`localStorage`. Over http, including GitHub Pages, it works normally.

## What is deliberately not here

This page is served over the public web, so two categories of content from the
internal process documents were left out on purpose.

**Every login.** `Important Magazine Information.docx` carries live credentials
for Postal One, Quad list services, the Sheridan SFTP and copyright.gov,
including security-question answers. None of them are in this repo, in any
commit, and they must never be. They stay in that document on the share drive.

**Vendor and staff contact details.** Names and roles are on the Specs page
because knowing who to go to is the useful part. Direct phone numbers and email
addresses are not, because they belong to people who did not agree to be listed
on a public page. They are in the same internal document.

If the repo is ever made private, or the page moves to SharePoint, the contact
details can be added. The credentials still should not be.

## Installing it as an app

The page is a PWA. `site.webmanifest` plus `sw.js` make Chromium browsers
surface a one-click **Install** button, and the page itself shows an Install
button in its top bar when the browser offers one.

- **Chrome or Edge, Windows or Mac.** Install button in the address bar, or
  three-dot menu, Cast Save and Share, Install page as app.
- **iPhone or iPad.** Safari, Share, Add to Home Screen.
- **Android.** Chrome, three-dot menu, Add to Home screen.
- **Safari on Mac.** File, Add to Dock.

Chrome dropped the service-worker requirement for installing from the menu
(v108 mobile, v112 desktop), but still wants a fetch handler before it offers
the prompt, which is most of why `sw.js` exists.

The other reason is offline. The worker is **network-first with a cache
fallback**, so a deploy lands on the next load when there is a connection, and
the whole app still opens with none. Everything it needs is inside
`index.html`, fonts included, so there is nothing else to fetch.

Bump the `V` constant at the top of `sw.js` if you ever need to force every
installed copy to discard its cache.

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
- The palette is COF's: **NAVY #1D2F5D, BLUE #235DAB, GOLD #A18958**, held in
  `--cof-navy`, `--cof-blue` and `--cof-gold` and used as given for every fill
  and swatch. Two deliberate departures, both commented in the CSS. `--gold` is
  the gold darkened for small text, because #A18958 on white is 3.4:1 against a
  4.5:1 readable minimum. `--brick` is a red that is not a brand color, because
  a correction list needs one signal that cannot be mistaken for another, and
  critical is it.
- Every foreground/background pair in both themes clears 4.5:1. If you change a
  token, check the pair before shipping it.
- Print rules exist and print the **current view only**, with the chrome,
  the composer and the add-correction form stripped. The correction list and
  the proof checklist are meant to be worked on paper, so long lists flow
  across pages while individual rows stay whole. Test with Ctrl+P after any
  layout change.
- A `forced-colors` block restores borders for Windows high contrast, where
  tinted borders are discarded.
- Every `.wrapx` is given `tabindex="0"`, `role="region"` and a label at
  startup, because a horizontally scrollable table is unreachable by keyboard
  otherwise.
- The toast and the sharing chip are `aria-live` regions. Flat plan tiles name
  their owner in the accessible label, not just the one-letter badge.
- The favicon is CF in white on COF navy, shipped as real files rather than a
  data URI: `favicon.svg`, `favicon-32.png`, `favicon-192.png`,
  `favicon-512.png`, `apple-touch-icon.png` and `site.webmanifest`. A data URI
  worked but browsers kept showing the cached `/favicon.ico` from the parent
  domain; concrete files at declared paths displace it. Edit `favicon.svg` and
  re-rasterize the PNGs from it if the mark ever changes.
- Rounded corners, soft shadows and tinted card headers come from `--r`, `--sh`
  and `--sunk`. Change those three and the whole page changes with them.
- The page must not scroll horizontally at 400px wide. Tables are wrapped in
  `.wrapx` for that reason.
