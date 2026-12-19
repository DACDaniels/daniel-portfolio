# Speed pass, 2026-12-19

Measured on production builds (`next build` + `next start`) on the same machine,
main before the pass (commit 9991d8a) against this branch. The live site could
not be reached from the build machine, so these are local numbers.

## Lighthouse, home page

| | Before | After |
|---|---|---|
| Phone score, simulated slow phone (what PageSpeed Insights shows) | 70 | 84 |
| Phone score, real throttling (devtools method) | 54 to 58 | 89 to 90 |
| Phone: main picture shown (Largest Contentful Paint), real throttling | 7.7 to 8.0 s | 2.5 to 2.6 s |
| Phone: main thread blocked (Total Blocking Time), simulated | 350 to 370 ms | 60 to 140 ms |
| Phone: page visibly complete (Speed Index), simulated | 3.4 s | 1.2 s |
| Desktop score | 98 | 99 |

The simulated phone score stops at 84 because its picture-shown estimate
(4.4 s) counts all the JavaScript the page loads, even though the name and
photo are now drawn at the first paint (observed 0.2 to 0.3 s). The rest of that
JavaScript is the animation library used by the home sections, which the
redesign replaces.

## Smoothness (share of frames drawn in 20 ms or less)

Playwright, frame timings from requestAnimationFrame. Phone = 390 px with the
processor slowed 4 times; laptop = 1440 px slowed 2 times. Software rendering,
so absolute numbers are worse than a real device; the comparison holds.

| | Before | After |
|---|---|---|
| Phone, first 4 s (name animation) | 44 to 51% | 96 to 97% |
| Phone, scrolling the whole page | 85 to 87% | 96% |
| Laptop, first 4 s | 13 to 19% | 50 to 98% (varies run to run) |
| Laptop, scrolling | 80% | 95% |
| Laptop, moving the mouse over the hero (slow frames out of about 120) | 120 | 2 to 39 |

## What changed

- Hero entry runs in CSS from the first paint (globals.css, "Hero entry"). Letters
  rise from behind each line's edge; no blur. Hero is a server component now.
- Blur removed from every scroll reveal (opacity and rise only).
- Large blurred glows replaced by gradient glows (`.glow-soft`).
- Floating badges float in CSS, no frosted glass behind them.
- Rotating photo border spins in CSS.
- Dot grid: no spring in JavaScript; one transform per frame while the mouse
  moves; fade by a still overlay instead of a mask.
- Navbar glass: blur is on or off, not animated through every value.
- Cursor: drawn by the operating system from public/cursors/*.svg; the
  JavaScript cursor is gone.
- Contact form: client checks written by hand (same rules as the server, which
  keeps zod), so the validation library no longer ships with the home page.
