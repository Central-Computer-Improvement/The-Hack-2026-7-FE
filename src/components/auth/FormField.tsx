import type { InputHTMLAttributes } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function FormField({ label, id, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold tracking-wide text-[#374151]">
        {label}
      </label>
      <input
        id={id}
        className="rounded-[10px] border-[1.5px] border-[#e5e7eb] bg-[#f9fafb] px-4 py-[13px] text-[14.5px] leading-tight text-[#12161c] outline-none transition-colors placeholder:text-[#9aa1a9] focus:border-[#0e7490]"
        {...inputProps}
      />
    </div>
  );
}
