// Help24 Worker: serves the web app (static assets in /public) and the /api/* routes.
import { handleAsk } from "./ask.js";
import { alert, image, lineWebhook, linked, register } from "./line.js";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET,POST,OPTIONS" };
const withCors = (res) => { const r = new Response(res.body, res); for (const [k, v] of Object.entries(CORS)) r.headers.set(k, v); return r; };
const notFound = () => new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "Content-Type": "application/json" } });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method;

    if (pathname.startsWith("/api/")) {
      if (method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
      let m;
      if (pathname === "/api/health") return Response.json({ ok: true, ai: !!env.ANTHROPIC_API_KEY, line: !!env.LINE_CHANNEL_ACCESS_TOKEN });
      if (pathname === "/api/ask" && method === "POST") {
        if (env.AI_LIMIT) {
          const ip = request.headers.get("cf-connecting-ip") || "anon";
          const { success } = await env.AI_LIMIT.limit({ key: "ask:" + ip });
          if (!success) return Response.json({ error: "rate_limited" }, { status: 429 });
        }
        return handleAsk(request, env);
      }
      if (pathname === "/api/line/webhook" && method === "POST") return lineWebhook(request, env, ctx);
      if (pathname === "/api/register" && method === "POST") return withCors(await register(request, env));
      if (pathname === "/api/alert" && method === "POST") return withCors(await alert(request, env));
      if ((m = pathname.match(/^\/api\/linked\/(\d{6})$/)) && method === "GET") return withCors(await linked(m[1], env));
      if ((m = pathname.match(/^\/api\/img\/([a-f0-9]{32})\.jpg$/)) && method === "GET") return image(m[1], env);
      return notFound();
    }
    return env.ASSETS.fetch(request);
  },
};
