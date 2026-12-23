# Logo VIDA Art Academy

Rebuild of the owner's logo (original 217x204 px) as vector. Same mark, same composition; nothing redesigned. Process: 8x upscale, denoise, oriented smoothing of the thin gold lines, 5-color quantization, spline trace (vtracer). "VIDA" and "ART ACADEMY" are re-set as clean vector type converted to paths (Liberation Serif, Inter Medium; both open license), so they are a close match, not the owner's exact lettering. If the owner has the original vector file, use that.

## Files
| File | Use |
|---|---|
| `vida-logo.svg` / `vida-logo-2048.png` | Full logo on dark box. Social, covers, dark sections. |
| `vida-logo-transparent.svg` / `-2048.png` | No box, original golds. Only on dark or photo-dark surfaces. |
| `vida-logo-on-light.svg` / `-2048.png` | No box, darker golds. For the cream site background (`paper-50` #FDFAF4). |
| `vida-logo-header.svg` / `-1200x300.png` | Horizontal (icon left, wordmark right), for dark headers. |
| `vida-logo-header-on-light.svg` / `-1200x300.png` | Same, for the cream header. |
| `vida-logo-academy-on-light.webp` / `-on-dark.webp` | Site header (cream) and footer (dark) for Academy pages, cropped, 297×112 (2× of 149×56). |
| `vida-logo-consulting-ink.webp` | Consulting header: the same mark in dark teal ink, still. |
| `vida-logo-consulting-*` (`.webp`, `-header-*-1200x300.png`) | Same mark and "VIDA"; bottom line reads ART CONSULTING (Inter Medium, same golds), for Consulting pages. |
| `vida-icon.svg` / `vida-icon-512.png` | Site icon / favicon source (mark only, dark square). |
| `vida-logo-comparison.png` | Original vs new, same size. |

## Colors
Dark version: gold light `#F2DCA6` (dancer, notes, VIDA), gold mid `#CDAA6A` (ART ACADEMY), gold dark `#8A7048` (lines), red `#C62B2C`, red deep `#9B1C2E` (the design-system wine), ground `#0B0807`.
Light version: gold `#8A6212` (5.25:1 on cream), gold mid `#A67C26` (3.64:1), gold dark `#6B4F1C` (7.30:1), same reds (5.33:1 and 7.75:1).
The light golds are darker than the original on purpose: `#F2DCA6` on cream is about 1.3:1 and disappears.

## Size and space
- Minimum: full logo 120 px wide (ART ACADEMY stays readable); header 160 px wide; below that use the icon only (min 24 px, favicon 32 px).
- Clear space: the height of the "V" of VIDA on every side.

## Do
- Dark gold set on dark, light gold set on cream. Use the SVG on the web.
- Keep proportions; scale uniformly.

## Don't
- Don't put `vida-logo-transparent` on cream or white (gold disappears).
- Don't recolor, stretch, rotate, add shadows or outlines, or place on busy photos.
- Don't redraw the lettering by hand or swap the typeface.
- Don't use the 217 px original anywhere.

## Known limits
Flat color: the original's soft gold gradients are reduced to 3 gold tones. The thin flowing lines are cleaner but slightly bolder than the original. Dark red `#9B1C2E` on the dark ground is decoration only (2.47:1), never text.
