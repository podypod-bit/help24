// Help24 alert server — sends emergency alerts to family through a LINE Official Account.
// No dependencies: Node 18+ only.  Start with:  node server.js
//
// Environment:
//   LINE_CHANNEL_ACCESS_TOKEN  Messaging API channel access token (long-lived)
//   LINE_CHANNEL_SECRET        Channel secret (verifies webhook signatures)
//   PUBLIC_URL                 https address of this server, e.g. https://help24.example.com
//   PORT                       default 8080
//   DATA_DIR                   default ./data

const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN || "";
const SECRET = process.env.LINE_CHANNEL_SECRET || "";
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
const PORT = Number(process.env.PORT || 8080);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const IMG_DIR = path.join(DATA_DIR, "img");
const DB_FILE = path.join(DATA_DIR, "links.json");
fs.mkdirSync(IMG_DIR, { recursive: true });

// db = { codes: { "123456": { secretHash, users: ["Uxxxx", ...] } } }
let db = { codes: {} };
try { db = JSON.parse(fs.readFileSync(DB_FILE, "utf8")); } catch {}
const save = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");

const lastAlert = new Map(); // code -> timestamp, simple rate limit
const MIN_GAP_MS = 20_000;

async function line(pathname, body) {
  const res = await fetch("https://api.line.me/v2/bot" + pathname, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + TOKEN },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`LINE ${pathname} ${res.status} ${await res.text()}`);
}
const reply = (token, text) => line("/message/reply", { replyToken: token, messages: [{ type: "text", text }] });

function readBody(req, limit = 8 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on("data", (c) => { size += c.length; if (size > limit) { reject(new Error("too large")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}
function send(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
  res.end(JSON.stringify(obj));
}

async function handleWebhook(req, res) {
  const raw = await readBody(req, 1024 * 1024);
  const sig = crypto.createHmac("sha256", SECRET).update(raw).digest("base64");
  if (!SECRET || sig !== req.headers["x-line-signature"]) return send(res, 401, { error: "bad signature" });
  send(res, 200, { ok: true });
  const { events = [] } = JSON.parse(raw.toString("utf8"));
  for (const ev of events) {
    const user = ev.source && ev.source.userId;
    try {
      if (ev.type === "follow") {
        await reply(ev.replyToken, "สวัสดีครับ นี่คือ Help24 พิมพ์รหัส 6 หลักจากแอป Help24 ของคนที่คุณดูแล เพื่อรับแจ้งเหตุฉุกเฉิน\n\nHi, this is Help24. Send the 6-digit code from your family member's Help24 app to receive their emergency alerts.");
      } else if (ev.type === "message" && ev.message.type === "text" && user) {
        const text = ev.message.text.trim();
        if (/^\d{6}$/.test(text)) {
          const entry = db.codes[text];
          if (!entry || !entry.secretHash) {
            await reply(ev.replyToken, "ไม่พบรหัสนี้ ให้เจ้าของแอปเปิดแท็บ ผู้ติดต่อ ใน Help24 แล้วตรวจรหัสอีกครั้ง\n\nCode not found. Ask them to check the code in Help24 › Contacts.");
          } else {
            if (!entry.users.includes(user)) entry.users.push(user);
            save();
            await reply(ev.replyToken, "เชื่อมต่อสำเร็จ ✅ เมื่อเกิดเหตุ คุณจะได้รับข้อความ พิกัด และรูปถ่ายทาง LINE นี้ทันที\nพิมพ์ \"หยุด\" เพื่อยกเลิก\n\nLinked ✅ You'll get their alerts, location and photos here. Send \"stop\" to unsubscribe.");
          }
        } else if (/^(หยุด|stop)$/i.test(text)) {
          for (const c of Object.values(db.codes)) c.users = c.users.filter((u) => u !== user);
          save();
          await reply(ev.replyToken, "ยกเลิกการรับแจ้งเหตุแล้ว / Unsubscribed.");
        }
      }
    } catch (e) { console.error(e.message); }
  }
}

async function handleRegister(req, res) {
  const { code, secret } = JSON.parse((await readBody(req, 4096)).toString("utf8"));
  if (!/^\d{6}$/.test(code || "") || !secret) return send(res, 400, { error: "code and secret required" });
  const entry = db.codes[code];
  if (entry && entry.secretHash && entry.secretHash !== sha(secret)) return send(res, 409, { error: "code taken" });
  db.codes[code] = { secretHash: sha(secret), users: entry ? entry.users : [] };
  save();
  send(res, 200, { ok: true, count: db.codes[code].users.length });
}

async function handleAlert(req, res) {
  const { code, secret, text, lat, lng, photo } = JSON.parse((await readBody(req)).toString("utf8"));
  const entry = db.codes[code];
  if (!entry || entry.secretHash !== sha(secret)) return send(res, 403, { error: "not registered" });
  if (Date.now() - (lastAlert.get(code) || 0) < MIN_GAP_MS) return send(res, 429, { error: "too soon" });
  if (!entry.users.length) return send(res, 200, { sent: 0 });

  const messages = [{ type: "text", text: String(text || "🚨 Help24").slice(0, 4900) }];
  if (typeof lat === "number" && typeof lng === "number") {
    messages.push({ type: "location", title: "ตำแหน่งแจ้งเหตุ / Alert location", address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`, latitude: lat, longitude: lng });
  }
  if (photo && PUBLIC_URL) {
    const id = crypto.randomBytes(16).toString("hex");
    fs.writeFileSync(path.join(IMG_DIR, id + ".jpg"), Buffer.from(photo, "base64"));
    const url = `${PUBLIC_URL}/img/${id}.jpg`;
    messages.push({ type: "image", originalContentUrl: url, previewImageUrl: url });
  }
  try {
    await line("/message/multicast", { to: entry.users.slice(0, 500), messages: messages.slice(0, 5) });
    lastAlert.set(code, Date.now());
    send(res, 200, { sent: entry.users.length });
  } catch (e) {
    console.error(e.message);
    send(res, 502, { error: "LINE push failed" });
  }
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (req.method === "OPTIONS") { res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET,POST" }); return res.end(); }
    if (req.method === "POST" && url.pathname === "/webhook") return await handleWebhook(req, res);
    if (req.method === "POST" && url.pathname === "/register") return await handleRegister(req, res);
    if (req.method === "POST" && url.pathname === "/alert") return await handleAlert(req, res);
    let m;
    if (req.method === "GET" && (m = url.pathname.match(/^\/linked\/(\d{6})$/))) return send(res, 200, { count: db.codes[m[1]]?.users.length ?? 0 });
    if (req.method === "GET" && (m = url.pathname.match(/^\/img\/([a-f0-9]{32})\.jpg$/))) {
      const f = path.join(IMG_DIR, m[1] + ".jpg");
      if (!fs.existsSync(f)) return send(res, 404, { error: "not found" });
      res.writeHead(200, { "Content-Type": "image/jpeg" });
      return fs.createReadStream(f).pipe(res);
    }
    if (url.pathname === "/health") return send(res, 200, { ok: true });
    send(res, 404, { error: "not found" });
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 400, { error: "bad request" });
  }
}).listen(PORT, () => console.log(`Help24 alert server on :${PORT}`));
