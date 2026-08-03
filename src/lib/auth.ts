"use client";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  plan: "free" | "pro" | "team";
  createdAt: string;
}

export interface Session {
  userId: string;
  startedAt: string;
}

const USERS_KEY = "apg:users";
const SESSION_KEY = "apg:session";

function hash(value: string): string {
  let out = 0;
  for (let i = 0; i < value.length; i++) {
    out = (out << 5) - out + value.charCodeAt(i);
    out |= 0;
  }
  return "h" + Math.abs(out).toString(36) + value.length.toString(36);
}

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function notifyAuthChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("apg:auth"));
}

export function getUsers(): AuthUser[] {
  return load<AuthUser[]>(USERS_KEY, []);
}

export function getSession(): Session | null {
  return load<Session | null>(SESSION_KEY, null);
}

export function currentUser(): AuthUser | null {
  const session = getSession();
  if (!session) return null;
  const users = getUsers();
  return users.find((u) => u.id === session.userId) ?? null;
}

export function signUp(name: string, email: string, password: string): AuthUser {
  const users = getUsers();
  const existing = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) {
    throw new Error("An account with this email already exists.");
  }
  const user: AuthUser = {
    id: "u_" + Math.random().toString(36).slice(2, 10),
    name,
    email,
    passwordHash: hash(password),
    plan: "free",
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  save(USERS_KEY, users);
  const session: Session = { userId: user.id, startedAt: new Date().toISOString() };
  save(SESSION_KEY, session);
  notifyAuthChange();
  return user;
}

export function signIn(email: string, password: string): AuthUser {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (!user || user.passwordHash !== hash(password)) {
    throw new Error("Invalid email or password.");
  }
  const session: Session = { userId: user.id, startedAt: new Date().toISOString() };
  save(SESSION_KEY, session);
  notifyAuthChange();
  return user;
}

export function signOut(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}

export function updatePlan(plan: "free" | "pro" | "team"): AuthUser | null {
  const session = getSession();
  if (!session) return null;
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === session.userId);
  if (idx === -1) return null;
  users[idx].plan = plan;
  save(USERS_KEY, users);
  notifyAuthChange();
  return users[idx];
}
