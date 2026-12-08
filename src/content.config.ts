import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ---------------------------------------------------------------------------
// Products — one file per product you've reviewed. This is the single
// source of truth for name, image, price, and your Amazon affiliate link.
// Blog posts reference a product by its filename (the "slug"), so you only
// ever update the link/price in ONE place.
// ---------------------------------------------------------------------------
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      brand: z.string().optional(),
      image: image(),
      category: z.string(),
      // Keep this approximate — exact prices drift and you don't want to
      // have to edit every post every time Amazon changes a price.
      priceApprox: z.string().optional(),
      affiliateLink: z.string().url(),
      rating: z.number().min(0).max(10).optional(),
      pros: z.array(z.string()).default([]),
      cons: z.array(z.string()).default([]),
      // Show this product in the homepage "spotlight" section.
      featured: z.boolean().default(false),
    }),
});

// ---------------------------------------------------------------------------
// Blog — your written reviews / articles. `relatedProducts` links a post to
// one or more entries in the products collection above.
// ---------------------------------------------------------------------------
const blog = defineCollection({
  // .mdx is supported too, for the rare post where you want to drop an
  // <AffiliateCTA /> mid-paragraph instead of letting the page auto-place it.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      coverImage: image(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      // Show this post in the homepage "best works" section.
      featured: z.boolean().default(false),
      // Hide from all listing pages and the build's sitemap until you're ready.
      draft: z.boolean().default(false),
      relatedProducts: z.array(reference('products')).default([]),
    }),
});

// ---------------------------------------------------------------------------
// Videos — lightweight entries for YouTube uploads. No long-form body text;
// just enough to embed the video and show it in listings.
// ---------------------------------------------------------------------------
const videos = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    youtubeId: z.string(),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { products, blog, videos };
