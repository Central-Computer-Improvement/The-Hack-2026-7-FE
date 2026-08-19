"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownIcon } from "./icons";

export type NavDropdownItem = {
  label: string;
  /** Either this or `onClick` — `href` navigates, `onClick` runs a handler instead (e.g. picking a category filter in place). */
  href?: string;
  onClick?: () => void;
};

export default function NavDropdown({
  label,
  items,
  active = false,
}: {
  label: string;
  items: NavDropdownItem[];
  /** True while the visitor is already on this dropdown's own page (e.g. "Belajar Kursus" on `/kursus`) — shown as a plain blue label, no gray pill, distinct from the open/hover states below. */
  active?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[14px] font-medium whitespace-nowrap transition-all duration-150 hover:scale-[1.03] hover:bg-[#f3f4f6] hover:text-[#0A66C2] active:scale-95 ${
          open ? "bg-[#f3f4f6] text-[#0A66C2]" : active ? "text-[#0A66C2]" : "text-[#333333]"
        }`}
      >
        {label}
        <ChevronDownIcon
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute top-[calc(100%+8px)] left-0 z-50 min-w-[200px] origin-top rounded-[12px] border border-[#e5e7eb] bg-white p-1.5 shadow-lg shadow-black/5"
          >
            {items.map((item) =>
              item.onClick ? (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                  }}
                  className="block w-full rounded-[8px] px-3 py-2 text-left text-[13.5px] font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href ?? "#"}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="block rounded-[8px] px-3 py-2 text-[13.5px] font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6] hover:text-[#0C7FF2]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
