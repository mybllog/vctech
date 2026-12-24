// Step 2 of the dashboard's GitHub login: GitHub sends the writer back here with a code,
// we swap it for an access token and hand that to the dashboard window that opened the popup.
import type { APIRoute } from "astro";

export const prerender = false;

// Public address from astro.config.mjs (`site`) — see auth.ts for why we don't use the request URL.
const SITE_ORIGIN = new URL(import.meta.env.SITE).origin;

function reply(origin: string, status: "success" | "error", content: object) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  // The dashboard says "authorizing:github"; we answer only to our own site's window.
  const html = `<!doctype html><html><body><p>${status === "success" ? "Logged in — you can close this window." : "Login failed."}</p>
<script>
(function () {
  var origin = ${JSON.stringify(origin)};
  var message = ${JSON.stringify(message)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(message, origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  if (window.opener) window.opener.postMessage("authorizing:github", origin);
})();
</script></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export const GET: APIRoute = async ({ url, cookies }) => {
  const origin = SITE_ORIGIN;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const expected = cookies.get("decap_oauth_state")?.value;
  cookies.delete("decap_oauth_state", { path: "/api" });

  if (!code) return reply(origin, "error", { message: url.searchParams.get("error_description") || "No code from GitHub." });
  if (!state || state !== expected) return reply(origin, "error", { message: "Login expired or was tampered with. Please try again." });

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return reply(origin, "error", { message: "GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET are not set in Vercel." });
  }

  try {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${SITE_ORIGIN}/api/callback`,
      }),
    });
    const data = await res.json();
    if (!data.access_token) {
      return reply(origin, "error", { message: data.error_description || "GitHub did not return a token." });
    }
    return reply(origin, "success", { token: data.access_token, provider: "github" });
  } catch {
    return reply(origin, "error", { message: "Could not reach GitHub. Please try again." });
  }
};
