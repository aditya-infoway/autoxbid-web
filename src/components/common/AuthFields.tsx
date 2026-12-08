import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const labelClass = "text-sm font-semibold text-brand-950";

export function AuthFieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return <span id={name + "-error"} className="block text-xs leading-relaxed font-medium text-red-700" role="alert">{message}</span>;
}

export function AuthSelect({ name, label, value, options, error, onChange }: {
  name: string;
  label: string;
  value: string;
  options: string[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid min-w-0 content-start gap-1.5">
      <span id={name + "-label"} className={labelClass}>{label}</span>
      <Listbox value={value} onChange={onChange}>
        <ListboxButton
          id={name}
          aria-labelledby={name + "-label " + name + "-value"}
          aria-describedby={error ? name + "-error" : undefined}
          aria-invalid={Boolean(error)}
          className={cn("auth-input", "flex items-center justify-between gap-2 text-left")}
        >
          <span id={name + "-value"} className={cn("min-w-0", !value && "text-slate-500")}>{value || "Select " + label.toLowerCase()}</span>
          <ChevronDown className="size-4 shrink-0 text-brand-700" aria-hidden="true" />
        </ListboxButton>
        <ListboxOptions anchor="bottom start" modal={false} className="z-50 w-(--button-width) max-h-60 overflow-auto rounded-xl border border-brand-100 bg-white p-1.5 shadow-lg [--anchor-gap:0.375rem] [--anchor-padding:0.75rem]">
          {options.map((option) => (
            <ListboxOption key={option} value={option} className="group flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm text-slate-800 data-focus:bg-brand-50 data-selected:font-semibold data-selected:text-brand-800">
              {option}
              <Check className="invisible size-4 shrink-0 group-data-selected:visible" aria-hidden="true" />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
      <AuthFieldError name={name} message={error} />
    </div>
  );
}
