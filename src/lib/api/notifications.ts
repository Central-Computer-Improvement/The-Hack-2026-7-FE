import { Notification, NotificationCategory } from "@/types/notification";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

export async function getNotifications(
    category: NotificationCategory = "all"
): Promise<Notification[]> {
    const query = category !== "all" ? `?category=${category}` : "";

    const res = await fetch(`${API_BASE_URL}/notifications${query}`, {
        method: "GET",
        credentials: "include", // kirim cookie session, sesuaikan kalau auth pakai Bearer token
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`Gagal mengambil notifikasi (status ${res.status})`);
    }

    const json = await res.json();
    return json.data as Notification[];
}

export async function markNotificationAsRead(id: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
        method: "PATCH",
        credentials: "include",
    });

    if (!res.ok) {
        throw new Error(`Gagal menandai notifikasi (status ${res.status})`);
    }
}