"use client";

import data from "./kamusData.json";
import type { KamusEntry, KeywordReq, User } from "./types";

const K_KAMUS = "kamus.melayu.v1";
const K_USERS = "kamus.users.v1";
const K_REQS = "kamus.reqs.v1";
const K_SESSION = "kamus.session.v1";

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function emit() {
  for (const l of listeners) l();
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  emit();
}

/* ---------------- Kamus (word list) seed ---------------- */
function seedKamu(): KamusEntry[] {
  return [...((data as unknown) as KamusEntry[])];
}

export function getKamusEntry(): KamusEntry[] {
  const cached = read<KamusEntry[] | null>(K_KAMUS, null);
  if (cached) return cached;
  const seeded = seedKamu();
  write(K_KAMUS, seeded);
  return seeded;
}

export function addKata(kata: string, arti: string, bidang: string) {
  const list = getKamusEntry();
  const nextId = list.length ? Math.max(...list.map((k) => k.id)) + 1 : 1;
  write(K_KAMUS, [...list, { id: nextId, kata: kata.trim(), arti: arti.trim(), bidang }]);
}

export function updateKata(id: number, kata: string, arti: string, bidang: string) {
  const list = getKamusEntry().map((k) =>
    k.id === id ? { ...k, kata: kata.trim(), arti: arti.trim(), bidang } : k
  );
  write(K_KAMUS, list);
}

export function removeKata(id: number) {
  write(K_KAMUS, getKamusEntry().filter((k) => k.id !== id));
}

/* ---------------- Users (mock auth) ---------------- */
const SEED_USERS: User[] = [
  {
    id: 1,
    name: "Admin Kamus",
    email: "admin@kamus.test",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "Ariel Walandouw",
    email: "ariel@kamus.test",
    password: "user123",
    role: "user",
  },
];

export function getUsers(): User[] {
  const cached = read<User[] | null>(K_USERS, null);
  if (cached) return cached;
  const seeded = SEED_USERS.map((u) => ({ ...u }));
  write(K_USERS, seeded);
  return seeded;
}

function saveUsers(list: User[]) {
  write(K_USERS, list);
}

export function findUser(email: string, password: string): User | null {
  const u = getUsers().find(
    (x) =>
      x.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      x.password === password
  );
  return u ? { ...u } : null;
}

export function registerUser(name: string, email: string, password: string) {
  const users = getUsers();
  const exists = users.some(
    (x) => x.email.trim().toLowerCase() === email.trim().toLowerCase()
  );
  if (exists) return { ok: false as const, error: "Email sudah terdaftar." };
  const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  saveUsers([...users, { id: nextId, name, email, password, role: "user" }]);
  return { ok: true as const };
}

export function toggleAdmin(id: number) {
  saveUsers(
    getUsers().map((u) =>
      u.id === id ? { ...u, role: u.role === "admin" ? "user" : "admin" } : u
    )
  );
}

export function deleteUser(id: number) {
  saveUsers(getUsers().filter((u) => u.id !== id));
}

/* ---------------- Session ---------------- */
export function getSession(): User | null {
  const id = read<number | null>(K_SESSION, null);
  if (!id) return null;
  const u = getUsers().find((x) => x.id === id);
  return u ? { ...u } : null;
}

export function loginAs(userId: number) {
  write(K_SESSION, userId);
}

export function logout() {
  window.localStorage.removeItem(K_SESSION);
  emit();
}

/* ---------------- Requests (usulan) ---------------- */
const SEED_REQUESTS: KeywordReq[] = [
  {
    id: 1,
    kata: "bagong",
    arti: "anak raja; sebutan sayang kepada anak laki-laki yang baru lahir dalam kerajaan",
    bidang: "Sosial Kemasyarakatan",
    status: "pending",
  },
  {
    id: 2,
    kata: "lobo",
    arti: "sejenis permainan tradisional anak-anak di Sulawesi Utara",
    bidang: "Kesenian",
    status: "pending",
  },
  {
    id: 3,
    kata: "pa'a",
    arti: "pohon aren/sagu",
    bidang: "Flora",
    status: "pending",
  },
];

export function getRequests(): KeywordReq[] {
  const cached = read<KeywordReq[] | null>(K_REQS, null);
  if (cached) return cached;
  const seeded = SEED_REQUESTS.map((r) => ({ ...r }));
  write(K_REQS, seeded);
  return seeded;
}

export function addRequest(kata: string, arti: string, bidang: string) {
  const list = getRequests();
  const nextId = list.length ? Math.max(...list.map((r) => r.id)) + 1 : 1;
  write(K_REQS, [
    { id: nextId, kata: kata.trim(), arti: arti.trim(), bidang, status: "pending" },
    ...list,
  ]);
}

export function acceptRequest(id: number) {
  const req = getRequests().find((r) => r.id === id);
  if (!req) return;
  addKata(req.kata, req.arti, req.bidang);
  write(
    K_REQS,
    getRequests().map((r) => (r.id === id ? { ...r, status: "approved" as const } : r))
  );
}

export function rejectRequest(id: number) {
  write(
    K_REQS,
    getRequests().map((r) => (r.id === id ? { ...r, status: "rejected" as const } : r))
  );
}