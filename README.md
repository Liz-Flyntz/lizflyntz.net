# lizflyntz.net

The source for lizflyntz.net. GitHub Pages builds it with Jekyll every time a change is committed; there is nothing to install or run.

## Where things live

| To change | Edit |
|---|---|
| Rows on a section page or the homepage | `_data/<section>.yml` (`home`, `research`, `teaching`, `experiments`, `curatorial`, `writing`) |
| A page's heading or intro line | the page's own file: `research/index.html`, `teaching/index.html`, and so on |
| The homepage statement | `index.html` |
| Sidebar links, footer links, CV and Program links | `_config.yml` |
| Colors, sizes, fonts | `assets/css/site.css` (the display face is `--font-display`) |
| Images | `assets/img/` (each row image has a 480 × 320 `-thumb.jpg` version) |

## Adding a row

Add an entry to the right `_data` file, in date order:

```yaml
- date: '2026-11-07'
  title: Archive Fever & AI
  venue: Parkway Theatre, Baltimore
  meta: Convener, lead PI
  url: /archivefeverandai/
  image: archive-fever-figure-ground
  caption: A convening on generative AI, archival practice, and found text
```

- `url` is optional. Leave it out and the title is plain text.
- `image` is the file name in `assets/img/` without `.jpg`. Leave it out for a caption-only row.
- `title_html` replaces `title` when part of a title is italic: `Material as Collaborator: <em>Tina Girouard: SIGN-IN</em>`.
- `venue_italic: true` sets the venue in italics (journal names).

Quote a date that is only digits (`'2025'`, `'2026-11-07'`) so it stays text.

## Placeholders

- `#todo` links: show with a dotted underline until a real address goes in.
- `[caption?]`, `[title?]`, `[venue?]` and similar: unconfirmed content, kept visible on purpose.
