"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import LandingCategoryPills from "./LandingCategoryPills";
import { SearchIcon } from "@/components/layout/icons";
import Logo from "@/components/auth/Logo";
import TrustedBy from "./TrustedBy";

// Real category shortcuts (kept in sync with LandingCategoryPills) cycled through
// the search bar as example queries — not placeholder stats or fabricated copy.
const SEARCH_EXAMPLES = [
  "Teknologi & Informasi",
  "Grafik & Desain",
  "Digital Marketing",
  "Karya Tulis",
];

const TYPO_LETTERS = "abcdefghijklmnopqrstuvwxyz";

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/**
 * Human-like typewriter: types a word out, occasionally fumbles a letter and
 * backspaces to fix it, holds the finished word, then deletes it and moves on
 * to the next one in `words`.
 */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const target = words[wordIndex % words.length];
    // ~40% chance this word gets a mid-word typo, away from the very start/end.
    const typoAt =
      target.length > 4 && Math.random() < 0.4 ? Math.floor(randomBetween(3, target.length - 1)) : -1;

    let typedCount = 0;
    let typoResolved = false;

    function typeStep() {
      if (cancelled) return;

      if (typoAt >= 0 && typedCount === typoAt && !typoResolved) {
        typoResolved = true;
        const wrongChar = TYPO_LETTERS[Math.floor(Math.random() * TYPO_LETTERS.length)];
        setText(target.slice(0, typedCount) + wrongChar);
        timeoutId = setTimeout(() => {
          if (cancelled) return;
          setText(target.slice(0, typedCount));
          timeoutId = setTimeout(typeStep, randomBetween(90, 180));
        }, randomBetween(260, 420));
        return;
      }

      typedCount += 1;
      setText(target.slice(0, typedCount));

      if (typedCount < target.length) {
        timeoutId = setTimeout(typeStep, randomBetween(55, 130));
      } else {
        timeoutId = setTimeout(deleteStep, 1400);
      }
    }

    function deleteStep() {
      if (cancelled) return;
      setText((current) => {
        const next = current.slice(0, -1);
        if (next.length > 0) {
          timeoutId = setTimeout(deleteStep, randomBetween(28, 55));
        } else {
          timeoutId = setTimeout(() => {
            if (!cancelled) setWordIndex((current) => (current + 1) % words.length);
          }, 350);
        }
        return next;
      });
    }

    timeoutId = setTimeout(typeStep, 400);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `words` is a module-level constant
  }, [wordIndex]);

  return text;
}

export default function LandingHero({
  heading = "Selamat datang di GraduMate",
  description = "Mulai Jelajahi peluang karir yang kamu mau disini!",
  searchPlaceholder = "Cari posisi kerja yang kamu mau",
  quote = '"Hal-hal besar dimulai dari hal yang kecil"',
  quoteAttribution = "Anonim",
  onSearch,
  className = "",
}: {
  heading?: string;
  description?: string;
  searchPlaceholder?: string;
  quote?: string;
  quoteAttribution?: string;
  onSearch?: (query: string) => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const typedExample = useTypewriter(SEARCH_EXAMPLES);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(query.trim());
  }

  const showExampleHint = query.length === 0;

  return (
    <div className={`overflow-hidden rounded-xl border border-[#d1d5db] bg-white ${className}`}>
      <div className="flex flex-col lg:flex-row">
        <div className="flex flex-1 flex-col p-6 pb-4 sm:p-8 sm:pb-6 lg:p-12 lg:pb-8 lg:pr-10">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-balance font-[family-name:var(--font-plus-jakarta)] text-[36px] leading-[1.2] font-extrabold text-[#0A66C2] sm:text-[48px] lg:text-[52px]"
          >
            Selamat datang di{" "}
            <Logo className="inline-block align-middle -mt-[0.15em]" height="clamp(56px, 9vw, 96px)" />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="mt-4 max-w-[540px] text-[24px] leading-[1.3] font-medium text-[#0A66C2] sm:text-[28px] lg:mt-6 lg:text-[30px]"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="mt-8"
          >
            <LandingCategoryPills />
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            onSubmit={handleSubmit}
            className="mt-4 max-w-lg"
          >
            <motion.div
              animate={{
                boxShadow: isFocused
                  ? "0 0 0 4px rgba(12,127,242,0.14), 0 8px 24px rgba(12,127,242,0.25)"
                  : "0 0 0 0px rgba(12,127,242,0)",
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-white py-1.5 pr-1.5 pl-5 transition-colors focus-within:border-[#0C7FF2]"
            >
              <SearchIcon className="h-5 w-5 shrink-0 text-[#9aa1a9]" />
              <div className="relative w-full min-w-0">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  aria-label={searchPlaceholder}
                  className="w-full min-w-0 bg-transparent py-2 text-[15px] text-[#12161c] outline-none"
                />
                {showExampleHint ? (
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-1 text-[15px] text-[#9aa1a9]">
                    <span>Cari</span>
                    <span className="font-semibold text-[#0C7FF2]">
                      {typedExample}
                      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-[#0C7FF2]" />
                    </span>
                  </div>
                ) : null}
              </div>
              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-full bg-[#0C7FF2] px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0a6cd1]"
              >
                Telusuri
                <SearchIcon className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.form>

          <div className="mt-16 pt-12 lg:mt-auto lg:pt-24">
            <TrustedBy />
          </div>
        </div>

        <div
          className="relative flex w-full flex-col gap-6 rounded-b-xl p-8 sm:p-10 lg:w-[380px] lg:shrink-0 lg:rounded-r-xl lg:rounded-b-none"
          style={{ backgroundColor: "#25a4fc" }}
        >
          {/* Faint patterned background can be added here if available */}
          <blockquote className="relative z-10 text-balance font-[family-name:var(--font-plus-jakarta)] text-[28px] leading-[1.3] font-bold text-white sm:text-[34px]">
            [STC] &quot;Hal - hal besar dimulai dari hal yang kecil&quot;{" "}
            <span className="mt-3 block text-[22px] font-medium">&mdash; Anonim</span>
          </blockquote>

          {/* Decorative illustration only — hidden below lg since it just eats
              vertical space in the stacked mobile/tablet layout. */}
          <div className="relative mt-8 hidden flex-1 items-end justify-center lg:static lg:flex">
            <div className="lg:absolute lg:right-[-60px] lg:bottom-0 lg:w-[100%] lg:max-w-[350px]">
              <Image
                src="/images/orangsantai.png"
                alt="Orang Santai"
                width={1180}
                height={1180}
                className="h-auto w-full max-w-[280px] object-contain drop-shadow-xl lg:max-w-none"
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                  maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
