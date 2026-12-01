// Automatic LINE alerts through a LINE Official Account (Messaging API).
// Storage: KV binding DATA
//   code:<6 digits>  -> { secretHash, users: [LINE userId, ...] }
//   img:<id>         -> photo bytes (kept 7 days)

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

async function sha256Hex(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(s)));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function hmacBase64(secret, body) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, body);
  return btoa(String.fromCharCode(...new Uint8Array(sig)));
}
function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const getCode = async (env, code) => (await env.DATA.get("code:" + code, "json")) || null;
const putCode = (env, code, v) => env.DATA.put("code:" + code, JSON.stringify(v));

async function lineApi(env, path, body) {
  const res = await fetch("https://api.line.me/v2/bot" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + env.LINE_CHANNEL_ACCESS_TOKEN },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`LINE ${path} ${res.status} ${await res.text()}`);
}
const reply = (env, token, text) => lineApi(env, "/message/reply", { replyToken: token, messages: [{ type: "text", text }] });

const T = {
  welcome: "สวัสดีครับ นี่คือ Help24 พิมพ์รหัส 6 หลักจากแอป Help24 ของคนที่คุณดูแล เพื่อรับแจ้งเหตุฉุกเฉิน\n\nHi, this is Help24. Send the 6-digit code from your family member's Help24 app to receive their emergency alerts.",
  notFound: "ไม่พบรหัสนี้ ให้เจ้าของแอปเปิดแท็บ ผู้ติดต่อ ใน Help24 แล้วตรวจรหัสอีกครั้ง\n\nCode not found. Ask them to check the code in Help24 › Contacts.",
  linked: "เชื่อมต่อสำเร็จ ✅ เมื่อเกิดเหตุ คุณจะได้รับข้อความ พิกัด และรูปถ่ายทาง LINE นี้ทันที\nพิมพ์ \"หยุด\" เพื่อยกเลิก\n\nLinked ✅ You'll get their alerts, location and photos here. Send \"stop\" to unsubscribe.",
  stopped: "ยกเลิกการรับแจ้งเหตุแล้ว / Unsubscribed.",
};

/** POST /api/line/webhook — set this URL as the Webhook URL in LINE Developers */
export async function lineWebhook(request, env, ctx) {
  if (!env.LINE_CHANNEL_SECRET || !env.LINE_CHANNEL_ACCESS_TOKEN) return json(503, { error: "not_configured" });
  const raw = await request.arrayBuffer();
  const sig = await hmacBase64(env.LINE_CHANNEL_SECRET, raw);
  if (!timingSafeEqual(sig, request.headers.get("x-line-signature") || "")) return json(401, { error: "bad_signature" });
  const { events = [] } = JSON.parse(new TextDecoder().decode(raw));

  ctx.waitUntil((async () => {
    for (const ev of events) {
      const user = ev.source && ev.source.userId;
      try {
        if (ev.type === "follow") {
          await reply(env, ev.replyToken, T.welcome);
        } else if (ev.type === "message" && ev.message.type === "text" && user) {
          const text = ev.message.text.trim();
          if (/^\d{6}$/.test(text)) {
            const entry = await getCode(env, text);
            if (!entry || !entry.secretHash) { await reply(env, ev.replyToken, T.notFound); continue; }
            if (!entry.users.includes(user)) entry.users.push(user);
            await putCode(env, text, entry);
            await env.DATA.put("user:" + user, JSON.stringify([...(await env.DATA.get("user:" + user, "json") || []).filter((c) => c !== text), text]));
            await reply(env, ev.replyToken, T.linked);
          } else if (/^(หยุด|stop)$/i.test(text)) {
            const codes = (await env.DATA.get("user:" + user, "json")) || [];
            for (const c of codes) {
              const entry = await getCode(env, c);
              if (entry) { entry.users = entry.users.filter((u) => u !== user); await putCode(env, c, entry); }
            }
            await env.DATA.delete("user:" + user);
            await reply(env, ev.replyToken, T.stopped);
          }
        }
      } catch (e) { console.error(String(e)); }
    }
  })());
  return json(200, { ok: true });
}

/** POST /api/register {code, secret} — the app claims its 6-digit code; returns linked count */
export async function register(request, env) {
  let b; try { b = await request.json(); } catch { return json(400, { error: "bad_json" }); }
  const { code, secret } = b || {};
  if (!/^\d{6}$/.test(code || "") || typeof secret !== "string" || secret.length < 16) return json(400, { error: "bad_request" });
  const hash = await sha256Hex(secret);
  const entry = await getCode(env, code);
  if (entry && entry.secretHash && !timingSafeEqual(entry.secretHash, hash)) return json(409, { error: "code_taken" });
  const next = { secretHash: hash, users: entry ? entry.users : [] };
  if (!entry) await putCode(env, code, next);
  return json(200, { ok: true, count: next.users.length });
}

/** GET /api/linked/:code */
export async function linked(code, env) {
  const entry = await getCode(env, code);
  return json(200, { count: entry ? entry.users.length : 0 });
}

/** POST /api/alert {code, secret, text, lat, lng, photo(base64 jpeg)} */
export async function alert(request, env) {
  if (!env.LINE_CHANNEL_ACCESS_TOKEN) return json(503, { error: "not_configured" });
  let b; try { b = await request.json(); } catch { return json(400, { error: "bad_json" }); }
  const { code, secret, text, lat, lng, photo } = b || {};
  const entry = /^\d{6}$/.test(code || "") ? await getCode(env, code) : null;
  if (!entry || !timingSafeEqual(entry.secretHash, await sha256Hex(secret))) return json(403, { error: "not_registered" });
  if (env.ALERT_LIMIT) {
    const { success } = await env.ALERT_LIMIT.limit({ key: "alert:" + code });
    if (!success) return json(429, { error: "too_soon" });
  }
  if (!entry.users.length) return json(200, { sent: 0 });

  const messages = [{ type: "text", text: String(text || "🚨 Help24").slice(0, 4900) }];
  if (typeof lat === "number" && typeof lng === "number") {
    messages.push({ type: "location", title: "ตำแหน่งแจ้งเหตุ / Alert location", address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`, latitude: lat, longitude: lng });
  }
  if (typeof photo === "string" && photo.length < 7_000_000) {
    const id = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const bytes = Uint8Array.from(atob(photo), (c) => c.charCodeAt(0));
    await env.DATA.put("img:" + id, bytes, { expirationTtl: 7 * 24 * 3600 });
    const url = `${new URL(request.url).origin}/api/img/${id}.jpg`;
    messages.push({ type: "image", originalContentUrl: url, previewImageUrl: url });
  }
  try {
    await lineApi(env, "/message/multicast", { to: entry.users.slice(0, 500), messages: messages.slice(0, 5) });
    return json(200, { sent: entry.users.length });
  } catch (e) {
    console.error(String(e));
    return json(502, { error: "line_failed" });
  }
}

/** GET /api/img/:id.jpg — photos for LINE image messages */
export async function image(id, env) {
  const data = await env.DATA.get("img:" + id, "arrayBuffer");
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(data, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=604800" } });
}
