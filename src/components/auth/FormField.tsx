import type { InputHTMLAttributes, ReactNode } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  endAdornment?: ReactNode;
};

export default function FormField({ label, id, endAdornment, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold text-[#374151]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className={`w-full rounded-[10px] border-[1.5px] border-[#d1d5db] bg-[#f9fafb] px-4 py-[13px] text-[14.5px] leading-tight text-[#12161c] outline-none transition-colors placeholder:text-[#9aa1a9] focus:border-[#0e7490] ${endAdornment ? "pr-11" : ""}`}
          {...inputProps}
        />
        {endAdornment ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">{endAdornment}</div>
        ) : null}
      </div>
    </div>
  );
}
