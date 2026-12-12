# The number 23

The [opening poster](../../src/components/Hero.tsx) and [race print](../../src/features/lap/print.ts) share one original, generated car. Its red paint comes from the palette and the cockpit film. Its number quotes **Seasons 23** in the original opening panel. The number is a graphic device. No ownership, racing number, team affiliation or driving result is implied.

The car was generated with OpenAI ImageGen on a transparent background. The JL mark is the existing [logo path](../../src/components/LogoButton.tsx), placed separately in SVG on the page and as a `Path2D` on the printed image. The browser draws the air, shadow, lettering, track and speed strokes. No remote image or generation service runs when someone visits.

## Local web assets

| Width | File | Bytes |
| ---: | --- | ---: |
| 480 | [23-480.webp](../../public/assets/23-480.webp) | 25,354 |
| 960 | [23-960.webp](../../public/assets/23-960.webp) | 80,348 |
| 1,296 | [23-1296.webp](../../public/assets/23-1296.webp) | 116,596 |
| 2,172 | [23-2172.webp](../../public/assets/23-2172.webp) | 301,058 |

The source cutout was 2,172 × 724 px. Sharp produced the responsive WebP encodings. The largest file supplies the print. The [sample print](images/marina-bay.png) is the browser's actual 1,500 × 2,000 output for the simulated lap.

## Generation prompt

```text
Create one original hero asset for Jarrod Low's motor racing portfolio. A striking photorealistic studio product photograph of a meticulously detailed modern open-wheel single-seat formula racing car in a bespoke, minimalist, saturated scarlet red and exposed black carbon livery. Isolated cutout with true transparent alpha background. Wide landscape 3:1 composition, as high resolution as possible. The whole car including front wing, tires and rear wing is inside the frame, with only a little clear padding at the ends. Nothing else in frame.

Composition is vital. Long, low, wide racing silhouette, almost side profile but seen slightly from the front in a dynamic shallow three-quarter view. Nose and broad layered front wing on the LEFT, rear wing on the RIGHT. Camera a little above the wheels, looking down about 9 degrees, looking towards the front of the car about 24 degrees away from pure side view. See the top of the nose, sidepods and the front wing. Long lens, level horizon, no roll. Sharp focus across the entire vehicle. Four realistic large black slick tires with fine scarlet sidewall rings and dark wheel covers, open suspension arms, slender red nose, carbon multilayered front wing with red end plates, red halo around a dark cockpit, sculptural sidepods, high red engine cover, black floor, black and red rear wing. A driver with a simple glossy red and off-white helmet and black visor seated deep under the halo, no face. One bold, slightly slanted white racing number "23" on the red fin of the engine cover. No sponsors, logos, manufacturers' marks or other lettering whatsoever. Refined slim ivory accent stripe along the lower edge of the red body. Let the saturated red paint dominate.

Beautiful long softbox highlight reflections on glossy sculpted panels, rich dark carbon weave and minute mechanical details. Strong graphic contrast. Subtle close contact shadow beneath the tires and floor only, fading into transparency. Clean alpha all the way around. No floor, no scenery, no typography outside the number, no frame, no speed effects, no checkerboard.
```

## Type

The [poster face](../../public/assets/fonts/archivo-poster.woff2) is a 5,372-byte subset of the repository's [Archivo](../../public/assets/fonts/archivo.woff2), covered by its [existing OFL notice](../../public/assets/fonts/archivo-ofl.txt). A static instance preserves the weight and width of the title in Windows WebKit. Other text retains the existing variable face and IBM Plex Mono.

To reproduce the subset with FontTools and WOFF2 support, run these commands from the repository root. Neither tool is needed to build or preview the site.

```sh
python -m fontTools.varLib.instancer public/assets/fonts/archivo.woff2 wght=900 wdth=125 --output display.woff2
python -m fontTools.subset display.woff2 --unicodes=U+0020-005A,U+00B7,U+2018-201D --flavor=woff2 --output-file=public/assets/fonts/archivo-poster.woff2
```
