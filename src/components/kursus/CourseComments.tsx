"use client";

import { useState, type FormEvent } from "react";
import type { CourseComment } from "./courseProgress";

export default function CourseComments({
  comments,
  authorName,
  onAdd,
}: {
  comments: CourseComment[];
  authorName: string;
  onAdd: (text: string) => void;
}) {
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={`Tulis komentar sebagai ${authorName}...`}
          rows={2}
          className="w-full flex-1 resize-none rounded-[12px] border border-[#e5e7eb] px-3.5 py-2.5 text-[13.5px] text-[#12161c] outline-none placeholder:text-[#9ca3af] focus:border-[#0C7FF2]"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="shrink-0 rounded-full bg-[#0C7FF2] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0a6cd1] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Kirim
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="text-[13.5px] text-[#9ca3af]">Belum ada komentar. Jadi yang pertama komentar di kursus ini!</p>
      ) : (
        <ul className="flex flex-col gap-3.5">
          {comments
            .slice()
            .reverse()
            .map((comment) => (
              <li key={comment.id} className="rounded-[12px] border border-[#eef0f2] bg-[#fafafa] px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[#12161c]">{comment.author}</span>
                  <span className="text-[11.5px] text-[#9ca3af]">
                    {new Date(comment.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-[#374151]">{comment.text}</p>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
