# SPEC.md

## Goal
Build a fast, minimal, static portfolio website.

## Pages
- Home
- Projects list
- Project page
- Exhibitions
- Statement
- CV (+ PDF)
- Contact
- Legal

## URL structure
- /ru/ main
- /en/ partial
- / redirects to language

## Data files
- assets/data/projects.ru.json
- assets/data/projects.en.json
- assets/data/exhibitions.ru.json
- assets/data/exhibitions.en.json
- assets/data/home-images.json

## Home (MVP v1)
- Minimal layout
- Artist name
- Subtitle: "Artist / Photographer"

- One large hero block:
  - full width
  - fixed height (or responsive)
  - currently: solid red background

## Future (not MVP)
- Replace hero with random image grid

## Projects
- Sorted by year desc

## Project page
- Text first
- Gallery after

## Gallery
- Lazy thumbnails
- Full images only in lightbox

## Lightbox
- Navigation + swipe
- Hidden UI
- Caption on interaction
- Graphical indicator

## Contact
- Email text + copy button

## Analytics
- Cloudflare
- No cookies

## Definition of Done
- No 404 on EN
- Language switching works
- Performance targets met