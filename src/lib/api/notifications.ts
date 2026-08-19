import { apiFetch } from "@/lib/api";
import { Notification, NotificationCategory } from "@/types/notification";

export async function getNotifications(category: NotificationCategory = "all"): Promise<Notification[]> {
    const query = category !== "all" ? `?category=${category}` : "";
    const { data } = await apiFetch<{ data: Notification[] }>(`/notifications${query}`, {
        method: "GET",
        cache: "no-store",
    });
    return data;
}

export async function markNotificationAsRead(id: string): Promise<void> {
    await apiFetch<void>(`/notifications/${id}/read`, { method: "PATCH" });
}
