# abdalla.sarhan — Lab Notebook portfolio

Astro static site. Requires Node ≥ 22.12 (Astro is pinned to 7.3.8; later 7.4.x releases need Node ≥ 22.23.4).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Where things live

| What | File |
| --- | --- |
| Work history, projects, archive, links | `src/data/site.ts` |
| Notes (blog) | `src/content/notes/*.md` |
| Design tokens + shared styles | `src/styles/global.css` |
| Nav / footer / `<head>` | `src/layouts/Base.astro` |

## Writing a note

Add `src/content/notes/my-note.md`:

```md
---
title: What I learned poking at X
date: 2026-11-20
teaser: One or two lines. The newest note's teaser shows on the homepage "now exploring" card.
tags: [llms]
draft: false   # true = visible in `npm run dev` only
---

Write here.
```

The filename becomes the URL: `/notes/my-note`.

## Writing notes in the browser (`/write`)

A notebook-style editor at `/write` (not linked anywhere, and hidden from search engines).

- **Locally:** run `npm run dev` and open `http://localhost:4321/write`. It reads and saves
  `src/content/notes/*.md` directly; nothing is committed until you commit.
  Add `?github` to the URL to test the GitHub mode locally instead.
- **Live:** open `https://<your-site>/write` and paste a GitHub fine-grained personal access token
  (repository: `myNewPortfolio` only, permission: *Contents: read & write*). It's stored in that
  browser. Saving commits the note to `site/src/content/notes/` on the chosen branch (default `main`),
  and Netlify rebuilds.
- **Save draft** keeps a note off the live site; **Publish** puts it on. Unsaved text is kept in the
  browser, so closing the tab doesn't lose it.
- Shortcuts: ⌘S save · ⌘↵ publish · ⌘B bold · ⌘I italic · ⌘K link.

| Piece | File |
| --- | --- |
| Editor page | `src/pages/write.astro` |
| File format (frontmatter) | `src/lib/writer/note-file.ts` |
| Saving: local files / GitHub API | `src/lib/writer/storage.ts` |
| Repo + branch it saves to | `src/data/writer.ts` |
| Dev-only local file API | `dev/notes-dev-api.mjs` |
