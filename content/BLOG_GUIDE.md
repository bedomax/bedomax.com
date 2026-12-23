# Blog Posts Guide

Each post is one Markdown file under `content/blog/YYYY/MM/`. The year and month folders must match the post date. The filename is the public URL.

## Post Structure

Each post must have YAML frontmatter at the beginning:

```markdown
---
title: "Your post title"
titleEs: "El título en español"
date: "2026-12-12"
excerpt: "Brief description of the post (for SEO and listings)"
excerptEs: "El mismo resumen en español."
author: "Bedo"
category: "Building"
published: true
---

Write the post in Markdown. Start headings at ##.

<!-- es -->

El cuerpo en español va después de este comentario.
```

## Frontmatter Fields

- **title** (required): Post title in English
- **titleEs** (optional): Post title in Spanish
- **date** (required): Date in YYYY-MM-DD format
- **excerpt** (required): Brief summary for SEO and cards
- **excerptEs** (optional): Summary in Spanish
- **author** (optional): Author name
- **category** (optional): Building, Technology, Life, or a new label
- **tags** (optional): Array of tags
- **image** (optional): Featured image URL
- **published** (optional): true/false. Defaults to true
- **featured** (optional): true marks the story on the index

## Publishing Workflow

1. **Create the file** in the matching year and month folder:

```bash
mkdir -p content/blog/2026/12
touch content/blog/2026/12/my-new-post.md
```

2. **Write your content** with frontmatter. Keep `date` in the same year and month as the folder.

3. **Test locally**:

```bash
npm run dev -- -p 3002
# Visit http://localhost:3002/blog
```

4. **Publish**:

```bash
git add content/blog/2026/12/my-new-post.md
git commit -m "feat: add new blog post - my-new-post"
git push
```

5. **Vercel automatically deploys**

## Tips

- File name becomes the URL (e.g., `hello-world.md` → `/blog/hello-world`)
- Use descriptive names without spaces (use hyphens)
- Keep each slug unique across the whole blog
- Posts with `published: false` stay out of the site, sitemap, and feed
- Images can be uploaded to `/public/` and referenced from the post
- See [content/blog/README.md](./blog/README.md) for the current frontmatter example
