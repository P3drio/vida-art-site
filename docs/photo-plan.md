# Photo plan: VIDA's own photos replace stock (2026-12-07)

The Pexels stock photos are gone: they showed strangers as "VIDA" (rule 8, honest marketing) and loaded from a third-party host. Each slot now shows a neutral, decorative placeholder (`<div class="photo-ph" data-photo="<slot>" aria-hidden="true">`). `node scripts/check-site.js` fails if a Pexels link comes back or a slot is missing from this list.

## How to swap a photo in
1. VIDA sends the original file (phone photo is fine, at least the size below) and confirms the image consent for every minor in it (ship gate).
2. Save it as `assets/img/<slot>.webp` at the size below, quality about 75 (`convert in.jpg -resize WxH^ -gravity center -extent WxH -strip -quality 75 <slot>.webp`).
3. Replace the placeholder with `<img src="/assets/img/<slot>.webp" width="W" height="H" alt="<what the photo shows>" decoding="async">` on both the EN and ES page; heroes keep `fetchpriority="high"`, everything else gets `loading="lazy"`.

## Slots (EN page · ES twin)
| Slot | Pages | Wanted shot | Shape · min size |
|---|---|---|---|
| `home-hero` | `/` · `/es/` | VIDA dance group on stage or in class, faces lit | 4:5 portrait · 1080×1350 |
| `home-path-academy` | `/` · `/es/` | A VIDA teacher with a student in a music class | 16:9 · 1280×720 |
| `home-path-consulting` | `/` · `/es/` | VIDA team with school staff (workshop, meeting) | 16:9 · 1280×720 |
| `home-consulting-band` | `/` · `/es/` | Arts-integration session in a school | 4:5 · 1080×1350 |
| `academy-hero` | `/academy/` · `/es/academy/` | Students warming up in a VIDA studio | 5:6 · 1000×1200 |
| `academy-programs-hero` | `/academy/programs/` · `/es/academy/programas/` | Teacher guiding a student in a creative class | 5:6 · 1000×1200 |
| `academy-campuses-hero` | `/academy/campuses/` · `/es/academy/campus/` | A VIDA campus (entrance or classroom) | 5:6 · 1000×1200 |
| `class-hip-hop` | programs card · programas card | Hip Hop class in action | 4:3 · 800×600 |
| `consulting-services-hero` | `/consulting/services/` · ES twin | VIDA facilitator with teachers | 4:3 · 1200×900 |
| `consulting-approach-hero` | `/consulting/approach/` · ES twin | Hands-on activity led by VIDA in a school | 4:3 · 1200×900 |

That is 10 photos for 20 page slots (each EN page and its ES twin share one).

## Must fix before the domain moves off GoDaddy
Two of VIDA's own photos are still hotlinked from the GoDaddy site (`img1.wsimg.com`). They will break when GoDaddy is switched off. Download them from the live site and save them under `assets/img/` (this environment cannot reach that host):
- `fb_1882109632003049_720x720-0003.jpg` → `assets/img/vida-community.jpg`: academy home feature, La Huella (Consulting), blog index and 2 blog posts (EN + ES).
- `C4792535-2B75-4AF9-A4A9-2B54EF94A368.PNG` → `assets/img/la-huella.webp`: blog index and La Huella post (EN + ES).
