import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

// On your computer, make /admin and /admin/ open the writing dashboard
// (hosts like Netlify already do this for the live site).
const adminRedirect = {
  name: "admin-redirect",
  hooks: {
    "astro:server:setup": ({ server }) => {
      server.middlewares.use((req, res, next) => {
        if (req.url === "/admin" || req.url === "/admin/") {
          res.writeHead(302, { Location: "/admin/index.html" });
          res.end();
          return;
        }
        next();
      });
    },
  },
};

// After you deploy, put your real address here (used for links/SEO).
export default defineConfig({
  site: "https://vctech-seven.vercel.app",
  devToolbar: { enabled: false },
  integrations: [adminRedirect],
  // Pages stay static; only /api/auth and /api/callback (dashboard login) run on Vercel.
  adapter: vercel(),
});
