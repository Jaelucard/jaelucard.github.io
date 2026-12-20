# Project Astra · One lap, five views

[Open Astra](http://127.0.0.1:4173/) · [Skip the film](http://127.0.0.1:4173/#top) · [Compare the original](http://127.0.0.1:4174/) · [Screenshot viewer](compare.html) · [Validation](validation.md) · [Artwork](artwork.md)

**Pick a Ferrari.** The F2004 opens a fresh session. Refresh once for the SF-26 Monza, again for the SF-24. The 375 F1, Dino 246 F1, F2007 and 312 T2 follow. Use the arrows above the car to go in either direction without reloading or losing a run. The selected car appears on the race print.

**Start with a mistake.** Open **Lap replay**, pause, choose **03 Checks**, then select **Stale call** and **Next failure**. Look at **04 Events** to see the controls at that moment. Switch to **05 Timing** to find it on the circuit. Choose **Long** and drag the speed graph to the end. Every view follows the same drive.

You can bring your own evidence. Choose **Drive your own**, start the game, accelerate and steer, then pause with **P** or the on-screen button. **Replay your run** works even after a short drive. **Race print** draws a [souvenir](images/marina-bay.png) from that recording. Save it before reloading. Return to the top and the air around the car has changed.

## What I saw in the original

I reviewed the 108 tracked files at the baseline, including route composition, source data, media, fonts, tests, build configuration and the separate Spotify service. I inspected the rendered [live portfolio](https://jarrodlow.com/) at desktop and phone widths, then built the same five-project edition locally. The links in this section point to the original revision so the observations remain checkable.

| Observed | Evidence |
| --- | --- |
| One continuous page with a very particular rhythm. The cockpit opens onto warm paper. A fixed, thin navigation bar and a red rule frame a round-cornered nameplate. Large margins separate it from the ticker. | [Page](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/app/App.tsx), [intro](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/launch-intro/LaunchIntro.tsx), [desktop](images/original-desktop.png), [mobile](images/original-mobile.png) |
| Archivo at weight 900 and width 125% gives the name the mass of a race number. Tracked capitals, IBM Plex Mono, fine rules and columns carry the small data. The 900 px panel at 1440 holds three equal cells. | [Hero](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/components/Hero.tsx), [type, spacing and colours](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/styles/global.css) |
| Paper `#F5F2EC`, carbon `#141212` and rosso `#E8112D` dominate. Darker reds handle controls. Purple `#7620C7` marks the single fastest lap. The repository explicitly names Ferrari race-weekend graphics. | [Original README](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/README.md), [classification styles](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/components/classification.css), [projects](images/original-desktop-projects.png) |
| The JL mark spins on request. Team Radio changes at Singapore midnight. Scroll reveals, section tracking, a ticker and a skippable film give the page several different timescales. | [Mark](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/components/LogoButton.tsx), [radio clock](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/radio-quotes/schedule.ts), [navigation](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/hooks/useNavScroll.ts), [motion](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/hooks/useReveal.ts) |
| Five rounds open project records. The dark profile connects machine vision, language failures, systems work and racing. Three experience rows expand in place. | [Project data](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/projects/projects.ts), [profile](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/skills/SkillsSection.tsx), [experience](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/experience/experience.ts) |
| Radio Check responds to playback. Arcade Club already models a complete 19-turn Marina Bay circuit. The last red section says “Box, box” and gives a direct route to email. | [Playback](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/spotify/SpotifySection.tsx), [circuit](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/marina-bay/MarinaBaySection.tsx), [contact](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/features/contact/ContactSection.tsx), [footer](https://github.com/Jaelucard/jaelucard.github.io/blob/c057c7b92c80170ac3b853bbaa1dbda6d6116328/src/components/Footer.tsx) |

### Creative manifesto

“Find the limit, work out why it is there, then move it.” I read that sentence in the profile as an invitation to let a visitor investigate something. The original already had a laboratory in it. It was sitting near the bottom of the page, disguised as a little driving game.

I wanted a visitor to discover that a perfectly plausible sentence could be wrong by one second. To follow the error back to a pedal. To see the same turn become a patch of light. To leave with a sheet of paper that could only have looked that way because of how they drove.

That is my contribution to Jarrod’s portrait. A single observation can be drawn, described, questioned, replayed and made beautiful. The visitor can test the connections. The work, the voice and the ambitions remain Jarrod’s.

### Creative decisions

| Direction explored | Decision |
| --- | --- |
| Make the circuit the primary navigation and place projects on its corners | A vivid sense of place, but the route would hide the order of the work and make a phone reader hunt for links. The track became an optional view. |
| Let the entire portfolio behave like a wind tunnel | The silhouette, type and flow lines made a strong opening. Simulating air across every section would add rendering work without helping someone understand the projects. I kept the air on the poster and tied it to actual inputs. |
| Give each project an independent miniature app | Five unrelated toys would need separate explanations and maintenance. Several would risk suggesting access to models, hardware or services the site does not have. |
| **One lap, five views** | A common clock gives switching a purpose. An existing, tested simulator supplies the data. A visitor can use the whole page conventionally, investigate the reference drive, or make a new one. |

The first study placed an original number 23 car across the name. Jarrod asked for the framed profile back and specified seven Ferraris. I tried both placements. Resting the tyres on the upper rule keeps the name unobstructed and leaves the actions next to the introduction. The car and its airflow can cross the frame while the text stays still. On a phone the radio gets a full row. [Artwork and sources](artwork.md) cover the series.

The classification keeps its restrained purple distinction. Buttons marked ↗ in the profile connect a skill to a project stack. [Rascasse Productions](https://www.instagram.com/rascasseproductions/) sits beside Jarrod’s personal interests and in the footer. The finish pattern behind contact is the last visual beat.

## Engineering

The site still builds as a Next.js 16.4.6 static export with React and TypeScript. No dependency, backend, account, model API or production configuration was added. The existing Spotify Worker remains separate. The experiment's shared resource is an ordered list of frames with time, position, signed speed, track progress, steering, throttle, brake and road status.

1. **Make a real run in the simulator.** At export the [static route](../../src/app/reference-lap.json/route.ts) calls a [look-ahead driver](../../src/features/lap/reference.ts) derived from the repository's full-circuit browser test. It steers towards a point ahead and slows for curvature. It runs the original [physics](../../src/features/marina-bay/simulation.ts) at 120 Hz and fails the build if the drive does not finish validly. The reference result is 1,043 samples over 104.163 seconds on the wire. These are simulated values.
2. **Observe the same events in the game.** The [recorder](../../src/features/lap/telemetry.ts) samples at 10 Hz plus the finish. It hands off snapshots on pause, restart or a finish, keeping the physics loop separate from React updates. The latest complete lap and an additional partial run can coexist. Each recording retains at most 180 seconds. A longer attempt becomes a partial replay of its last three minutes. The original scoring and best-time logic are independent.
3. **Keep the clock stable.** [App](../../src/app/App.tsx) owns the selected project and in-memory recordings. The [dialog](../../src/components/DetailPanel.tsx) keeps facts and links outside the lazy player. The [player](../../src/features/lap/LapReplay.tsx) fetches the compact reference only on demand and checks time, units, bounds and the finish. Recovery includes abort, timeout, retry and a separate component error boundary. A project switch preserves the frame and rate. A recording switch resets the player. A native range input supports touch, arrows, Home and End. The clock pauses when the tab hides.
4. **Translate the same sample.** The [five views](../../src/features/lap/Instruments.tsx) use [small, testable functions](../../src/features/lap/signals.ts). Their purpose is to demonstrate ideas in the work. The original repositories, ML models and hardware do not run inside the viewer.

| Round | Source idea | Interaction and limits |
| --- | --- | --- |
| 01 · [PatchProof](https://github.com/Jaelucard/PatchProof/blob/main/docs/LIVE-RESULTS.md) | Check for lost fields | Compare two scripted readings of a radio call. A higher score can hide a newly missing pedal field. The actual project result shown alongside comes from the recorded synthetic-ticket experiment. |
| 02 · [Xiaoming](https://github.com/Jaelucard/todo-agent/blob/main/SUBMIT.md) | Ask before acting | Choose one of two matching notes and undo the choice. The text modes compare short, full and custom calls. The recorded 117-case result belongs to the original app. |
| 03 · [Shopping Sessions](https://github.com/Jaelucard/databricks-shopping-sessions/blob/master/BENCHMARKS.md) | Regression checks | Introduce a unit error or a one-second delay and step through the failures. A stale call can still pass when all fields match. |
| 04 · [tetriSH](https://github.com/Jaelucard/tetrish) | Replay an event stream | Step through steering, pedals and speed at 100 ms intervals. Very brief inputs can fall between samples. |
| 05 · [F1 Dashboard](https://github.com/Jaelucard/F1-Dashboard) | Live timing and replay | Read speed, position and the next turn, or show a short or long light trail. The hero and arcade shortcuts open this view directly. |

**Keep one car for one visit.** The [selector](../../src/features/garage/cars.ts) advances in the requested order, once per document load. It remembers the ID in session storage, falling back to the history entry if storage is unavailable. An in-memory selection keeps the intro, [profile](../../src/components/Hero.tsx) and [print](../../src/features/lap/print.ts) in sync. The manual controls wrap, announce the new model and update the next starting point. A reserved 3∶1 space keeps the nameplate in place. Without scripting the static page shows an F2004 and hides the selector.

**Make it leave a trace.** The [poster](../../src/components/Hero.tsx) uses peak speed and two steering samples to reshape its 14 curves. The [print](../../src/features/lap/print.ts) draws 25 profiles from the selected recording on a local canvas. Time sets horizontal position. Speed sets height and steering separates the strokes. The map and peak speed refer to that same run. The browser revokes the temporary download URL when the print closes.

**Keep a direct reading path.** The regular project rows open paused. Only a deliberate replay request starts playback. On phones a replay shortcut puts the playing map before the project description. Opening a project normally puts the description and source links first. The profile, education, experience and contact sections remain available without opening any projects. With JavaScript disabled the static export includes project descriptions, skills, experience notes, navigation and contact. Interactive studies, playback and the game require scripting. Recordings and custom radio text stay in memory. Reloading clears them. The original browser-best time can still use local storage.

## Before and after

These are unretouched Chromium screenshots from matching local production exports, taken after the fonts and that day's radio quote loaded. Both use reduced motion, DPR 1 and the same viewport. The live site was inspected separately. [Open the local comparison](compare.html) to switch views.

| View | Original desktop | Astra desktop | Original phone | Astra phone |
| --- | --- | --- | --- | --- |
| Opening | [1440 × 900](images/original-desktop.png) | [1440 × 900](images/astra-desktop.png) | [390 × 844](images/original-mobile.png) | [390 × 844](images/astra-mobile.png) |
| Projects | [Original](images/original-desktop-projects.png) | [Astra](images/astra-desktop-projects.png) | [Original](images/original-mobile-projects.png) | [Astra](images/astra-mobile-projects.png) |
| Round 01 | [Original](images/original-desktop-detail.png) | [Astra](images/astra-desktop-detail.png) | [Original](images/original-mobile-detail.png) | [Astra](images/astra-mobile-detail.png) |
| Round 05 long exposure | | [Astra](images/astra-desktop-light.png) | | [Astra](images/astra-mobile-light.png) |

## Running and recovering the editions

I started from clean local `main` at `ef694d9d2e71c711e1a5cb39f0ea12a5514fa0c9`. The fetched `origin/main` was three commits ahead at `c057c7b92c80170ac3b853bbaa1dbda6d6116328`. The cumulative difference was the Next.js patch and lockfile. The five-project content matched the live site. I used the fetched revision as the baseline for a separate `experiment/astra` worktree and captured its export before editing. The original checkout, production branch, workflow, domain and deployment were left alone.

Use Node 24 and npm in the experimental worktree. For development run `npm run dev` after installation. For the export use the following in PowerShell.

```powershell
npm ci
npm run build
npm run preview
```

The exported preview listens on [4173](http://127.0.0.1:4173/). The local baseline snapshot listens on [4174](http://127.0.0.1:4174/). The adjacent `original` snapshot is local to this workspace. To restart it in a second PowerShell window from the same directory, set `$env:PORT = '4174'` and run `node ../original/scripts/preview.mjs`.

To recreate the baseline anywhere with this Git history, use a fresh folder and a separate shell. This leaves both branches in place.

```powershell
git worktree add --detach ../astra-baseline c057c7b92c80170ac3b853bbaa1dbda6d6116328
Set-Location ../astra-baseline
npm ci
npm run build
$env:PORT = '4174'
npm run preview
```

The [validation record](validation.md) gives the gates, performance cost, accessibility checks and remaining limitations.
