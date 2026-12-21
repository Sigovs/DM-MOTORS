# Holiday pop-up — Version 3 — dmautosales.com home page

A temporary notice for the holidays: the showroom is closed, but D&M Motorsports can still be reached by phone and email.

**Preview (Version 3):** https://sigovs.github.io/DM-MOTORS/v3/

| Desktop 1440 | Mobile 390 | Mobile landscape |
|---|---|---|
| ![](screenshots/desktop-1440.png) | ![](screenshots/mobile-390.png) | ![](screenshots/mobile-landscape-844.png) |

## Install

1. Open [`holiday-popup-v3.html`](holiday-popup-v3.html).
2. Paste the **whole file** into the home page template, just before `</body>`.

Nothing else is needed: no jQuery, no extra CSS or JS files. Every selector is scoped under `#dm-holiday`, so it does not affect the rest of the site.

## Settings

At the top of the `<script>` block:

```js
var OPEN_DAY      = "2026-12-26";   // showroom open this day → "Open Saturday, Dec 26 · 9am – 5pm" line; hides itself after that day
var SHOW_UNTIL    = "2027-01-01";   // last day it shows (they reopen Jan 2); after that it never opens
```

**Version 3 (Dec 21): the closure dates are now written in the markup**, `<p class="dmh-dates"><span>Closed</span>Dec 24 – Jan 1</p>`, so nothing has to be filled in on install. Paste the file as is, with no edits. In version 2 the dates were only a setting, and they were lost when the file was replaced.

`OPEN_DAY`: the showroom **is open Saturday, Dec 26**; that line (`.dmh-open`) hides itself after the 26th. With `SHOW_UNTIL` set, the snippet can stay in the template after the holidays and simply stops showing. Remove it in January anyway.

## Behaviour

- Opens about 0.6 s after page load, **once per browser session** (stored in `sessionStorage`). The preview resets this on every load so it always shows; the real snippet doesn't.
- Closes with ×, "Continue to site", Esc, or a click on the dimmed background.
- Uses the native `<dialog>` element, so focus is trapped while it's open and the page behind is inert. Browsers without `<dialog>` support simply never show it.
- **No inner scrolling at any screen size.** On short screens the card tightens (smaller spacing and headline); on phones under 700 px tall the sign-off is hidden; below 600 px tall the sign-off is hidden and the two buttons sit side by side. Tested at 1920×940, 1440×900, 1366×657, 1280×720, 1024×600, 390×844, 375×667, 360×640, 320×568, 844×390 and 667×375.
- No animation. The snowflakes are static inline SVG.

## Fonts

The pop-up loads two Google Fonts itself through the `<link>` tags at the top of the snippet. Both are under the SIL Open Font License (free to use):

- **Barlow Condensed** 600 / 700 — headline, phone, email, team name
- **Figtree** 400–800 — body text and labels

## Content

| Item | Value | Source |
|---|---|---|
| Phone | 630 858-8388 (`tel:+16308588388`) | site footer |
| Email | dmmotorsports@gmail.com | site footer |
| "45th year" | 1981 – 2026 | the "Celebrating 45 years" badge on the home page |
| Open Saturday, Dec 26 | 9am – 5pm | client (Dec 21 ticket) for the day; hours are the regular Saturday hours from the site footer |
| Closed | Dec 24 – Jan 1 | client, via Kirsten (Dec 21) |

## Colours

`#d91413` is the site's red (call button, kicker, red rule). White on `#d91413` is 5.2 : 1 and the grey text `#555` on white is 7.5 : 1, and the red "Open" label on the `#f2f2f2` strip is 4.6 : 1, all above WCAG AA.
