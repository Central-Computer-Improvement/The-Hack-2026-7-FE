export type NotificationCategory = "all" | "job" | "mention";

export interface NotificationActor {
    name: string;
    avatarUrl?: string | null;
}

export interface Notification {
    id: string;
    category: Exclude<NotificationCategory, "all">; // "job" | "mention"
    actor: NotificationActor;
    message: string;
    isRead: boolean;
    createdAt: string; // ISO date string
}