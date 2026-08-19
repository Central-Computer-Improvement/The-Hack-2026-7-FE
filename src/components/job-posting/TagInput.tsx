"use client";

import { useState, KeyboardEvent } from "react";

interface TagInputProps {
    label: string;
    description?: string;
    addLabel: string;
    values: string[];
    onChange: (values: string[]) => void;
    placeholder?: string;
}

export default function TagInput({
    label,
    description,
    addLabel,
    values,
    onChange,
    placeholder = "Ketik lalu tekan Enter",
}: TagInputProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [draft, setDraft] = useState("");

    function commitDraft() {
        const trimmed = draft.trim();
        if (trimmed && !values.includes(trimmed)) {
            onChange([...values, trimmed]);
        }
        setDraft("");
    }

    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter") {
            e.preventDefault();
            commitDraft();
        }
        if (e.key === "Escape") {
            setIsAdding(false);
            setDraft("");
        }
    }

    function removeTag(tag: string) {
        onChange(values.filter((v) => v !== tag));
    }

    return (
        <div>
            <h3 className="text-sm font-semibold text-[#0A66C2]">{label}</h3>
            {description && <p className="mt-1 text-sm text-[#667085] mb-3">{description}</p>}

            {values.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                    {values.map((tag) => (
                        <span
                            key={tag}
                            className="flex items-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white px-3 py-1.5 text-xs font-semibold text-[#374151] shadow-sm"
                        >
                            {tag}
                            <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-1 text-[#9ca3af] transition-colors hover:text-[#0A66C2]"
                                aria-label={`Hapus ${tag}`}
                            >
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </span>
                    ))}
                </div>
            )}

            <div>
                {isAdding ? (
                    <input
                        autoFocus
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={() => {
                            commitDraft();
                            setIsAdding(false);
                        }}
                        placeholder={placeholder}
                        className="w-full max-w-sm rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-2.5 text-sm text-[#12161c] outline-none transition-all focus:border-[#0A66C2] focus:bg-white focus:ring-1 focus:ring-[#0A66C2] placeholder:text-[#9ca3af]"
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setIsAdding(true)}
                        className="inline-flex items-center gap-1.5 cursor-pointer text-sm font-semibold text-[#4b5563] transition-colors hover:text-[#0A66C2]"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        {addLabel}
                    </button>
                )}
            </div>
        </div>
    );
}