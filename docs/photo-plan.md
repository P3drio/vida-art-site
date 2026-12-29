# Photo plan (2026-12-28)

VIDA's own photos stay where they are sharp enough. Pedro asked on 2026-12-28 to replace the low-resolution or weak ones with free stock that fits each theme. Everything is self-hosted: no hotlinks, no AI images (`node scripts/check-site.js` fails on a hotlink, a missing or low-resolution file, a stock photo without a source below, or stock alt text that says VIDA).

## Stock photos (`assets/img/stock/`, [Pexels license](https://www.pexels.com/license/): free commercial use, no credit required)
| File | Shows | Source |
|---|---|---|
| `flamenco` | Dancer from behind, long red skirt | https://www.pexels.com/photo/anonymous-woman-in-skirt-for-flamenco-dance-6160421/ |
| `jazz` | Dancers moving in a studio (programs page only) | https://www.pexels.com/photo/people-rehearsing-a-dance-6926538/ |
| `tap` | Tap shoes | https://www.pexels.com/photo/colorful-tap-shoes-with-blurred-background-36158700/ |
| `yoga` | Class on mats, faces hidden | https://www.pexels.com/photo/people-doing-stretching-in-yoga-class-8436583/ |
| `gimnasia` | Child from behind with a ribbon | https://www.pexels.com/photo/girl-in-yellow-jacket-holding-white-stick-with-red-ribbon-7207569/ |
| `hip-hop` | One-hand balance, face hidden | https://www.pexels.com/photo/young-man-dancing-hip-hop-style-on-urban-landscape-5368982/ |
| `percusion` | Hands on congas | https://www.pexels.com/photo/musician-playing-congas-at-indoor-event-34006560/ |
| `teoria` | Hands writing on sheet music | https://www.pexels.com/photo/person-writing-notes-for-a-song-7520830/ |
| `vientos` | Hand on a trumpet | https://www.pexels.com/photo/man-hands-on-trumpet-17239882/ |

The footer says some photos are illustrative. Where the text is about VIDA itself (about, events, Somerset, "On stage since 2012") the photo is VIDA's own.

## Where things live
- `assets/img/full/<name>.webp`: full-frame versions made from the files already in the repo; the larger ones also have `-640.webp` for phones.
- Crop with `style="--focus-point:x y"` on the `<img>`; do not make a second cropped file.
- Piano photo: credit "Ivette Martinez Puri, MRStudio TV" stays visible wherever it is used.

## Before launch (VIDA)
1. Written image consent for every minor shown. The photos are now much larger than before, so this is a ship-gate item.
2. Original files, 2000 px or wider, for the heroes. Current files are 600 to 1000 px, so the design shows them at 640 px wide or less, where they stay sharp. Larger originals would allow bigger photos: Latin dance, ballet, the jazz group (720 px, Academy page).
3. Its own sharp photos of the nine classes above; each one replaces the stock file.
4. Consulting has no photo of VIDA working with school staff. The former hero had no confirmed source, so a VIDA class photo replaces it.
5. Confirm the source file of the founder portrait.

## Swap a photo
`convert in.jpg -resize 2000x -strip -quality 78 assets/img/full/<name>.webp`, the same at 640 for `-640.webp`, then update `width`, `height`, `srcset` and `alt` on the EN page and its ES twin.
