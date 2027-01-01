import type { User } from "../types";

const API = "http://localhost:5233";

export async function getCurrentUser(): Promise<User | null> {
  try {
    const res = await fetch(`${API}/account/me`, { credentials: "include" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function loginUser(
  email: string,
  password: string,
): Promise<boolean> {
  const res = await fetch(`${API}/auth/login?useCookies=true`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  return res.ok;
}

export async function registerUser(
  email: string,
  password: string,
  displayName: string,
): Promise<string[]> {
  const res = await fetch(`${API}/account/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, displayName }),
  });
  if (res.ok) return [];

  const problem = await res.json();
  return Object.values<string[]>(problem.errors ?? {}).flat();
}

export async function logoutUser(): Promise<boolean> {
  const res = await fetch(`${API}/account/logout`, {
    method: "POST",
    credentials: "include",
  });
  return res.ok || res.status === 401; // 401: already logged out
}
