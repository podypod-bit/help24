// POST /api/ask — AI assistant (Anthropic API). The key is a Worker secret.
// The API key stays on the server; the browser never sees it.

const HOTLINES = `191 = ตำรวจ (เหตุด่วนเหตุร้าย) (Police emergency)
1669 = เจ็บป่วยฉุกเฉิน (สพฉ.) ฟรี 24 ชม. (Emergency medical service, free 24h)
1554 = หน่วยแพทย์กู้ชีวิต วชิรพยาบาล (กทม.) (Vajira rescue unit (Bangkok))
1193 = ตำรวจทางหลวง (Highway police)
1586 = กรมทางหลวง (Department of Highways)
1543 = การทางพิเศษ (ทางด่วน) (Expressway authority)
199 = ดับเพลิงและกู้ภัย (Fire and rescue)
1192 = ศูนย์ปราบปรามการโจรกรรมรถ (Vehicle theft centre)
1362 = กรมอุทยานฯ (สัตว์ป่า) (Dept. of National Parks (wildlife))
1784 = กรมป้องกันและบรรเทาสาธารณภัย (Disaster Prevention & Mitigation)
1182 = กรมอุตุนิยมวิทยา (Thai Meteorological Dept.)
1441 = AOC อายัดบัญชีคนร้าย 24 ชม. (AOC – freeze scam accounts, 24h)
1212 = ศูนย์รับเรื่องร้องเรียนออนไลน์ (Online complaints centre)
1155 = ตำรวจท่องเที่ยว (Tourist police)
1300 = ศูนย์ช่วยเหลือสังคม 24 ชม. (Social assistance centre, 24h)
1323 = สายด่วนสุขภาพจิต 24 ชม. (Mental health hotline, 24h)
1130 = การไฟฟ้านครหลวง (กทม. นนทบุรี สมุทรปราการ) (MEA (Bangkok area))
1129 = การไฟฟ้าส่วนภูมิภาค (ต่างจังหวัด) (PEA (provinces))
1125 = การประปานครหลวง (MWA (Bangkok water))
1662 = การประปาส่วนภูมิภาค (PWA (provincial water))
1672 = ททท. ข้อมูลท่องเที่ยว (TAT tourist info)
1367 = ศูนย์พิษวิทยา รามาธิบดี 24 ชม. (Ramathibodi Poison Center, 24h)
1199 = ตำรวจน้ำ (Marine police)
1465 = ศูนย์ความปลอดภัยทางทะเล (Maritime safety centre)`;

function systemPrompt(lang) {
  return `You are the Help24 emergency assistant for people in Thailand. Reply in ${lang === "en" ? "English" : "Thai (short, plain Thai)"}.
Rules:
1) If there is any threat to life, the first line tells them to call the right number now (191 police, 1669 medical, 199 fire/rescue).
2) Give short numbered steps, then what NOT to do, then what to tell the operator.
3) Only use phone numbers from this list. Never invent numbers or websites (thaipoliceonline.go.th is allowed):
${HOTLINES}
4) Keep it under 180 words. Plain text with numbers, no markdown headings.
5) You cannot call or send messages for them; point to the app's Alert tab to notify contacts.
6) Only help with emergencies, safety and getting help in Thailand. Politely decline anything else.`;
}

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export async function handleAsk(request, env) {
  const key = env.ANTHROPIC_API_KEY;
  if (!key) return json(503, { error: "not_configured" });

  let body;
  try { body = await request.json(); } catch { return json(400, { error: "bad_json" }); }
  const lang = body.lang === "en" ? "en" : "th";
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return json(400, { error: "bad_messages" });
  while (messages.length && messages[0].role !== "user") messages.shift();

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: env.AI_MODEL || "claude-haiku-5-5", max_tokens: 700, system: systemPrompt(lang), messages }),
  });
  if (res.status === 429) return json(429, { error: "rate_limited" });
  if (!res.ok) return json(502, { error: "upstream", status: res.status });
  const data = await res.json();
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  return json(200, { text });
}
