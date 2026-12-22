import AsyncStorage from "@react-native-async-storage/async-storage";
import { randomUUID } from "expo-crypto";
import { getLocales } from "expo-localization";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Contact, LangMode, MedicalCard } from "./data/types";

const KEY = "help24.state.v1";
export const MAX_CONTACTS = 5;

type State = {
  lang: LangMode;
  contacts: Contact[];
  card: MedicalCard;
  /** 6-digit code family members type into the Help24 LINE Official Account (auto-send mode). */
  pairCode: string;
  /** Private key that proves alerts for pairCode come from this phone. Never shared. */
  pairSecret: string;
  /** Keep updating GPS while the alert screen is open */
  track: boolean;
};

const emptyCard: MedicalCard = { name: "", phone: "", blood: "", allergies: "", conditions: "", medications: "" };

function defaultLang(): LangMode {
  try {
    return getLocales()[0]?.languageCode === "th" ? "both" : "en";
  } catch {
    return "both";
  }
}
const newCode = () => String(Math.floor(100000 + Math.random() * 900000));

type Ctx = State & {
  ready: boolean;
  setLang: (l: LangMode) => void;
  cycleLang: () => void;
  saveContact: (c: Contact) => void;
  removeContact: (id: string) => void;
  setCard: (patch: Partial<MedicalCard>) => void;
  renewPairCode: () => void;
  setTrack: (v: boolean) => void;
};
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({ lang: defaultLang(), contacts: [], card: emptyCard, pairCode: newCode(), pairSecret: randomUUID(), track: true });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const saved = JSON.parse(raw) as Partial<State>;
          setState((s) => ({ ...s, ...saved, card: { ...emptyCard, ...(saved.card || {}) } }));
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const setLang = useCallback((lang: LangMode) => setState((s) => ({ ...s, lang })), []);
  const cycleLang = useCallback(
    () => setState((s) => ({ ...s, lang: s.lang === "both" ? "en" : s.lang === "en" ? "th" : "both" })),
    []
  );
  const saveContact = useCallback(
    (c: Contact) =>
      setState((s) => {
        const exists = s.contacts.some((x) => x.id === c.id);
        if (!exists && s.contacts.length >= MAX_CONTACTS) return s;
        return { ...s, contacts: exists ? s.contacts.map((x) => (x.id === c.id ? c : x)) : [...s.contacts, c] };
      }),
    []
  );
  const removeContact = useCallback((id: string) => setState((s) => ({ ...s, contacts: s.contacts.filter((x) => x.id !== id) })), []);
  const setCard = useCallback((patch: Partial<MedicalCard>) => setState((s) => ({ ...s, card: { ...s.card, ...patch } })), []);

  const renewPairCode = useCallback(() => setState((s) => ({ ...s, pairCode: newCode() })), []);
  const setTrack = useCallback((track: boolean) => setState((s) => ({ ...s, track })), []);

  const value = useMemo(
    () => ({ ...state, ready, setLang, cycleLang, saveContact, removeContact, setCard, renewPairCode, setTrack }),
    [state, ready, setLang, cycleLang, saveContact, removeContact, setCard, renewPairCode, setTrack]
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const v = useContext(StoreCtx);
  if (!v) throw new Error("useStore outside StoreProvider");
  return v;
}

/** Pick one string for places with room for a single line (placeholders, alerts, messages). */
export function useT() {
  const { lang } = useStore();
  return {
    lang,
    /** Thai, or English when the app is in English-only mode */
    t: (th: string, en: string) => (lang === "en" ? en : th),
    /** "ไทย / English" in bilingual mode */
    tt: (th: string, en: string) => (lang === "both" ? `${th} / ${en}` : lang === "en" ? en : th),
    /** Language for alert messages sent to family */
    msgLang: (lang === "en" ? "en" : "th") as "th" | "en",
  };
}
