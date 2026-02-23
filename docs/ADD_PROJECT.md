# ADD_PROJECT.md

## Purpose

Add a new project to the site with a consistent structure, minimal output, and no extra dependencies.

This project is a static website.
Do not introduce frameworks, build tools, or external libraries.

---

## Input

The user provides:

* slug (required, latin, kebab-case, e.g. `glitch-series`)
* title (required)
* year (required, number)
* type (required: `photo` | `image` | `video` | `mixed`)

---

## Output Structure

Create the following:

```
site/
  media/{slug}/
    thumbs/
    full/

  ru/projects/{slug}/
    index.html

  en/projects/{slug}/
    index.html

  assets/data/projects/
    {slug}.ru.json
    {slug}.en.json
```

---

## Media Rules

* Do not generate images
* Do not assume files exist
* Use paths:

```
/media/{slug}/thumbs/01.webp
/media/{slug}/full/01.webp
```

---

## Project Data (RU)

File:

```
site/assets/data/projects/{slug}.ru.json
```

Format:

```json
{
  "slug": "glitch-series",
  "title": "Glitch Series",
  "year": 2026,
  "type": "photo",
  "description": "",
  "items": [
    {
      "thumb": "/media/glitch-series/thumbs/01.webp",
      "full": "/media/glitch-series/full/01.webp",
      "alt": "",
      "caption": ""
    }
  ],
  "video": null
}
```

---

## Project Data (EN)

File:

```
site/assets/data/projects/{slug}.en.json
```

Same structure, but:

```json
{
  "description": "Translation in progress"
}
```

---

## HTML: RU Page

File:

```
site/ru/projects/{slug}/index.html
```

Requirements:

* Minimal static HTML
* Title, year, type
* Placeholder for description
* Placeholder for gallery
* No frameworks
* Use existing CSS (`/assets/css/site.css`)
* Include language switch (RU → EN)

---

## HTML: EN Page

File:

```
site/en/projects/{slug}/index.html
```

Stub page:

* Title
* Text: "Translation in progress"
* Link back to `/en/projects/`

---

## Update Project Lists

Update:

```
site/assets/data/projects.ru.json
site/assets/data/projects.en.json
```

---

### RU entry:

```json
{
  "slug": "glitch-series",
  "title": "Glitch Series",
  "year": 2026,
  "type": "photo",
  "coverThumb": "/media/glitch-series/thumbs/01.webp"
}
```

---

### EN entry:

```json
{
  "slug": "glitch-series",
  "title": "Glitch Series",
  "year": 2026,
  "type": "photo",
  "coverThumb": "/media/glitch-series/thumbs/01.webp",
  "isStub": true
}
```

---

## Rules

* Do not duplicate slug
* If slug exists → update, not duplicate
* Keep JSON valid
* Sort projects by `year DESC`
* Do not modify unrelated files
* Do not introduce JS frameworks
* Keep output minimal

---

## Language Behavior

* Default language: RU
* EN is partial (stub allowed)
* Do not remove RU content

---

## Command Example

User prompt:

```
Add project:

slug: glitch-series
title: Glitch Series
year: 2026
type: photo

Follow docs/ADD_PROJECT.md
```

---

## Expected Behavior

Agent should:

1. Create folders
2. Create JSON files
3. Create HTML pages
4. Update project lists
5. Keep everything minimal and consistent
6. Not ask unnecessary questions
7. Not introduce new architecture

---

## Constraints

* No build step
* No React / Vue / frameworks
* No backend
* No dependencies
* Pure static site

---

## Goal

Fast, predictable content addition with full control over structure.
