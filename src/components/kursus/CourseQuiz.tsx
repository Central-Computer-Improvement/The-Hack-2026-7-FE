"use client";

import { useState } from "react";
import Image from "next/image";
import { PASSING_SCORE, type QuizQuestion } from "./quizData";

/**
 * Quiz flow for `/kursus/[id]` (format: "Quiz") — three screens: an intro
 * splash with a "Mulai Quiz" button, one question at a time with a progress
 * bar, then a results screen breaking down which answers were wrong.
 * Passing (score >= PASSING_SCORE) unlocks the certificate via `onPass`.
 */
export default function CourseQuiz({
  questions,
  title,
  imageSrc,
  authorName,
  onPass,
}: {
  questions: QuizQuestion[];
  /** Shown as the intro/question header — usually the course title. */
  title?: string;
  imageSrc?: string;
  authorName?: string;
  onPass: () => void;
}) {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const score = answers.filter((answer, i) => answer === questions[i].correctIndex).length;
  const passed = score >= PASSING_SCORE;
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === total - 1;
  const hasAnsweredCurrent = answers[currentIndex] !== null;

  function selectOption(optionIndex: number) {
    setAnswers((current) => current.map((answer, i) => (i === currentIndex ? optionIndex : answer)));
  }

  function handleNext() {
    if (isLastQuestion) {
      setSubmitted(true);
      if (score >= PASSING_SCORE) onPass();
      return;
    }
    setCurrentIndex((i) => i + 1);
  }

  function handleRetry() {
    setAnswers(questions.map(() => null));
    setCurrentIndex(0);
    setSubmitted(false);
  }

  // --- Intro ------------------------------------------------------------
  if (!started) {
    return (
      <div className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
        <p className="text-[13px] font-semibold text-[#0C7FF2]">Quiz</p>
        {title ? (
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold text-[#0A66C2] sm:text-[26px]">
            {title}
          </h2>
        ) : null}
        <p className="max-w-[440px] text-[13.5px] text-[#667085]">
          Dalam quiz ini pengetahuan seputar topik kursus kamu akan diuji.
        </p>

        {imageSrc ? (
          <div className="relative aspect-video w-full max-w-[520px] overflow-hidden rounded-[12px]">
            <Image src={imageSrc} alt={title ?? "Quiz"} fill className="object-cover" />
          </div>
        ) : null}

        {authorName ? <span className="text-[12.5px] font-medium text-[#0A66C2]">{authorName}</span> : null}

        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-2 w-full max-w-[520px] rounded-[8px] bg-gradient-to-r from-[#0A66C2] to-[#0078F0] px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
        >
          Mulai Quiz
        </button>
      </div>
    );
  }

  // --- Results ------------------------------------------------------------
  if (submitted) {
    const wrongAnswers = questions
      .map((q, i) => ({ question: q, index: i, chosen: answers[i] }))
      .filter(({ question, chosen }) => chosen !== question.correctIndex);

    return (
      <div className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
        <p className="text-[13px] font-semibold text-[#0C7FF2]">{title ?? "Quiz"}</p>
        <h2 className="text-[20px] font-bold text-[#12161c]">Hasil Akhir</h2>

        <div className="flex w-full max-w-[520px] flex-col items-center gap-2.5 rounded-[12px] border border-[#e5e7eb] p-5">
          <p className="text-[32px] font-extrabold text-[#0C7FF2]">
            {score} / {total}
          </p>
          <p className="text-[14px] font-semibold text-[#0C7FF2]">
            {passed
              ? `Hebat! Kamu berhasil menjawab ${score} pertanyaan dengan benar`
              : `Yah, masih perlu belajar lagi — minimal ${PASSING_SCORE} jawaban benar buat lulus.`}
          </p>

          {wrongAnswers.length > 0 ? (
            <div className="mt-1 flex w-full flex-col gap-2">
              <p className="text-[12.5px] font-medium text-[#9ca3af]">Jawaban kurang tepat</p>
              {wrongAnswers.map(({ question, index, chosen }) => (
                <div
                  key={question.question}
                  className="rounded-[10px] bg-gradient-to-r from-[#f87171] to-[#ef4444] px-4 py-2.5 text-left text-[12.5px] font-medium text-white"
                >
                  {index + 1}. {question.question} — {chosen !== null ? question.options[chosen] : "Tidak dijawab"}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {!passed ? (
          <button
            type="button"
            onClick={handleRetry}
            className="rounded-full border border-[#0C7FF2] px-6 py-2.5 text-[14px] font-semibold text-[#0C7FF2] transition-colors hover:bg-[#0C7FF2]/5"
          >
            Coba Lagi
          </button>
        ) : null}
      </div>
    );
  }

  // --- Question -------------------------------------------------------
  return (
    <div className="flex flex-col items-center gap-5 p-6 text-center sm:p-8">
      <p className="text-[13px] font-semibold text-[#0C7FF2]">{title ?? "Quiz"}</p>
      <h2 className="max-w-[560px] text-[19px] leading-snug font-bold text-[#12161c] sm:text-[22px]">
        {currentQuestion.question}
      </h2>

      <div className="flex w-full max-w-[420px] flex-col items-center gap-1.5">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#e5e7eb]">
          <div
            className="h-full rounded-full bg-[#0C7FF2] transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
          />
        </div>
        <span className="text-[12px] font-medium text-[#9ca3af]">
          {currentIndex + 1} / {total}
        </span>
      </div>

      <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
        {currentQuestion.options.map((option, oIndex) => {
          const isChosen = answers[currentIndex] === oIndex;
          return (
            <button
              key={option}
              type="button"
              onClick={() => selectOption(oIndex)}
              aria-pressed={isChosen}
              className={`flex min-h-[110px] flex-1 items-center justify-center rounded-[10px] border-2 p-4 text-[13.5px] font-medium transition-colors sm:max-w-[190px] ${
                isChosen
                  ? "border-[#0C7FF2] bg-[#0C7FF2]/5 text-[#0C7FF2]"
                  : "border-[#e5e7eb] text-[#374151] hover:border-[#0C7FF2]/40"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={!hasAnsweredCurrent}
        className="mt-1 rounded-full bg-[#0C7FF2] px-8 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0a6cd1] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLastQuestion ? "Selesai" : "Selanjutnya"}
      </button>
    </div>
  );
}
