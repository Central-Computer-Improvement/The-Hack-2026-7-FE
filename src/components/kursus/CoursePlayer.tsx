"use client";

import { toPlayableVideo } from "@/lib/videoUrl";

/**
 * Plays a course lesson from whatever URL the backend has: a YouTube link
 * renders as an embed, a direct video file uses the native player (which can
 * report when it finishes, so the course auto-marks as watched).
 *
 * YouTube can't tell us when playback ends without loading its iframe API, so
 * those lessons get a manual "Tandai Selesai" button from the caller instead.
 */
export default function CoursePlayer({
  videoUrl,
  title,
  posterUrl,
  onEnded,
}: {
  videoUrl?: string | null;
  title: string;
  posterUrl?: string | null;
  onEnded?: () => void;
}) {
  const video = toPlayableVideo(videoUrl);

  if (!video) {
    return (
      <div className="flex h-full min-h-[220px] items-center justify-center bg-[#12161c] p-6 text-center">
        <p className="text-[14px] text-[#9ca3af]">Video untuk kursus ini belum tersedia.</p>
      </div>
    );
  }

  if (video.kind === "youtube") {
    return (
      <iframe
        src={video.embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full min-h-0 w-full flex-1 border-0"
      />
    );
  }

  return (
    <video
      controls
      poster={posterUrl ?? undefined}
      onEnded={onEnded}
      className="h-full min-h-0 w-full flex-1 object-cover"
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
