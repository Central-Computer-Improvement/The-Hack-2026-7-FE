/**
 * Mirrors the backend `notifications` table (see the BE repo's
 * `create_notifications_table` migration + `NotificationController`).
 *
 * Note there is no "actor" (who triggered it) or avatar in the schema — an
 * earlier version of this type invented both, so the UI rendered blanks.
 * Notifications are system-generated for the signed-in user only.
 */
export interface Notification {
    id: number;
    user_id: number;
    /** Backend-generated, e.g. "application_created", "application_status_updated". */
    type: string;
    message: string;
    is_read: boolean;
    created_at: string;
    updated_at: string;
}

/** UI-only grouping, derived from `type` — the backend has no category column. */
export type NotificationCategory = "all" | "lamaran" | "lainnya";

export function categoryOf(notification: Notification): Exclude<NotificationCategory, "all"> {
    return notification.type.startsWith("application") ? "lamaran" : "lainnya";
}

/** Human-readable heading for a notification, since the backend only sends a raw `type` slug. */
export function titleOf(notification: Notification): string {
    switch (notification.type) {
        case "application_created":
            return "Lamaran Terkirim";
        case "application_status_updated":
            return "Status Lamaran Diperbarui";
        default:
            return "Notifikasi";
    }
}
