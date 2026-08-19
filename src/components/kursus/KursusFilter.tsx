"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SearchIcon, ChevronDownIcon } from "../layout/icons";
import {
  ALL_CATEGORY,
  ALL_DURATION,
  ALL_FORMAT,
  CATEGORY_OPTIONS,
  DURATION_OPTIONS,
  FORMAT_OPTIONS,
  type CourseFilters,
} from "./coursesData";

type FilterKey = "category" | "format" | "duration";

const FIELD_CONFIG: Record<FilterKey, { pillLabel: string; addLabel: string; options: string[]; allValue: string }> = {
  category: { pillLabel: "Kategori:", addLabel: "Kategori", options: CATEGORY_OPTIONS, allValue: ALL_CATEGORY },
  format: { pillLabel: "Format:", addLabel: "Format", options: FORMAT_OPTIONS, allValue: ALL_FORMAT },
  duration: { pillLabel: "Durasi:", addLabel: "Durasi", options: DURATION_OPTIONS, allValue: ALL_DURATION },
};

const FIELD_ORDER: FilterKey[] = ["category", "format", "duration"];

/**
 * Course-listing filter bar. Same look and behavior as `lowongan/JobFilterBar`
 * — a "+" button adds filter pills one at a time, each opens a dropdown of
 * options. "category" is special (see comment below) so it stays in sync
 * with the Navbar dropdown and the sticky `CategoryFilterBar` tabs above it.
 */
export default function KursusFilter({
  filters,
  onChange,
}: {
  filters: CourseFilters;
  onChange: (next: CourseFilters) => void;
}) {
  // No filter pills shown by default — only the "+" button and search box.
  // Pills get added one at a time via "+", so the bar doesn't dump every
  // filter dimension on the user up front. `manualActiveKeys` tracks that
  // manual toggling; `activeKeys` below folds in "category" automatically
  // whenever it's set to something other than "Semua Kategori" — that field
  // is also driven from outside this component (the Navbar's "Belajar
  // Kursus" dropdown and the sticky CategoryFilterBar tabs), so its pill
  // needs to appear/disappear on its own to match, computed at render time
  // rather than synced via an effect.
  const [manualActiveKeys, setManualActiveKeys] = useState<FilterKey[]>([]);
  const activeKeys =
    filters.category !== ALL_CATEGORY && !manualActiveKeys.includes("category")
      ? [...manualActiveKeys, "category"]
      : manualActiveKeys;
  const [openKey, setOpenKey] = useState<FilterKey | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openKey && !addOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenKey(null);
        setAddOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenKey(null);
        setAddOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openKey, addOpen]);

  function addFilter(key: FilterKey) {
    setManualActiveKeys((current) => (current.includes(key) ? current : [...current, key]));
    setAddOpen(false);
    setOpenKey(key);
  }

  function removeFilter(key: FilterKey) {
    setManualActiveKeys((current) => current.filter((activeKey) => activeKey !== key));
    onChange({ ...filters, [key]: FIELD_CONFIG[key].allValue });
    setOpenKey((current) => (current === key ? null : current));
  }

  const availableToAdd = FIELD_ORDER.filter((key) => !activeKeys.includes(key));

  return (
    <div ref={rootRef} className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Plus Button — pick which filter to add. Morphs from the round
            trigger into the menu panel (same shared layoutId, only one of
            the two is ever mounted) instead of a panel just fading in next
            to it — a small "Dynamic Island"-style shape transition. */}
        <div className="relative h-[38px] w-[38px]">
          <AnimatePresence initial={false}>
            {!addOpen ? (
              <motion.button
                key="trigger"
                layoutId="add-filter-shape"
                type="button"
                aria-label="Tambah filter"
                title="Tambah filter"
                aria-expanded={false}
                aria-haspopup="menu"
                onClick={() => setAddOpen(true)}
                transition={{ type: "spring", bounce: 0.28, duration: 0.4 }}
                className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[#a6a6a6] text-[#a6a6a6] transition-colors hover:bg-gray-50"
              >
                <span className="text-xl leading-none">+</span>
              </motion.button>
            ) : (
              <motion.div
                key="panel"
                layoutId="add-filter-shape"
                role="menu"
                transition={{ type: "spring", bounce: 0.28, duration: 0.4 }}
                className="absolute top-0 left-0 z-20 w-[200px] overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white py-1.5 shadow-lg shadow-black/5"
              >
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.15 }}>
                  {availableToAdd.length === 0 ? (
                    <p className="px-4 py-2.5 text-[13px] whitespace-nowrap text-[#9ca3af]">
                      Semua filter sudah ditambahkan
                    </p>
                  ) : (
                    availableToAdd.map((key) => (
                      <button
                        key={key}
                        type="button"
                        role="menuitem"
                        onClick={() => addFilter(key)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13.5px] whitespace-nowrap text-[#374151] transition-colors hover:bg-[#f3f4f6]"
                      >
                        <span>{FIELD_CONFIG[key].addLabel}</span>
                        <span className="text-[15px] leading-none text-[#9ca3af]">+</span>
                      </button>
                    ))
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Pills — only the ones added via "+" (or auto-added for category) */}
        <AnimatePresence initial={false} mode="popLayout">
          {FIELD_ORDER.filter((key) => activeKeys.includes(key)).map((key) => {
          const config = FIELD_CONFIG[key];
          const isOpen = openKey === key;
          return (
            <motion.div
              key={key}
              layout="position"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12, ease: "easeIn" } }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.35 }}
              className="relative flex h-[38px] items-center gap-1 rounded-full bg-[#38bdf8] py-0 pr-2 pl-4 text-[12px] leading-[15px] font-semibold text-[#fafafa]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                onClick={() => setOpenKey((current) => (current === key ? null : key))}
                className="flex items-center gap-1"
              >
                <span className="text-[#0c79e6]">{config.pillLabel}</span>
                <span>{filters[key]}</span>
                <ChevronDownIcon
                  className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <button
                type="button"
                onClick={() => removeFilter(key)}
                aria-label={`Hapus filter ${config.addLabel}`}
                title={`Hapus filter ${config.addLabel}`}
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[13px] leading-none text-[#fafafa]/80 transition-colors hover:bg-white/20 hover:text-[#fafafa]"
              >
                ×
              </button>

              <AnimatePresence>
                {isOpen ? (
                  <motion.div
                    role="listbox"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12, ease: "easeIn" } }}
                    transition={{ type: "spring", bounce: 0.28, duration: 0.4 }}
                    style={{ transformOrigin: "top left" }}
                    className="absolute top-[calc(100%+8px)] left-0 z-20 min-w-[220px] rounded-[14px] border border-[#e5e7eb] bg-white p-1.5 text-left font-normal shadow-lg shadow-black/5"
                  >
                    {config.options.map((option) => {
                      const isSelected = option === filters[key];
                      return (
                        <button
                          key={option}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            onChange({ ...filters, [key]: option });
                            setOpenKey(null);
                          }}
                          className={`block w-full rounded-[8px] px-3 py-2 text-left text-[13.5px] transition-colors ${
                            isSelected
                              ? "bg-[#e0f2fe] font-semibold text-[#0C7FF2]"
                              : "text-[#374151] hover:bg-[#f3f4f6]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
          })}
        </AnimatePresence>
      </div>

      {/* Search Input */}
      <div className="flex h-[38px] w-full shrink-0 items-center gap-1 rounded-full border border-[#e0e0e0] bg-white px-3 lg:w-[220px]">
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
          placeholder="Cari Judul"
          aria-label="Cari judul kursus"
          className="w-full min-w-0 bg-transparent text-[12px] leading-[15px] text-[#374151] outline-none placeholder:text-[#a6a6a6]"
        />
        <SearchIcon className="h-5 w-5 shrink-0 text-[#e0e0e0]" />
      </div>
    </div>
  );
}
