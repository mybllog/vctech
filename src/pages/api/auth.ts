// Step 1 of the dashboard's GitHub login: send the writer to GitHub to approve access.
// Needs GITHUB_CLIENT_ID (and GITHUB_CLIENT_SECRET for step 2) set in Vercel.
import type { APIRoute } from "astro";

export const prerender = false;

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
    redirect_uri: new URL("/api/callback", url.origin).toString(),
    scope: url.searchParams.get("scope") || "repo,user",
    state,
  });
  return redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
};
