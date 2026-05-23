# Inkwell — Modern Blog

A fast, beautiful blog built with **Next.js 15**, **Tailwind CSS**, and **Markdown**. Editorial typography, dark mode, tags, and a newsletter section — ready to customize and deploy.

## Features

- Home page with featured post and latest articles
- Blog index with tag filtering
- Individual post pages with Markdown → HTML
- Tag archive pages
- About page
- Dark / light theme (system-aware)
- Responsive, accessible layout
- Newsletter signup UI (client-side demo)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add a post

Create `content/posts/your-slug.md`:

```md
---
title: "Your title"
excerpt: "One-line summary for cards and SEO."
date: "2026-05-23"
author: "Your Name"
tags: ["Topic"]
featured: false
---

Your content here...
```

## Scripts

| Command       | Description          |
|---------------|----------------------|
| `npm run dev` | Development server   |
| `npm run build` | Production build   |
| `npm run start` | Serve production   |

## Deploy

Works on [Vercel](https://vercel.com), Netlify, or any Node host. Connect your repo and deploy — no database required.

## Project structure

```
content/posts/     Markdown articles
src/app/           Next.js pages
src/components/    UI components
src/lib/posts.ts   Post loading & rendering
```
