import Constants from "expo-constants";

/**
 * Optional automatic LINE alerts through the Help24 LINE Official Account.
 * Set "extra.alertServerUrl" in app.json to the server in /server (see README).
 * Empty = feature hidden; the app then opens LINE with the message ready to send.
 */
export const LINE_OA_ID: string = (Constants.expoConfig?.extra as any)?.lineOaId || "";
// Automatic alerts need both the server and the LINE Official Account; until lineOaId is set the feature stays hidden.
export const ALERT_SERVER: string = LINE_OA_ID ? ((Constants.expoConfig?.extra as any)?.alertServerUrl || "").replace(/\/$/, "") : "";

export async function sendAuto(pairCode: string, secret: string, text: string, lat?: number, lng?: number, photoBase64?: string | null) {
  if (!ALERT_SERVER) return { ok: false, sent: 0 };
  await register(pairCode, secret).catch(() => {});
  const res = await fetch(ALERT_SERVER + "/alert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: pairCode, secret, text, lat, lng, photo: photoBase64 || undefined }),
  });
  const json = (await res.json().catch(() => ({}))) as { sent?: number };
  return { ok: res.ok, sent: json.sent ?? 0 };
}

function register(code: string, secret: string) {
  return fetch(`${ALERT_SERVER}/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, secret }) });
}

/** Registers this phone's code (first time) and returns how many family members are linked. */
export async function linkedCount(pairCode: string, secret: string): Promise<number | null> {
  if (!ALERT_SERVER) return null;
  try {
    const res = await register(pairCode, secret);
    if (res.status === 409) return -1; // code already used by another phone: caller picks a new code
    const json = (await res.json()) as { count?: number };
    return json.count ?? 0;
  } catch {
    return null;
  }
}
