# Posts

A new post is one Markdown file in this folder, then one commit. The site reads published files at build time. The filename is the URL: `my-new-post.md` becomes `/blog/my-new-post`.

```yaml
---
title: "Title in English"
titleEs: "Título en español"
titleLines:
  - "Optional line break"
date: "2026-12-12"
excerpt: "One or two sentences for the index, search, and the meta description."
excerptEs: "El mismo resumen en español."
author: "Bedo"
category: "Building"
minutes: 5
featured: false
published: true
---

Write the post in Markdown. Headings start at `##` because the page already has one title.

![Describe the photo](/images/example.png)

> A pull quote stays a blockquote.

<!-- es -->

El cuerpo en español va después de este comentario. Si no está, la página en español usa el texto en inglés.
```

`category` is one of `Building`, `Technology`, or `Life`, or a new label. `published: false` keeps a draft out of the site, the sitemap, and the feed. `featured: true` marks one story on the index.
