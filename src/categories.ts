// VC Tech content structure: 4 main categories, each with its subcategories.
// A post picks one "section" written as "Category / Subcategory".
export const TAXONOMY = {
  "Movies & TV": ["Movie news", "Reviews", "Trailers", "Upcoming releases", "Streaming platforms"],
  Gaming: ["PlayStation and Xbox", "PC gaming", "Mobile games", "Gaming news", "Game reviews"],
  "Anime & Animation": ["Anime releases", "Anime news", "Reviews", "Manga adaptations", "Recommendations"],
  "Entertainment Tech": ["Gaming hardware", "VR and AR", "Streaming technology", "Gaming accessories", "AI in entertainment"],
} as const;

export type Category = keyof typeof TAXONOMY;
export const CATEGORIES = Object.keys(TAXONOMY) as Category[];

export const SECTIONS = CATEGORIES.flatMap((c) => TAXONOMY[c].map((s) => `${c} / ${s}`)) as [string, ...string[]];
