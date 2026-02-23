# AGENTS.md — rules for coding agents

## Project
Static artist portfolio website.
Hosting: Cloudflare Pages.
Publish directory: site/

## Core principles (MUST FOLLOW)
- Static site only
- NO frameworks (React, Vue, Angular)
- NO external CDN (fonts/scripts/styles)
- System fonts only
- Minimal JavaScript
- Clean, fast, lightweight

## Architecture
- Root `/` redirects to language
- `/ru/` = main version
- `/en/` = partial version (MVP)
- Missing EN pages MUST NOT return 404 → show stub

## Language logic
- Default: RU
- If localStorage.lang exists → use it
- Language switcher:
  - saves to localStorage
  - redirects to same page in other locale
  - if page missing → show stub

## UI rules
- Dark warm background (not pure black)
- One aggressive accent color (neon)
- Minimal interface
- Content-first design

## Home page (MVP v1)
- Shows artist name + "Artist / Photographer"
- Shows ONE large visual block (hero)

### Hero block behavior
- If image exists → show image
- If image is not available → show solid color block

### Current MVP requirement
- Use solid red block as placeholder
- No grid / no random images in v1

### Future (NOT NOW)
- Will be replaced by random image grid


## Projects list
- Equal size cards
- Hover shows:
  - title
  - year
  - type

## Project page
- Text first (max-width 60–70ch)
- Then gallery

## Gallery
- Thumbnails only (lazy load)
- Full images only in lightbox

## Lightbox (IMPORTANT)
- Open on click
- Close:
  - ESC
  - click outside
- Navigation:
  - arrows
  - buttons
- Buttons appear ONLY on mouse move
- Mobile swipe enabled

### Caption
- Hidden by default
- Show on hover (desktop)
- Show on tap (mobile)

### Indicator
- Graphical (dots or progress line)
- Uses accent color

## Contact
- Email is plain text (NO mailto)
- Copy button required
- Show "Copied" feedback

## Analytics
- Cloudflare Web Analytics only
- No cookies / no consent banner
- Events:
  - download_cv
  - copy_email
  - click_social
- OK if blocked by adblock

## Performance (DoD)
- Lighthouse >= 90 (desktop)
- LCP <= 2.5s
- No external fonts
- Optimized images (WebP/AVIF)
- JS loaded with defer

## Forbidden
- Adding dependencies
- Using UI frameworks
- Embedding social widgets
- Breaking URL structure

## Workflow for agent
Before coding:
1. Read SPEC.md and DESIGN.md
2. Follow rules in this file strictly
3. Keep changes minimal
4. Do not refactor unrelated code