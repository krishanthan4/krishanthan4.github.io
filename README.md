# Portfolio (HTML / CSS / JS)

Run with any static server (JSON can't load from `file://`):

```sh
npx serve .
# or
python3 -m http.server
```

## Editing content
- `personal-details.json` — all site content: personal info, clients, services, skills, experience, testimonials, and **projects**.
- Projects are read from the `projects` array in `personal-details.json` (no Sanity/CMS). Each project supports: `slug`, `title`, `subtitle`, `year`, `description`, `longDescription` (array of paragraphs), `image` (local path or URL), `tags`, `links` (`live`/`github`/`demo`), `challenges`, `learnings`, `screenshots`, `order`.
- Contact: the site shows email and LinkedIn only (no contact form). Update `email` and `linkedin` in `personal-details.json`.

## Theme
Dark theme only.
