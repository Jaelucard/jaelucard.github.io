# Validation record · 13 December 2026

Local Windows worktree, `experiment/astra`, compared with a pre-edit export of `c057c7b92c80170ac3b853bbaa1dbda6d6116328`. The measurements and screenshots cover the final application code and responsive assets. The same loopback server script served both builds. [Design and launch notes](README.md) · [Before and after](compare.html)

## Release checks

| Check | Observed result |
| --- | --- |
| `npm test` | 91 passed, 0 failed, 0 skipped. Includes the existing game, quote rotation, playback and Worker tests plus recording, decoding, generated lap and signal tests. |
| `npm run build` | Passed Next.js 16.4.6 production compilation, TypeScript and static export under Node 24.19.0 / npm 11.17.0. The app, not-found page and reference JSON are static. |
| `npm run test:browser` | 20 passed in 45.6 seconds, one Chromium worker, no retries. Nineteen use the production export. The full controlled lap uses the development-only driving hook. |
| Profile and selected work | Checked the five source links, skill matches, prompt comparison, note clarification, keyboard navigation and non-scripted results. Both Rascasse Productions links use Jarrod’s Instagram URL. Instagram did not allow external inspection of the destination. The project metrics come from the linked run reports, with no external inference in the portfolio. |
| Ferrari rotation | The [selector tests](../../tests/browser/garage.spec.mjs) cover seven distinct cars and wraparound, one car request per load, next and previous by keyboard and touch, the selected Monza car on the print, recovery from a failed image request and reload with session storage blocked. The static page also showed the F2004 with no selector buttons. Capture mode kept the car label and hid the buttons. |
| Additional browser exercise | Eleven browser and width combinations completed with no recorded page or console errors. Opened all five rounds, decoded the race print and opened an experience item in each. Drove a short run, paused and reopened its recording at 390 and 1440 px in all three engines. [Check log](checks.json) |
| Motion enabled at `05f8386` | Played the original intro on both editions at both sizes. In Astra, exercised the logo, ticker pause and resume, replay, Escape and focus return, drive link, accelerator, pause, personal print and return to the altered poster. Also exercised the mouse wake at desktop size. [Intro samples](normal.json) |
| Evidence | [Matched screenshots](README.md#before-and-after) and the [actual PNG download](images/marina-bay.png). The offline comparison loaded all 12 paired images. Its three views and three size choices worked at 360, 728 and 1440 px. |

The updated phone layout puts the active replay controls in view when a visitor uses the replay shortcut. This is covered at 320 × 665. The alternative project-first path shows the description and source before the study.

The [browser tests](../../tests/browser/astra.spec.mjs) also cover a malformed response, retry and continued access to project information, touch seeking, rate changes, the round switch, custom language input, an injected stale radio message, end-of-lap restart, printing, keyboard focus, skill links, experience, email targets and no-script content. [Driving tests](../../tests/browser/marina-bay.spec.mjs) cover simultaneous steering and pedals, cancellation, focus, pause on scroll, reset, completion, record retention and browser-best persistence. [The launch suite](../../tests/browser/launch-intro.spec.mjs) checks replay, skip, reload, capture mode, anchor visits and reduced motion.

Use `npm ci`, `npx playwright install chromium`, `npm test`, `npm run build` and `npm run test:browser` in order on a fresh machine. The Playwright configuration can start the development and export servers. Keep 4173 and 5173 available or ensure the processes there already serve this revision.

## Rendering and accessibility

- Chromium 156.0.8078.4 ran at 320, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels. Playwright Firefox 157.0 and WebKit 27.2 ran at 390 and 1440. Desktop and mobile screenshots were manually inspected. The car and shadow extend beyond the narrow poster column by design, inside the page margins. The measured document had no horizontal overflow, including the 320 px checks.
- At `05f8386` I ran the seven-car sequence plus a wrap to the F2004 at 1440 × 900, 390 × 844 and 320 × 665 in Chromium, Firefox and WebKit. All 72 page loads decoded the expected image. With the same radio quote, the top of the box stayed at 363, 302 and 214 px respectively with no document overflow. I also checked the short 1280 × 720 and 1366 × 768 desktop layouts. The nameplate can grow for a longer quote.
- axe-core 4.14.1 ran in Chromium with WCAG 2.0/2.1 A and AA and 2.2 AA tags. Two widths times the page, five rounds, print and paused game gave **16 scans with zero reported violations**. The tool marked contrast over gradients, pseudo-elements and overlaid graphics, plus the steering arrow labels, for human review. The arrows have explicit left and right steering names. Pass and fail use words as well as colour.
- Manual checks of solid foreground and background pairs gave 16.71 to 1 for carbon on paper, 6.16 to 1 for deep red on paper, 6.71 to 1 for purple on paper, 5.39 to 1 for white on button red and 6.06 to 1 for light red on carbon. The brighter red on paper is 4.13 to 1 and is reserved for large type and graphic accents. These checks do not certify every composited pixel.
- Verified keyboard entry, Escape, focus restoration, slider navigation, menu order, pause, touch and reduced-motion behaviour. The graphic views include text readouts. The game remains a spatial activity. I did not test with a screen reader or physical phone. Windows WebKit is useful evidence about that engine, with native iOS and Safari behaviour still unverified.

## Performance

[Raw data for all 20 loads](measurements.json). Alternating order, five fresh Chromium contexts per size per edition, device scale factor 1, no CPU or network throttle. The phone viewport had touch enabled. The observer sampled until 900 ms after radio and fonts were ready. This comparison uses reduced motion to isolate the underlying portfolio from the skippable film. The table gives the median with minimum and maximum in parentheses. Local measurements do not predict field performance.

| Size and edition | First paint with content, ms | Largest contentful paint, ms | Initial bytes | Layout shift |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 original | 152 (124–160) | 152 (124–160) | 968,665 | 0.01195 |
| 1440 × 900 Astra | 192 (168–192) | 344 (308–352) | 1,083,388 | 0.00865 |
| 390 × 844 original | 120 (112–132) | 120 (112–132) | 968,665 | 0.01543 |
| 390 × 844 Astra | 168 (148–172) | 288 (264–296) | 1,040,084 | 0.01453 |

- Fresh sessions showed the F2004. Relative to the original, the page transferred an additional 114,723 bytes on desktop and 71,419 on the phone. The browser requests the chosen illustration after the client reads the tab's selection. Median largest paint was 192 ms later on desktop and 168 ms later on the phone in this run. The shift column sums shifts without recent input during the short sample.
- Initial bytes sum navigation and resource `encodedBodySize` on the uncompressed static server, excluding HTTP headers. Script bodies went from 516,129 to 528,208 bytes. No initial load requested the lap. The optional reference adds 35,871 bytes of JSON, 14,976 if gzipped. The largest observed initial long task in Astra was 144 ms.
- On first project open, time from a scripted click to the PatchProof comparison appearing plus one animation frame was 338 ms (331–345) on desktop and 341 ms (338–343) on mobile. Project facts are independent of this wait. This measurement does not estimate field INP.
- In the earlier motion check at `05f8386`, a single cold run per size per edition reached an interactive main page after 7.22 s and 7.17 s for the original, 7.25 s and 7.26 s for Astra, desktop then mobile. Most of this is the existing 5.5 s film and 1.4 s fade. **Skip intro** and [the direct opening link](http://127.0.0.1:4173/#top) bypass the wait. At 390 px and DPR 3, Chromium chose the 129,242-byte F2004. At DPR 1 the phone used 27,702 bytes and desktop used 71,006. The 1,800-pixel version is also used on demand for the print.

## Corrections and limits

A first pass let a short post-finish drive overwrite a complete replay. They now have separate slots and a full-lap regression test. Switching rounds closes the print without losing the paused position. The contact section leaves enough scroll distance for the offscreen pause rule. I corrected mismatched accessible names on the round buttons and used a local static Archivo instance for consistent display weight. After moving keyboard listener setup ahead of first canvas focus, seven instrumented WebKit starts each accepted the initial acceleration key.

The carousel requires JavaScript. If both tab storage and history updates are disabled, the arrows still work but a reload can repeat the F2004. The car illustrations interpret historic liveries. I did not validate every dimension, decal or marking. The selector changes the page and print only.

Live Spotify was off air during inspection. Local builds use the existing unavailable state without credentials. Playback and Worker checks used test inputs and mocked dependencies. No live account, physical devices, assistive technology session, production CDN or deployment was exercised. Project and contact link targets were checked without sending messages. The data visualisations use this site's simulation. There is no live race feed, model inference or camera input. The original game's trace and turn labels remain approximate, as described in its [game record](../marina-bay-game-plan.md).
