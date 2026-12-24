# VC Tech

**Movies. Gaming. Technology.** Entertainment and gaming media for a global audience.

Built with [Astro](https://astro.build), with a writing dashboard
([Decap CMS](https://decapcms.org)) at `/admin`.

## Writing on your computer

```
npm run write
```

Then open:

- **Dashboard:** http://localhost:4321/admin/index.html → click **Login** (no password locally)
- **Site:** http://localhost:4321/

In the dashboard click **New Post**, fill it in, and press **Publish → Publish now**.
The post is saved as a file in `src/content/posts/` and shows up on the site straight away.
Uploaded images go to `public/images/uploads/`.

Stop with `Ctrl + C`.

## Where a post appears

| Toggle in the dashboard          | Where it shows                                |
| -------------------------------- | --------------------------------------------- |
| Show in homepage hero slider     | Big banner at the top (newest 4)              |
| Show in Trending News            | Panel on the right of the banner              |
| Show in Top Picks of the Week    | Cards row (add a Score + Platforms)           |
| Editor's Choice                  | Big card beside Latest News (newest one)      |
| Draft                            | Hidden from the live site (visible locally)   |

Every post also appears in **Latest News**, its category and subcategory pages, and search.

## Sections

Each post picks one **Section** (category → subcategory). The list lives in `src/categories.ts`;
if you change it, update the matching `Section` options in `public/admin/config.yml` too.

- **Movies & TV:** Movie news, Reviews, Trailers, Upcoming releases, Streaming platforms
- **Gaming:** PlayStation and Xbox, PC gaming, Mobile games, Gaming news, Game reviews
- **Anime & Animation:** Anime releases, Anime news, Reviews, Manga adaptations, Recommendations
- **Entertainment Tech:** Gaming hardware, VR and AR, Streaming technology, Gaming accessories, AI in entertainment

A post without a cover image gets a generated colour cover.

## Online (Vercel)

The site is live at https://vctech-seven.vercel.app and redeploys on every push to `main`.
Write online at **https://vctech-seven.vercel.app/admin** and log in with GitHub.

The dashboard's GitHub login runs through the site's own routes (`src/pages/api/auth.ts`
and `src/pages/api/callback.ts`). They need a GitHub OAuth app:

1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://vctech-seven.vercel.app`
   - Authorization callback URL: `https://vctech-seven.vercel.app/api/callback`
2. Copy the **Client ID** and generate a **Client secret**.
3. Vercel → your project → **Settings → Environment Variables**, add
   `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (Production).
4. Redeploy (Deployments → ⋯ → Redeploy).

If the site address changes, update it in `astro.config.mjs` (`site`), in
`public/admin/config.yml` (`base_url`, `site_url`) and in the OAuth app.

## Commands

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run write`   | Site + dashboard for writing locally           |
| `npm run dev`     | Site only                                      |
| `npm run build`   | Build the final site into `dist/`              |
| `npm run preview` | Preview the built site                         |

The original single-page design is kept in `_design/`.
