# Help24 — ช่วยเหลือฉุกเฉิน 24 ชม. (เว็บแอป บน Cloudflare Workers)

เว็บแอปแจ้งเหตุฉุกเฉินสองภาษา ใช้บนมือถือได้ทันที และติดตั้งเป็นไอคอนบนหน้าจอหลักได้ (PWA)

- โทรด่วน 191 / 1669 / 199 · ปุ่มใหญ่ "มีคนร้าย" + 7 เหตุการณ์ · นับถอยหลัง 3 วินาทีกันกดพลาด
- ส่งพิกัด GPS จริง + รูปถ่าย + ข้อมูลสุขภาพ ถึงครอบครัวทาง LINE / SMS / แอปอื่น
- หาหน่วยงานใกล้ตัว 12 ประเภท ผ่าน Google Maps · คู่มือรับมือ 16 หมวด
- ใช้ได้แม้ไม่มีเน็ต (คู่มือ สายด่วน ผู้ติดต่อ) · ข้อมูลผู้ใช้เก็บในเครื่องเท่านั้น
- ผู้ช่วย AI (ไม่บังคับ) และส่ง LINE อัตโนมัติผ่าน LINE OA (ไม่บังคับ)

## โครงสร้าง

```
public/            หน้าเว็บ (index.html, manifest, service worker, ไอคอน, _headers)
src/index.js       Worker: เสิร์ฟหน้าเว็บ + เส้นทาง /api/*
src/ask.js         /api/ask      ผู้ช่วย AI (Anthropic API)
src/line.js        /api/line/webhook, /api/register, /api/alert, /api/linked/:code, /api/img/:id
wrangler.jsonc     ตั้งค่า Worker, KV (DATA), rate limit
```

## Deploy ขึ้น Cloudflare ผ่าน GitHub (แนะนำ)

1. push โปรเจกต์นี้ขึ้น GitHub
2. เข้า Cloudflare Dashboard › **Workers & Pages** › **Create** › **Import a repository** › เลือก repo นี้
3. ค่า build ใช้ค่าเริ่มต้นได้เลย (Deploy command: `npx wrangler deploy`) กด **Deploy**
   - ใช้ KV namespace `help24-data` ที่สร้างไว้แล้วในบัญชี (ถ้า deploy เข้าบัญชีอื่น ให้ลบ `id` ใน `wrangler.jsonc` แล้ว Cloudflare จะสร้างใหม่ให้)
   - ได้ลิงก์ `https://help24.<ชื่อบัญชี>.workers.dev`
4. หลังจากนี้ ทุกครั้งที่ push ขึ้น branch หลัก Cloudflare จะ deploy ใหม่ให้เอง และ pull request จะได้ลิงก์ preview

ใช้โดเมนของบริษัท: Worker › Settings › **Domains & Routes** › Add › Custom domain (โดเมนต้องอยู่ใน Cloudflare)

### Deploy จากเครื่องตัวเอง (ทางเลือก)

```bash
npm install
npx wrangler login
npm run deploy
```

ทดสอบบนเครื่อง: `cp .dev.vars.example .dev.vars` แล้ว `npm run dev` → http://localhost:8787

## เปิดผู้ช่วย AI (ไม่บังคับ)

Worker › Settings › **Variables and Secrets** › Add › Secret
- `ANTHROPIC_API_KEY` = API key จาก console.anthropic.com

ไม่ตั้งก็ได้ แท็บ "ถาม AI" จะแจ้งว่ายังไม่เปิดใช้งาน ส่วนอื่นใช้ได้ปกติ
จำกัด 10 คำถามต่อนาทีต่อผู้ใช้ เปลี่ยนรุ่นได้ที่ `vars.AI_MODEL` ใน `wrangler.jsonc`

## เปิดส่ง LINE อัตโนมัติ (ไม่บังคับ)

1. สร้าง LINE Official Account และเปิด Messaging API ที่ developers.line.biz
2. ตั้ง Secret ใน Worker: `LINE_CHANNEL_ACCESS_TOKEN`, `LINE_CHANNEL_SECRET`
3. LINE Developers › Messaging API › Webhook URL = `https://<โดเมน>/api/line/webhook` แล้วเปิด Use webhook
4. แอปมือถือ Help24: ใส่ใน `app.json` → `extra.alertServerUrl` = `https://<โดเมน>/api` และ `extra.lineOaId` = `@ไอดีบัญชี`

ความปลอดภัย: รหัส 6 หลักใช้แค่ให้ครอบครัวเชื่อมต่อ การส่งแจ้งเหตุต้องใช้รหัสลับที่เก็บในเครื่องผู้ใช้เท่านั้น · webhook ตรวจลายเซ็น LINE · จำกัด 3 ครั้งต่อนาทีต่อเครื่อง · รูปถ่ายเก็บใน KV 7 วันแล้วลบเอง

## ตรวจว่าทำงาน

`https://<โดเมน>/api/health` → `{"ok":true,"ai":true|false,"line":true|false}`

## หมายเหตุ

- GPS กล้อง และการส่งรูปทาง LINE ต้องเปิดผ่าน https (workers.dev หรือโดเมนจริง) จึงจะทำงาน
- iPhone: เปิดใน Safari › ปุ่มแชร์ › "เพิ่มไปยังหน้าจอโฮม" · Android: Chrome › ⋮ › "ติดตั้งแอป"
- ข้อความ "ใช้ประกอบการตัดสินใจเท่านั้น" — ในเหตุอันตรายต่อชีวิตให้โทร 191 / 1669 / 199 ก่อนเสมอ

## แอปมือถือ (Expo) — `mobile/`

- โค้ดแอป iOS/Android อยู่ในโฟลเดอร์ `mobile/` (Expo SDK 58)
- เวอร์ชันเว็บของแอปเปิดได้ที่ `/app` เช่น https://help24.podypod.workers.dev/app
- อัปเดตเวอร์ชันเว็บของแอป:
  ```bash
  cd mobile && npm install && ./build-web.sh
  ```
  แล้ว commit + push ขึ้น `main` — Cloudflare จะ deploy ให้อัตโนมัติ

## ใช้งานบน iOS / Android

**1) ติดตั้งจากเว็บ (ได้ทันที ทั้ง iPhone และ Android)**
- Android (Chrome): เปิด https://help24.podypod.workers.dev/app → เมนู ⋮ → "ติดตั้งแอป" / "เพิ่มลงในหน้าจอหลัก"
- iPhone (Safari): เปิดลิงก์เดียวกัน → ปุ่มแชร์ → "เพิ่มไปยังหน้าจอโฮม"

**2) แอป Android จริง (APK)** — GitHub Actions build ให้อัตโนมัติทุกครั้งที่แก้ `mobile/`
- ดาวน์โหลด: https://github.com/podypod-bit/help24/releases/tag/android-latest → `Help24.apk`
- สั่ง build เองได้ที่แท็บ Actions → "Android APK" → Run workflow
- APK นี้เซ็นด้วยคีย์ทดสอบ เหมาะสำหรับแจกใช้ภายใน ถ้าจะขึ้น Google Play ใช้ EAS (ข้อ 3)

**3) ขึ้น App Store / Google Play (EAS Build)**
ต้องมีบัญชี Expo (ฟรี), Apple Developer ($99/ปี) และ Google Play Console ($25 ครั้งเดียว)
```bash
cd mobile
npm install -g eas-cli
eas login
eas build --platform ios --profile production      # build สำหรับ App Store / TestFlight
eas build --platform android --profile production  # .aab สำหรับ Google Play
eas submit --platform ios                           # ส่งขึ้น TestFlight
```
ทดสอบบน iPhone ก่อนขึ้นสโตร์: `eas build --platform ios --profile preview` (ต้องลงทะเบียน UDID เครื่อง)

**แจ้ง LINE อัตโนมัติ:** ตั้ง `extra.lineOaId` ใน `mobile/app.json` เป็น ID ของ LINE OA (เช่น `@help24`) และตั้ง secret LINE ใน Cloudflare — จากนั้นฟีเจอร์จะเปิดเองในแอป
