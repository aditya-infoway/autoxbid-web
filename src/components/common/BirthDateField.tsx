import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import DatePicker from "react-datepicker";
import { cn } from "@/lib/utils";
import { AuthFieldError } from "./AuthFields";
import "./BirthDateField.css";

const monthFormat = new Intl.DateTimeFormat("en-IN", { month: "short" });
const months = Array.from({ length: 12 }, (_, month) => monthFormat.format(new Date(2000, month)));
const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export default function BirthDateField({ value, onChange, error }: {
  value?: Date;
  onChange: (date: Date) => void;
  error?: string;
}) {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const minDate = new Date(currentYear - 120, 0, 1);
  const label = value ? dateFormat.format(value) : "Select date of birth";

  return (
    <div className="grid min-w-0 content-start gap-1.5">
      <span id="birthDate-label" className="text-sm font-semibold text-brand-950">Date of birth</span>
      <Popover>
        {({ close }) => (
          <>
            <PopoverButton
              id="birthDate"
              aria-labelledby="birthDate-label birthDate-value"
              aria-describedby={"birthDate-hint" + (error ? " birthDate-error" : "")}
              aria-invalid={Boolean(error)}
              className="auth-input flex items-center justify-between gap-2 text-left"
            >
              <span id="birthDate-value" className={cn(!value && "text-slate-500")}>{label}</span>
              <CalendarDays className="size-4 shrink-0 text-brand-700" aria-hidden="true" />
            </PopoverButton>
            <PopoverPanel
              focus
              anchor="bottom start"
              className="z-50 w-[19rem] max-w-[calc(100vw-1.5rem)] overflow-auto rounded-2xl border border-brand-100 bg-white p-3 shadow-xl [--anchor-gap:0.375rem] [--anchor-padding:0.75rem]"
            >
              <DatePicker
                inline
                calendarClassName="birth-calendar"
                minDate={minDate}
                maxDate={today}
                openToDate={value ?? new Date(currentYear - 25, currentMonth)}
                selected={value}
                formatWeekDay={(day) => day.slice(0, 3)}
                onChange={(date: Date | null) => {
                  if (!date) return;
                  onChange(date);
                  close();
                }}
                renderCustomHeader={({ date, changeMonth, changeYear, decreaseMonth, increaseMonth, prevMonthButtonDisabled, nextMonthButtonDisabled }) => (
                  <div className="mb-2 grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-1.5 text-sm">
                    <button type="button" onClick={decreaseMonth} disabled={prevMonthButtonDisabled} aria-label="Previous month" className="grid size-9 place-items-center rounded-lg text-brand-700 hover:bg-brand-50 disabled:opacity-35">
                      <ChevronLeft className="size-4" aria-hidden="true" />
                    </button>
                    <select
                      aria-label="Month"
                      value={date.getMonth()}
                      onChange={(event) => changeMonth(Number(event.target.value))}
                      className="h-9 min-w-0 rounded-lg border border-slate-300 bg-white px-1.5 font-medium text-brand-950"
                    >
                      {months.map((month, index) => (
                        <option key={month} value={index} disabled={date.getFullYear() === currentYear && index > currentMonth}>{month}</option>
                      ))}
                    </select>
                    <select
                      aria-label="Year"
                      value={date.getFullYear()}
                      onChange={(event) => {
                        const year = Number(event.target.value);
                        changeYear(year);
                        if (year === currentYear && date.getMonth() > currentMonth) changeMonth(currentMonth);
                      }}
                      className="h-9 min-w-0 rounded-lg border border-slate-300 bg-white px-1.5 font-medium text-brand-950"
                    >
                      {Array.from({ length: 121 }, (_, offset) => {
                        const year = currentYear - offset;
                        return <option key={year} value={year}>{year}</option>;
                      })}
                    </select>
                    <button type="button" onClick={increaseMonth} disabled={nextMonthButtonDisabled} aria-label="Next month" className="grid size-9 place-items-center rounded-lg text-brand-700 hover:bg-brand-50 disabled:opacity-35">
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              />
            </PopoverPanel>
          </>
        )}
      </Popover>
      <p id="birthDate-hint" className="text-xs text-slate-600">Minimum age to register is 18 years.</p>
      <AuthFieldError name="birthDate" message={error} />
    </div>
  );
}
