# Posts

A new post is one Markdown file, then one commit. Put it in the year and month folder that matches its date:

`content/blog/YYYY/MM/my-new-post.md`

The site reads published files at build time. The filename is the URL: `my-new-post.md` becomes `/blog/my-new-post`. The year and month folders organize the archive; they are not part of the URL.

The folder must match the frontmatter date. A post dated `2026-12-12` belongs in `content/blog/2026/12/`.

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
gptzero: "https://gptzero.me/share/s/example"
---

Write the post in Markdown. Headings start at `##` because the page already has one title.

![Describe the photo](/images/example.png)

> A pull quote stays a blockquote.

<!-- es -->

El cuerpo en español va después de este comentario. Si no está, la página en español usa el texto en inglés.
```

`category` is one of `Building`, `Technology`, or `Life`, or a new label. `published: false` keeps a draft out of the site, the sitemap, and the feed. `featured: true` marks one story on the index. Each slug must be unique across every year and month folder. `gptzero` is the share URL for that post’s GPTZero report. When it is present, the post shows a short link to that report.
