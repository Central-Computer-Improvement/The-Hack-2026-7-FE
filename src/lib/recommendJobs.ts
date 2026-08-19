import type { JobPosting } from "@/types/application";
import type { Profile } from "@/lib/api/profile";

/**
 * Ranks real job postings against the signed-in user's profile.
 *
 * The backend does have an AI endpoint (`GET /recommendations/jobs`, Gemini),
 * but it answers with free-text job titles rather than rows from
 * `job_postings`, so its output can't be linked to an actual listing — and it
 * needs a GEMINI_API_KEY the team doesn't have locally. This scores the real
 * listings instead, so the homepage always has something honest to show.
 */

export type ScoredJob = { job: JobPosting; score: number; reasons: string[] };

/** Words too common to say anything about a match. */
const STOP_WORDS = new Set([
  "dan", "yang", "untuk", "dengan", "pada", "dari", "serta", "atau", "di", "ke",
  "para", "bagi", "agar", "juga", "dalam", "kami", "anda", "s1", "s2", "d3",
]);

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/i)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

/**
 * Scores one listing. Skills are weighted highest because they're the most
 * deliberate thing a user tells us about themselves; education is a weaker
 * signal, and recency only breaks ties.
 */
function scoreJob(job: JobPosting, profile: Profile | null): ScoredJob {
  const haystack = `${job.title} ${job.description} ${job.category ?? ""}`.toLowerCase();
  const reasons: string[] = [];
  let score = 0;

  const skills = (profile?.skills ?? []).map((skill) => skill.name).filter(Boolean);
  for (const skill of skills) {
    if (haystack.includes(skill.toLowerCase())) {
      score += 10;
      reasons.push(skill);
    }
  }

  if (profile?.education) {
    const matched = tokenize(profile.education).filter((word) => haystack.includes(word));
    if (matched.length > 0) {
      score += 3;
      reasons.push(profile.education);
    }
  }

  // Newer listings edge ahead when nothing else separates them.
  score += Math.max(0, 2 - (Date.now() - new Date(job.created_at).getTime()) / (1000 * 60 * 60 * 24 * 30));

  return { job, score, reasons };
}

export function recommendJobs(jobs: JobPosting[], profile: Profile | null, limit = 3): ScoredJob[] {
  return jobs
    .map((job) => scoreJob(job, profile))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** True when nothing in the profile could drive a match, so the UI can nudge instead of implying it personalised. */
export function hasProfileSignal(profile: Profile | null): boolean {
  return Boolean((profile?.skills?.length ?? 0) > 0 || profile?.education);
}
