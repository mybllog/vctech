// Step 1 of the dashboard's GitHub login: send the writer to GitHub to approve access.
// Needs GITHUB_CLIENT_ID (and GITHUB_CLIENT_SECRET for step 2) set in Vercel.
import type { APIRoute } from "astro";

export const prerender = false;

// Use the public address from astro.config.mjs (`site`). On Vercel the request itself
// reports an internal host (localhost), which GitHub would reject as a callback URL.
const SITE_ORIGIN = new URL(import.meta.env.SITE).origin;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response("GITHUB_CLIENT_ID is not set in the Vercel project settings.", { status: 500 });
  }

  const state = crypto.randomUUID();
  cookies.set("decap_oauth_state", state, {
    httpOnly: true, secure: true, sameSite: "lax", path: "/api", maxAge: 600,
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${SITE_ORIGIN}/api/callback`,
    scope: url.searchParams.get("scope") || "repo,user",
    state,
  });
  return redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
};
