import { useState } from "react";
import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions, Label } from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";

type SearchableFilterProps = {
  name: string;
  label: string;
  placeholder: string;
  options: string[];
  defaultValue: string;
  required?: boolean;
};

export default function SearchableFilter({ name, label, placeholder, options, defaultValue, required = false }: SearchableFilterProps) {
  const [selected, setSelected] = useState(options.includes(defaultValue) ? defaultValue : "");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matches = options.filter((option) => option.toLowerCase().includes(normalizedQuery));

  return (
    <Combobox as="div" className="min-w-0" immediate value={selected} onChange={(value) => setSelected(value ?? "")} onClose={() => setQuery("")}>
      <Label className="block text-xs font-semibold text-slate-700">{label}</Label>
      <input type="hidden" name={name} value={selected} />
      <div className="relative mt-1.5">
        <ComboboxInput
          id={`${name}-search`}
          aria-required={required}
          placeholder={placeholder}
          autoComplete="off"
          displayValue={(value: string) => value}
          onChange={(event) => setQuery(event.target.value)}
          className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 pr-8 text-sm text-slate-900 placeholder:text-slate-600 hover:border-brand-400 focus:border-brand-500 sm:px-3 sm:pr-9"
        />
        <ComboboxButton aria-label={`Show ${label.toLowerCase()} options`} className="absolute inset-y-0 right-0 grid w-8 place-items-center rounded-r-lg text-brand-600 hover:bg-brand-100 sm:w-9">
          <ChevronDown aria-hidden="true" className="size-4" />
        </ComboboxButton>
      </div>
      <ComboboxOptions anchor="bottom start" transition className="z-50 max-h-56 w-(--input-width) max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-xl border border-brand-100 bg-white p-1 text-sm text-slate-800 shadow-xl outline-none [--anchor-gap:6px] [--anchor-padding:12px] motion-safe:transition-opacity data-closed:opacity-0">
        {!required && !normalizedQuery && <ComboboxOption value="" className="cursor-pointer rounded-lg px-2.5 py-2 data-focus:bg-brand-50">{placeholder}</ComboboxOption>}
        {matches.map((option) => (
          <ComboboxOption key={option} value={option} className="group flex cursor-pointer items-center justify-between gap-1.5 rounded-lg px-2.5 py-2 data-focus:bg-brand-50 data-selected:font-semibold data-selected:text-brand-700">
            {option}<Check aria-hidden="true" className="size-3.5 shrink-0 opacity-0 group-data-selected:opacity-100" />
          </ComboboxOption>
        ))}
        {matches.length === 0 && <div className="px-2.5 py-2 text-xs text-slate-500">No matches</div>}
      </ComboboxOptions>
    </Combobox>
  );
}
