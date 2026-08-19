import { apiFetch } from "@/lib/api";
import { Notification } from "@/types/notification";

/**
 * Fetches every notification for the signed-in user.
 *
 * There is no category/type filtering server-side — `NotificationController@index`
 * returns the user's full list — so callers filter client-side instead of
 * refetching per tab.
 */
export async function getNotifications(): Promise<Notification[]> {
    const { data } = await apiFetch<{ data: Notification[] }>("/notifications", {
        method: "GET",
        cache: "no-store",
    });
    return data;
}

/** Backend route is `PUT /notifications/{id}` (not PATCH) and always marks as read. */
export async function markNotificationAsRead(id: number): Promise<void> {
    await apiFetch<{ data: { id: number; is_read: boolean } }>(`/notifications/${id}`, {
        method: "PUT",
    });
}
