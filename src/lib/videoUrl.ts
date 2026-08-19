/**
 * Turns whatever video link the backend stores into something playable.
 *
 * Courses are seeded with ordinary YouTube share links so adding one later is
 * just pasting a normal URL — but a plain `<video src>` can't play those, so
 * they need converting to an embed. Direct file URLs (.mp4 and friends) are
 * passed through to a native player instead.
 */

export type PlayableVideo =
  | { kind: "youtube"; embedUrl: string; videoId: string }
  | { kind: "file"; src: string }
  | null;

/** Handles watch?v=, youtu.be/, /embed/, /shorts/ and /live/ forms. */
export function parseYouTubeId(url: string): string | null {
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/live\/([A-Za-z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return null;
}

export function toPlayableVideo(url: string | null | undefined): PlayableVideo {
  if (!url?.trim()) return null;

  const videoId = parseYouTubeId(url);
  if (videoId) {
    // `rel=0` keeps the end screen to this channel's videos rather than
    // suggesting unrelated ones mid-lesson.
    return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0`, videoId };
  }

  return { kind: "file", src: url };
}

/** YouTube's predictable per-video thumbnail, used when a course has no explicit one. */
export function youTubeThumbnail(url: string | null | undefined): string | null {
  const videoId = url ? parseYouTubeId(url) : null;
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
}
