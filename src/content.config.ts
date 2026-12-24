import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SECTIONS } from "./categories";

// The CMS may save an empty field as "" or null — treat those as "not set".
const blank = (v: unknown) => (v === "" || v === null ? undefined : v);

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    section: z.enum(SECTIONS), // "Category / Subcategory", e.g. "Gaming / Game reviews"
    author: z.string().default("VC Tech Staff"),
    date: z.coerce.date(),
    cover: z.preprocess(blank, z.string().optional()),

    // Where the post shows up on the homepage
    hero: z.boolean().default(false),
    trending: z.boolean().default(false),
    topPick: z.boolean().default(false),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),

    // Optional hero headline (3 lines). Falls back to the title.
    heroTop: z.preprocess(blank, z.string().optional()),
    heroMain: z.preprocess(blank, z.string().optional()),
    heroTagline: z.preprocess(blank, z.string().optional()),

    // For reviews / top picks
    score: z.preprocess(blank, z.coerce.number().min(0).max(10).optional()),
    platforms: z.preprocess(blank, z.string().optional()),
  }),
});

export const collections = { posts };
