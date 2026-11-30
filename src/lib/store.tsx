"use client";
/**
 * MOCK DATA LAYER (proof of concept). Everything lives in this browser's localStorage.
 * Each action below is the single place to swap in a real API call later.
 * Components only talk to useStore(), so they will not need to change.
 * Passwords are stored in plain text here. Never use this for real accounts.
 */
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { prices } from "@/lib/data";

type Progress = { done: number[]; answers: Record<string, string> };
type Account = { name: string; password: string; owned: string[]; progress: Record<string, Progress> };
export type Code = { code: string; slug: string; used: boolean };
export type Order = { id: string; email: string; items: string[]; total: number; date: string };
type State = { users: Record<string, Account>; session: string | null; basket: string[]; codes: Code[]; orders: Order[] };
export type User = Account & { email: string };
type Stats = { readers: number; workbooksStarted: number; chaptersDone: number; orders: number; revenue: number };

export const ADMIN_EMAIL = "admin@mmedics.test";
export const ADMIN_PASSWORD = "admin12345";

const seed = (): State => ({
  users: { [ADMIN_EMAIL]: { name: "Admin", password: ADMIN_PASSWORD, owned: [], progress: {} } },
  session: null,
  basket: [],
  codes: [
    { code: "MM-DEMO-HEAL-2026", slug: "healing-demystified", used: false },
    { code: "MM-DEMO-UZO-2026", slug: "dr-uzo-book", used: false },
    { code: "MM-USED-0000-0000", slug: "healing-demystified", used: true },
  ],
  orders: [],
});

type Ctx = {
  ready: boolean;
  user: User | null;
  isAdmin: boolean;
  basket: string[];
  codes: Code[];
  orders: Order[];
  stats: Stats | null;
  signIn(email: string, password: string): Promise<string | null>;
  register(name: string, email: string, password: string): Promise<string | null>;
  signOut(): Promise<void>;
  addBook(slug: string): Promise<void>;
  saveAnswer(slug: string, key: string, value: string): Promise<void>;
  toggleChapter(slug: string, n: number): Promise<void>;
  addToBasket(slug: string): Promise<void>;
  removeFromBasket(slug: string): Promise<void>;
  checkout(): Promise<string | null>;
  redeemCode(code: string): Promise<string | null>;
  createCode(slug: string): Promise<void>;
};

const KEY = "mm-store-v2";
const C = createContext<Ctx | null>(null);

export function useStore() {
  const c = useContext(C);
  if (!c) throw new Error("StoreProvider is missing from the layout");
  return c;
}

export function useRequireUser() {
  const { ready, user } = useStore();
  const router = useRouter();
  useEffect(() => { if (ready && !user) router.replace("/login"); }, [ready, user, router]);
  return { ready, user };
}

const rand = () => Math.random().toString(36).slice(2, 6).toUpperCase();

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const p = JSON.parse(raw), d = seed(); setS({ ...d, ...p, users: { ...d.users, ...p.users } }); }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }, [s, ready]);

  const email = s.session;
  const acc = email ? s.users[email] : undefined;
  const user: User | null = email && acc ? { ...acc, email } : null;
  const isAdmin = email === ADMIN_EMAIL;

  const mutate = (fn: (a: Account) => Account) => {
    if (!email) return;
    setS((p) => ({ ...p, users: { ...p.users, [email]: fn(p.users[email]) } }));
  };
  const prog = (a: Account, slug: string): Progress => a.progress[slug] ?? { done: [], answers: {} };
  const grant = (a: Account, slugs: string[]): Account => ({ ...a, owned: Array.from(new Set([...a.owned, ...slugs])) });

  // Admin sees counts only. Readers' answers are never exposed here.
  const readers = Object.entries(s.users).filter(([k]) => k !== ADMIN_EMAIL).map(([, a]) => a);
  const stats: Stats | null = isAdmin ? {
    readers: readers.length,
    workbooksStarted: readers.reduce((n, a) => n + Object.keys(a.progress).length, 0),
    chaptersDone: readers.reduce((n, a) => n + Object.values(a.progress).reduce((m, p) => m + p.done.length, 0), 0),
    orders: s.orders.length,
    revenue: s.orders.reduce((n, o) => n + o.total, 0),
  } : null;

  const value: Ctx = {
    ready, user, isAdmin, basket: s.basket, codes: s.codes, orders: s.orders, stats,
    // BACKEND: POST /auth/login
    async signIn(e, password) {
      const k = e.trim().toLowerCase();
      if (s.users[k]?.password !== password) return "Email or password is not correct.";
      setS((p) => ({ ...p, session: k }));
      return null;
    },
    // BACKEND: POST /auth/register
    async register(name, e, password) {
      const k = e.trim().toLowerCase();
      if (password.length < 8) return "Use at least 8 characters for your password.";
      if (s.users[k]) return "An account with this email already exists. Sign in instead.";
      setS((p) => ({ ...p, users: { ...p.users, [k]: { name: name.trim(), password, owned: [], progress: {} } }, session: k }));
      return null;
    },
    // BACKEND: POST /auth/logout
    async signOut() { setS((p) => ({ ...p, session: null })); },
    // BACKEND: POST /library (admin grant or support tool)
    async addBook(slug) { mutate((a) => grant(a, [slug])); },
    // BACKEND: PUT /workbooks/:slug/answers
    async saveAnswer(slug, key, v) {
      mutate((a) => { const p = prog(a, slug); return { ...a, progress: { ...a.progress, [slug]: { ...p, answers: { ...p.answers, [key]: v } } } }; });
    },
    // BACKEND: PUT /workbooks/:slug/chapters/:n
    async toggleChapter(slug, n) {
      mutate((a) => { const p = prog(a, slug); const done = p.done.includes(n) ? p.done.filter((x) => x !== n) : [...p.done, n];
        return { ...a, progress: { ...a.progress, [slug]: { ...p, done } } }; });
    },
    // BACKEND: basket can stay client-side, or POST /basket for signed-in readers
    async addToBasket(slug) { setS((p) => (p.basket.includes(slug) ? p : { ...p, basket: [...p.basket, slug] })); },
    async removeFromBasket(slug) { setS((p) => ({ ...p, basket: p.basket.filter((x) => x !== slug) })); },
    // BACKEND: POST /checkout creates a Stripe Checkout session; a webhook then grants access
    async checkout() {
      if (!email) return "Sign in to complete your purchase.";
      if (s.basket.length === 0) return "Your basket is empty.";
      const items = s.basket;
      const total = items.reduce((n, i) => n + (prices[i] ?? 0), 0);
      const order: Order = { id: `MM-${Date.now().toString(36).toUpperCase()}`, email, items, total, date: new Date().toISOString() };
      setS((p) => ({ ...p, basket: [], orders: [order, ...p.orders], users: { ...p.users, [email]: grant(p.users[email], items) } }));
      return null;
    },
    // BACKEND: POST /codes/redeem (mark used and grant access in one transaction)
    async redeemCode(raw) {
      if (!email) return "Sign in to redeem a code.";
      const code = raw.trim().toUpperCase();
      const c = s.codes.find((x) => x.code === code);
      if (!c) return "That code is not valid. Check it and try again.";
      if (c.used) return "That code has already been used.";
      setS((p) => ({ ...p, codes: p.codes.map((x) => (x.code === code ? { ...x, used: true } : x)), users: { ...p.users, [email]: grant(p.users[email], [c.slug]) } }));
      return null;
    },
    // BACKEND: POST /admin/codes (admin only)
    async createCode(slug) { setS((p) => ({ ...p, codes: [{ code: `MM-${rand()}-${rand()}-${rand()}`, slug, used: false }, ...p.codes] })); },
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
