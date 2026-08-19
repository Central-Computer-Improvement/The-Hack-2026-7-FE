/**
 * Minimal API client for the GraduMate backend.
 * https://github.com/Central-Computer-Improvement/The-Hack-2026-7-BE
 *
 * Wired against `routes/api.php` + `AuthController.php` on that repo's
 * `feature/auth` branch (not merged to `main` yet as of writing) — requests
 * will fail with a network error until that PR lands and NEXT_PUBLIC_API_URL
 * points at a running instance.
 *
 * Note: the backend's `/auth/me` route isn't wired to a controller method yet
 * (routes/api.php references `me`, but AuthController only defines `user`),
 * so we don't call it. Login/register already return the `user` object, and
 * that's what we cache locally — see getStoredUser/setStoredUser below.
 */

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api").replace(/\/$/, "");

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "company" | "applicant";
  company_id: number | null;
  phone: string | null;
  education: string | null;
  bio: string | null;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Exported so other `lib/api/*.ts` clients (notifications, job postings, …)
 * share the same base URL / Bearer-token / error-handling instead of each
 * hand-rolling its own fetch wrapper with a different auth mechanism. */
export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError("Tidak bisa menghubungi server. Periksa koneksi kamu.", 0);
  }

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      body && typeof body === "object" && typeof (body as { message?: unknown }).message === "string"
        ? (body as { message: string }).message
        : `Request failed with status ${res.status}`;
    throw new ApiError(message, res.status);
  }

  return body as T;
}

export function login(email: string, password: string) {
  return apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function register(name: string, email: string, password: string) {
  return apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

// --- Local session storage --------------------------------------------------

const TOKEN_KEY = "gradumate_token";
const USER_KEY = "gradumate_user";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

// getStoredUser is used as a useSyncExternalStore snapshot (see homepage/page.tsx),
// which requires returning a stable reference when the underlying data hasn't
// changed — otherwise it re-parses a "new" object every render and loops
// forever. Cache the parsed result against the raw string it came from.
let cachedUserRaw: string | null = null;
let cachedUser: AuthUser | null = null;

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (raw === cachedUserRaw) return cachedUser;

  cachedUserRaw = raw;
  try {
    cachedUser = raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    cachedUser = null;
  }
  return cachedUser;
}

export function setStoredUser(user: AuthUser) {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(user);
  window.localStorage.setItem(USER_KEY, raw);
  cachedUserRaw = raw;
  cachedUser = user;
}

/** Clears the local session. There's no `/auth/logout` call yet — the BE route
 * exists but isn't backed by a controller method, so this is local-only for now. */
export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
  cachedUserRaw = null;
  cachedUser = null;
}
