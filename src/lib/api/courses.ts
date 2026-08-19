import { apiFetch } from "@/lib/api";
import { youTubeThumbnail } from "@/lib/videoUrl";
import type { CourseListing, CourseFormat } from "@/components/kursus/coursesData";

/** Mirrors the backend `courses` table after the course-details migration. */
export interface ApiCourse {
    id: number;
    title: string;
    category: string | null;
    format: CourseFormat;
    duration: string | null;
    /** Laravel serializes `decimal:1` as a string, e.g. "4.8". */
    rating: string | null;
    thumbnail_url: string | null;
    video_url: string | null;
    description: string | null;
    created_at: string;
    updated_at: string;
}

const FALLBACK_THUMBNAIL = "/images/desk-illustration.png";

/**
 * Adapts a backend course to the shape the existing course components render.
 * Keeping the mapping here means the UI didn't have to change when these
 * moved from hardcoded data to the API.
 */
export function toCourseListing(course: ApiCourse): CourseListing {
    return {
        id: String(course.id),
        title: course.title,
        description: course.description ?? "",
        duration: course.duration ?? "-",
        rating: course.rating ? `${course.rating}/5` : "-",
        imageSrc: course.thumbnail_url ?? youTubeThumbnail(course.video_url) ?? FALLBACK_THUMBNAIL,
        category: course.category ?? "",
        format: course.format,
        videoSrc: course.video_url ?? undefined,
    };
}

export interface CourseQuery {
    search?: string;
    category?: string;
    format?: string;
    duration?: string;
}

/** Public catalogue — `GET /courses` sits outside the jwt middleware group. */
export async function getCourses(query: CourseQuery = {}): Promise<CourseListing[]> {
    const params = new URLSearchParams();
    if (query.search?.trim()) params.set("search", query.search.trim());
    if (query.category) params.set("category", query.category);
    if (query.format) params.set("format", query.format);
    if (query.duration) params.set("duration", query.duration);

    const qs = params.toString();
    const { data } = await apiFetch<{ data: ApiCourse[] }>(`/courses${qs ? `?${qs}` : ""}`, {
        method: "GET",
        cache: "no-store",
    });
    return data.map(toCourseListing);
}

export async function getCourse(id: number | string): Promise<CourseListing> {
    const { data } = await apiFetch<{ data: ApiCourse }>(`/courses/${id}`, {
        method: "GET",
        cache: "no-store",
    });
    return toCourseListing(data);
}
