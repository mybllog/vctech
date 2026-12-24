import { getCollection, type CollectionEntry } from "astro:content";
import { CATEGORIES, TAXONOMY, type Category } from "./categories";
export { CATEGORIES, TAXONOMY, type Category };

export const SITE = {
  name: "VC Tech",
  tagline: "Movies. Gaming. Technology.",
  description: "Entertainment and gaming media for a global audience.",
  positioning:
    "The destination for movie lovers, gamers and entertainment enthusiasts who want news, reviews, releases, guides and industry updates.",
};

export type Post = CollectionEntry<"posts">;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** "Gaming / Game reviews" → { category: "Gaming", sub: "Game reviews" } */
export function sectionOf(p: Post) {
  const [category, sub] = p.data.section.split(" / ") as [Category, string];
  return { category, sub };
}
export const catOf = (p: Post) => sectionOf(p).category;
export const subOf = (p: Post) => sectionOf(p).sub;

export const catUrl = (c: string) => `/category/${slugify(c)}/`;
export const subUrl = (c: string, s: string) => `/category/${slugify(c)}/${slugify(s)}/`;

export const CAT_ICON: Record<Category, string> = {
  "Movies & TV": "fa-film",
  Gaming: "fa-gamepad",
  "Anime & Animation": "fa-dragon",
  "Entertainment Tech": "fa-vr-cardboard",
};

const SUB_ICON: Record<string, string> = {
  Reviews: "fa-star",
  "Game reviews": "fa-star",
  Trailers: "fa-clapperboard",
  "Upcoming releases": "fa-calendar-days",
  "Streaming platforms": "fa-tv",
  "PC gaming": "fa-desktop",
  "Mobile games": "fa-mobile-screen",
  "Manga adaptations": "fa-book-open",
  Recommendations: "fa-thumbs-up",
  "Gaming hardware": "fa-microchip",
  "VR and AR": "fa-vr-cardboard",
  "Streaming technology": "fa-tower-broadcast",
  "Gaming accessories": "fa-headset",
  "AI in entertainment": "fa-robot",
};

export const iconFor = (p: Post) => SUB_ICON[subOf(p)] ?? CAT_ICON[catOf(p)] ?? "fa-bolt";

const GRADIENTS = [
  "linear-gradient(160deg,#f6c66a,#5b8c5a 55%,#1f3b2c)",
  "linear-gradient(135deg,#f5f5f5,#d9e021 45%,#222 46%,#111)",
  "linear-gradient(135deg,#0f3d2e,#2e7d4f 50%,#a6e05a)",
  "linear-gradient(135deg,#ff2e93,#7b2ff7 55%,#00c6ff)",
  "linear-gradient(135deg,#3b1f0e,#d2691e 60%,#ffb347)",
  "linear-gradient(135deg,#1a1033,#4b2c83 55%,#c9a227)",
  "linear-gradient(135deg,#000428,#004e92 60%,#e0e0e0)",
  "linear-gradient(135deg,#ff512f,#dd2476)",
  "linear-gradient(135deg,#11998e,#38ef7d)",
  "linear-gradient(135deg,#141e30,#243b55 60%,#7ac943)",
  "linear-gradient(135deg,#fc466b,#3f5efb)",
  "linear-gradient(135deg,#ffcb05,#e3350d)",
];

/** A stable gradient for posts without a cover image. */
export function gradientFor(seed: string) {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
  return GRADIENTS[(h >>> 0) % GRADIENTS.length];
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const fmtDateTime = (d: Date) =>
  d.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
  });

/** All published posts, newest first (drafts are shown only on your computer). */
export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection("posts", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (p: Post) => `/posts/${p.id}/`;
