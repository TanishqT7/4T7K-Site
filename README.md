# 4T7K website

Source for the 4T7K blog/videos/products site, built with Astro. This README
covers the parts you'll actually touch day-to-day; the architecture reasoning
lives in the chat where this was built, not duplicated here.

## Running it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Adding content

Everything lives under `src/content/`. Astro validates frontmatter against
the schemas in `src/content.config.ts` — if a build fails, that's usually
where to look first.

### A new blog post

Create a folder: `src/content/blog/your-post-slug/index.md`, plus a
`cover.jpg` (or `.png`) next to it.

```yaml
---
title: "Post title"
excerpt: "One sentence for cards and SEO description."
coverImage: "./cover.jpg"
pubDate: 2026-03-01
tags: ["audio", "budget-picks"]
featured: false        # true = shows in homepage "Best works"
draft: false            # true = hidden from all listings
relatedProducts: ["product-slug"]   # matches a folder name under content/products
---

Your review, in Markdown.
```

If a post reviews a product, add its slug to `relatedProducts` — the page
automatically adds a "Check price" box (image, price, rating, affiliate
button) right after the cover image and again at the end of the post. You
don't need to write any HTML or paste the link into the body.

If you want the CTA to appear **mid-paragraph** instead (or more than twice),
rename the file to `index.mdx` and drop `<AffiliateCTA slug="product-slug" />`
wherever you want it in the body — just add
`import AffiliateCTA from '../../../components/AffiliateCTA.astro';` at the
top of the file first.

### A new product

Create a folder: `src/content/products/product-slug/index.md`, plus an
image next to it.

```yaml
---
name: "Product name"
brand: "Brand"             # optional
image: "./cover.jpg"
category: "Audio"
priceApprox: "~₹2,499"      # optional — approximate on purpose, prices drift
affiliateLink: "https://www.amazon.in/..."
rating: 8                  # optional, out of 10
pros: ["Thing it does well"]
cons: ["Thing it doesn't"]
featured: false             # true = shows in homepage "Gear I recommend"
---

A short paragraph for the product's own detail page.
```

This is the **only** place the affiliate link and price live — every blog
post, card, and button pulls from here, so updating a link means editing one
file.

### A new video

Create a file: `src/content/videos/your-slug.yaml`

```yaml
title: "Video title"
youtubeId: "VIDEO_ID"       # the part after watch?v= in the URL
pubDate: 2026-03-01
description: "Optional one-liner."
featured: false              # true = shows in homepage "Best works"
```

The homepage always shows whichever video has the most recent `pubDate` in
its own "Latest video" section, regardless of `featured`.

## Design tokens

Colors in `src/styles/global.css` (`:root`) were sampled directly from
`Logo.png` / `Banner.jpg` / `Profile_6.jpg`, not eyeballed — if you want to
adjust the palette, start there. Fonts are Archivo (headings) and IBM Plex
Sans (body), self-hosted via `@fontsource`, so there are no external font
requests.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In the repo's **Settings → Pages**, set the source to **GitHub Actions**
   (the workflow in `.github/workflows/deploy.yml` handles the rest on every
   push to `main`).
3. Make sure `astro.config.mjs` → `site` matches your GitHub username, and
   `base` matches your repo name exactly (see the comments in that file).

### Once you buy a domain

1. Remove the `base` line from `astro.config.mjs` and update `site` to your
   domain (e.g. `https://4t7k.com`).
2. Add a file `public/CNAME` containing just your domain name, no protocol.
3. Point your domain's DNS at GitHub Pages (GitHub's docs for "custom domain"
   cover the exact records).

## Project structure

```
src/
  content.config.ts      # schemas for blog / products / videos
  content/
    blog/                 # one folder per post
    products/              # one folder per product
    videos/                 # one yaml file per video
  components/              # Header, Footer, Hero, cards, AffiliateCTA, etc.
  layouts/BaseLayout.astro
  pages/                    # routes: /, /blog, /products, /videos, /about
  styles/global.css         # design tokens + base styles
```
