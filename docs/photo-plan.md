# Photo plan (2026-12-23)

Every photo on the site is VIDA's own and self-hosted. No stock, no AI images, no GoDaddy hotlinks (`node scripts/check-site.js` fails if one returns, if an image is missing, or if it lacks size or alt text).

## Where things live
- `assets/img/full/<name>.webp`: full-frame versions made from the files already in the repo; the larger ones also have `-640.webp` for phones.
- Crop with `style="--focus-point:x y"` on the `<img>`; do not make a second cropped file.
- Piano photo: credit "Ivette Martinez Puri, MRStudio TV" stays visible wherever it is used.

## Before launch (VIDA)
1. Written image consent for every minor shown. The photos are now much larger than before, so this is a ship-gate item.
2. Original files, 2000 px or wider, for the heroes. Current files are 600 to 1000 px, so the design shows them at 640 px wide or less, where they stay sharp. Larger originals would allow bigger photos: Latin dance (home), ballet (Academy), flamenco (La Huella).
3. A Hip Hop class photo. The programs page uses a typographic tile until it arrives.
4. Consulting has no photo of VIDA working with school staff. The former hero had no confirmed source, so a VIDA class photo replaces it.
5. Confirm the source file of the founder portrait.

## Swap a photo
`convert in.jpg -resize 2000x -strip -quality 78 assets/img/full/<name>.webp`, the same at 640 for `-640.webp`, then update `width`, `height`, `srcset` and `alt` on the EN page and its ES twin.
