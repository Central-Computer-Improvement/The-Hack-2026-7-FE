import { apiFetch, setStoredUser, type AuthUser } from "@/lib/api";

export interface Skill {
    id: number;
    name: string;
}

/** `/profile` returns the user with `skills` and `company` eager-loaded. */
export interface Profile extends AuthUser {
    skills?: Skill[];
}

export async function getProfile(): Promise<Profile> {
    const { data } = await apiFetch<{ data: Profile }>("/profile", { method: "GET", cache: "no-store" });
    return data;
}

/**
 * Only the fields the backend's `ProfileController@update` validator accepts —
 * anything else is silently dropped, so don't pretend otherwise in the UI.
 */
export interface ProfileUpdate {
    name?: string;
    phone?: string | null;
    education?: string | null;
    bio?: string | null;
    skills?: string[];
}

export async function updateProfile(patch: ProfileUpdate): Promise<Profile> {
    const { data } = await apiFetch<{ data: Profile }>("/profile", {
        method: "PUT",
        body: JSON.stringify(patch),
    });
    // Keep the cached session in step — the Navbar and every page's auth gate
    // read the name from there, so a rename would otherwise look ignored until
    // the next login.
    setStoredUser(data);
    return data;
}
