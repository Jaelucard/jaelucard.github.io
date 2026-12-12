# Seven Ferraris

The [opening profile](../../src/components/Hero.tsx) and [race print](../../src/features/lap/print.ts) use the same [car selection](../../src/features/garage/cars.ts). Refresh to advance one place, or use the arrows to choose directly. Each new tab session starts with the F2004 unless the browser copied a session from an opener.

Jarrod chose these seven cars. Their year and model identify the illustration. They have no bearing on the physics, lap data or scoring in the Marina Bay game. The images are generated interpretations. Dimensions, small lettering and sponsor marks are approximate. No ownership, team affiliation or driving result is implied.

| Car | Visual cues | Reference |
| --- | --- | --- |
| [2004 · F2004](../../public/assets/cars/f2004-900.webp) | White fin, open cockpit and silver spokes | [Formula 1](https://www.formula1.com/en/latest/article/6-times-the-best-f1-drivers-and-best-cars-combined-to-produce-relentless.1CTkcvRroW9ejeyjnKDTTU) |
| [2026 · SF-26 Monza](../../public/assets/cars/sf26-monza-900.webp) | Red engine cover, outlined 16, gold rings and seven white stars | [Monza livery photographs](https://www.motorsport.com/f1/news/ferrari-unveils-michael-schumacher-inspired-f1-livery-for-italian-gp/10851263/) |
| [2024 · SF-24](../../public/assets/cars/sf24-900.webp) | Yellow and white pinstripes, black wings and red wheel covers | [Formula 1 launch gallery](https://www.formula1.com/en/latest/article/gallery-check-out-every-angle-of-ferraris-new-f1-car-the-sf-24.2F8iYdweWceCIg2g9CZJK3) |
| [1951 · 375 F1](../../public/assets/cars/375-f1-900.webp) | Number 12, large grille and wire wheels | [Ferrari anniversary archive, p. 3](https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/cos_ferrari_inizio_celebrazioni_70_anni_eng.pdf#page=3) |
| [1958 · Dino 246 F1](../../public/assets/cars/246-dino-900.webp) | Number 4 on a white roundel and long exposed exhaust | [1958 season gallery](https://www.auto-motor-und-sport.de/formel-1/f1-saison-1958-ferrari-muss-collins-hawthorn/) |
| [2007 · F2007](../../public/assets/cars/f2007-900.webp) | Deep metallic red and a sculpted front wing | [Brazilian Grand Prix photograph](https://cdn-7.motorsport.com/images/mgl/6OexLbm2/s700/f1-brazilian-gp-2007-kimi-raikkonen-ferrari-f2007.jpg) |
| [1976 · 312 T2](../../public/assets/cars/312-t2-900.webp) | White cockpit surround and broad silver wing | [Monaco photograph](https://www.racingsportscars.com/f1/1976/Monaco-1976-05-30-001.jpg) |

## Art direction and delivery

The first Astra study at `a618707` used a [number 23 car](../../public/assets/23-960.webp) drawn from the Seasons cell. It provided the angle, scale and light for this series. I used car references for body shape and paint. The page composition, colour system, type, monogram and airflow come from the portfolio and the first Astra study.

OpenAI ImageGen generated each vehicle on transparent film. I cleared the generated nose decoration on the SF-26 and drew the [seven-star detail](https://cdn-1.motorsport.com/images/mgl/24QGBBzY/s700/sf-26-monza-special-livery.webp) with one path. The profile uses SVG and the print uses the same path in Canvas. The linked raw WebP shows the nose before this last layer. The browser draws the ground shadow and air separately.

Sharp produced four 3∶1 WebP sizes per car in the [local asset directory](../../public/assets/cars). The browser chooses one of 480, 900, 1,320 or 1,800 pixels according to the screen. The [sample print](images/marina-bay.png) uses the 1,800-pixel SF-26 Monza illustration on a 1,500 × 2,000 canvas. No remote images, generation calls or third-party scripts are needed at runtime.

<details>
<summary>Generation prompts</summary>

Each vehicle used the common brief followed by its individual description. Prompt details express visual targets and may differ in the generated image.

### Common brief

```text
Create a single isolated studio cutout for the opening of a Formula One portfolio. Replace the entire vehicle in image 1 with the specific Ferrari described below. Image 1 sets ONLY the camera, studio lighting, margin, transparency and composition. Do not transfer the first car's number, helmet, white swoosh or any of its engineering to the new subject. Full-scale real materials, museum-quality photographic detail, beautiful softbox highlights, crisp edges. No people, no driver, no visible helmet.
Exact viewpoint is essential for the series. Nose at LEFT, rear at RIGHT. A long lens, nearly side profile seen from slightly in front, about 23 degrees from side-on towards the nose. Camera just high enough to look down by about 9 degrees, showing the front face of the nose AND the entire long flank. The closer side is the side facing the viewer, front wheel toward the left. Wheels straight. Level horizon, no roll. Complete car, four correct wheels, include both extremities, tires and wings where appropriate with a sliver of free space around the entire outline. Wide landscape, 3:1 format at maximum detail. Vehicle fills the width. Real transparent alpha everywhere around and through the car. No floor or scenery, at most a thin, soft contact shadow directly under the tyres. No gradient backdrop, no fake checkerboard, no reflection below. No writing anywhere except on the actual livery, no captions, watermarks or framing.
```

### F2004

```text
The subject is the championship 2004 Formula 1 Ferrari F2004 #1 in bright racing scarlet. Refer to image 2 for period shape, image 3 for the non-tobacco livery. Recreate it facing LEFT at the first image's angle, much lower and more side-on than the second. Absolutely no halo. Early 2000s narrow raised nose, silver and red front wing, tall angular rear wing with a white top plane and red end plates, silver BBS multi-spoke rims and real four-groove Bridgestone Potenza F1 tires with white writing on sidewalls. Original open cockpit with high red airbox, simple empty WHITE wedge on engine cover behind the airbox. Plain white panel on the rear wing. Absolutely no Marlboro or tobacco writing. The yellow Ferrari shield stands beside cockpit, bright Shell emblem on the sidepod, Vodafone red and white circle on rear fin of sidepod, small white 1 on top of nose, red and white Vodafone and Bridgestone marks on the silver-white front wing. The key here is that sweeping classic 2004 aerodynamic shape, brighter scarlet, silver spindly spoke wheels and white fin. No driver or person.
```

### SF-26 Monza

```text
The subject is the 2026 Ferrari SF-26, Italian Grand Prix Monza special Schumacher tribute edition #16. The other images show its authentic paint, hardware and decals. Rebuild it in the requested left-facing hero viewpoint. Refer to the overhead three-quarter shot for the modern shallow carbon front wing with contrasting white leading plane and black Ray-Ban script, slender pointed red nose featuring the cluster of seven tiny white four-point stars at the tip, retro white italic 16 with black outline, gold rim rings inside the black Pirelli slick tyres. Use the side shot as your guide to the distinctive uninterrupted RED engine cover, #16 on the back of the fin in white vintage type outlined in black, small white commemorative signature mark beside it and a blue circular HP logo ahead. Keep the black halo and red mirrors, yellow Shell scallop on the side, white CEVA and UniCredit marks, gold-tinted wheel rim accents, carbon floor, red and black rear endplates with white V-Power upper area and narrow Italian tricolour. Keep the special all-red back and NO white engine cover. Reproduce key markings clearly and sparingly, omit tobacco or nicotine marks. A single extraordinary realistic red Ferrari, not the scene containing two cars.
```

### SF-24

```text
Entire vehicle is the launch-spec Ferrari SF-24 of 2024, number 16. Images 2, 3 and 4 illustrate the specific shapes and livery details. Apply them precisely, but put this car in the pose from image 1, facing LEFT with a long near-side view from just ahead of the front tire. A highly accurate studio portrait of the real car. Long pointed low red nose, multiple thin sweeping black front wing elements, dark carbon plank, red mirrors and red halo. Black rear wing with the white lettering Ferrari. Rich saturated racing-red bodywork, black lower sidepods, thin paired YELLOW and white pinstripes sweeping along and down the shoulders immediately in front of the large yellow Shell emblem. Dark red Pirelli wheel covers edged with red and yellow rings, black Pirelli slicks with yellow bands and yellow P ZERO logos. Small Ferrari shield, clear white 16 on red nose, bright yellow-outlined white 16 on engine cover, CEVA and Santander in white. Capture correct launch spec with NO blue HP decal, NO Monza white rear wing and NO white back. No driver.
```

### 375 F1

```text
A complete change of era. Replace the modern car in image 1 with the vintage 1951 Ferrari 375 F1, race number 12 in period rosso corsa. Only images 2 to 4 define the subject. Retain the cinematic low 3/4 side studio direction of the first image with the nose facing LEFT. One lovingly restored GRAND PRIX CAR from 1951. No wings, no halo, no spoiler. A long tall rounded torpedo shape with bulbous red tail behind the empty single cockpit set very far back, very small curved clear plexiglass screen, brown leather seat, wood rim steering wheel, extremely characteristic broad OVAL silver rectangular-grid radiator grille with tiny cavallino badge in its centre. See the historical pictures for how wide and high this chrome mouth really is. Large hand-painted WHITE number 12 directly over the red nose and on the red haunch, no number roundels. Black top air intake scoop, pleated rows of vents along the long bonnet, leather bonnet straps, four skinny treaded, high-profile black period racing tyres on fine silver Borrani wire-spoked wheels. Carefully model the exposed silver exhaust headers and long low metal pipe along the flank. Beautiful lacquer red paint with authentic mechanics. Absolutely no sponsor graphics. Empty cockpit, no humans. Preserve the real proportions.
```

### Dino 246 F1

```text
A complete change of era. Depict the legendary Ferrari Dino 246 F1 as it appeared at the 1958 French Grand Prix, number 4 in black on white roundels. Use images 2 and 3 to faithfully reconstruct this silhouette as a full-size extremely realistic F1 racing car. 1958 front engine, open wheels, cigar shaped low, bright glossy warm scarlet body with a long slim black exhaust pipe running high on the visible side, flaring up just before the rear wheel. Long low aerodynamic torpedo nose with single small low oval air opening, red edge around a dark mesh grille. Distinct central blister scoop above bonnet, twin rows of vertical louvres just aft of the front wheel with tiny yellow Ferrari shield. White roundels with black numeral 4 over the nose and on the hump behind the seat. Authentic silver wire spoked Borrani rims with knock-off nuts, tall black period Dunlop treaded tyres. Graceful little clear windscreen and tiny pair of red wing mirrors, brown leather, wooden steering wheel, empty cockpit. No modern components whatsoever, no halo, no spoilers or wings. Just the lighting and leftward viewpoint of the first image. Preserve the real proportions of the 1958 Dino. No driver, no captions, no watermark, no reflection under the vehicle.
```

### F2007

```text
The single subject is the metallic deep candy red Ferrari F2007, race number 6, 2007 Brazil championship winning version. Use the next images to establish the actual period F2007 bodywork and livery. Recreate a whole car, facing LEFT as in image 1. Super-clean accurate reflections on deep metallic red paint. Correct 2007 multi-element red front wing with black details, grooved Bridgestone Potenza tires with white lettering, black front disc wheel covers and dark rims with light center nuts, open cockpit with NO halo, tapered elevated narrow red nose with black 6 on top and white FIAT, Shell on the sidepod, small yellow Ferrari shield, silver Acer on the lower sidepod, white script on the red front endplates, tall rectangular red rear wing with black and red endplates, the distinctive white racing stripes in a vertical barcode arrangement on red over the engine beneath the T camera. The car's fin is red with narrow vertical white stripes, not a white block. Sidepod winglets, sculpted upper louvers and double red bargeboards distinguish this car from the earlier F2004. No tobacco text. No driver.
```

### 312 T2

```text
The subject is the 1976 Ferrari 312 T2 #1, authentic tall white cockpit fairing with black 1, wedge-shaped scarlet red monocoque and a wide polished aluminium single-plane nose wing. Use images 2-4 for F1 car geometry, graphics and number. Recreate as a full sized 1976 racing car at the first reference's camera angle, showing the nose facing LEFT. Characteristic broad low flat triangular 1976 wedge nose, polished silver wing with yellow Agip on both ends and enormous 1970s slick black rear tires, visibly smaller front tyres, brushed gold centres in silver period rims, white GOODYEAR lettering on black rubber. Full width sharply pressed red rectangular sidepods, black openings. Red and white cockpit trim and fine green-white-red tricolore running around the shoulders with a thin silver metal roll hoop over the driver's seat. NO tall airbox, a low flat top behind the seat, exposed rear gearbox with silver metal struts ascending to the elevated silver rear wing with red Goodyear endplates. Bold black 1 on white down the nose and white behind the cockpit, Ferrari yellow shield, Agip, FIAT and recognizable small period sponsor decals. No modern pieces, no halo, no driver or helmet. Authentic detailed red paint and metal flake, black rubber.
```

### SF-26 nose cleanup

```text
Surgical paint edit for a high-end motorsport portfolio. Preserve this exact 3:1 transparent studio cutout of the Ferrari with every detail as it is, except ONE small area on the tip of the car's nose. Erase the entire group of white sparkles / star decals from the narrow red nose between the UniCredit logo and the tiny rectangular yellow Ferrari badge. Leave that small area entirely clean smooth glossy RED paint with absolutely NO white specks, decoration or graphic left in that space. The rectangular badge stays. The rest of the car, full wide camera frame including both extremities, logos, 16, wings, all four tyres, colors and transparency must stay as is. This is a detail clean-up only. Transparent background.
```

</details>

## Type

The [poster face](../../public/assets/fonts/archivo-poster.woff2) is a 5,372-byte subset of the repository's [Archivo](../../public/assets/fonts/archivo.woff2), covered by its [existing OFL notice](../../public/assets/fonts/archivo-ofl.txt). A static instance preserves the weight and width of the title in Windows WebKit. Other text retains the existing variable face and IBM Plex Mono.

To reproduce the subset with FontTools and WOFF2 support, run these commands from the repository root. Neither tool is needed to build or preview the site.

```sh
python -m fontTools.varLib.instancer public/assets/fonts/archivo.woff2 wght=900 wdth=125 --output display.woff2
python -m fontTools.subset display.woff2 --unicodes=U+0020-005A,U+00B7,U+2018-201D --flavor=woff2 --output-file=public/assets/fonts/archivo-poster.woff2
```
