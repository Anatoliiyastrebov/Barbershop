import { useMemo, useState } from "react";

const MONTHS_DE = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
] as const;

type Labels = {
  day: string;
  month: string;
  year: string;
  choose: string;
};

type Props = {
  name: string;
  labels: Labels;
  minDateIso: string;
  hasError?: boolean;
  onInteract?: () => void;
};

function daysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

export function DateField({ name, labels, minDateIso, hasError, onInteract }: Props) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const min = useMemo(() => new Date(minDateIso + "T00:00:00"), [minDateIso]);

  const years = useMemo(() => {
    const y = min.getFullYear();
    return [y, y + 1];
  }, [min]);

  const maxDay = useMemo(() => {
    if (!month || !year) return 31;
    return daysInMonth(Number(month), Number(year));
  }, [month, year]);

  const isoValue = useMemo(() => {
    if (!day || !month || !year) return "";
    const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    const parsed = new Date(iso + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return "";
    if (parsed < min) return "";
    return iso;
  }, [day, month, year, min]);

  const dayOptions = Array.from({ length: maxDay }, (_, i) => i + 1);

  return (
    <div className={`date-field${hasError ? " date-field--error" : ""}`}>
      <input type="hidden" name={name} value={isoValue} />

      <div className="date-field__group">
        <label htmlFor={`${name}-day`} className="date-field__label">
          {labels.day}
        </label>
        <select
          id={`${name}-day`}
          value={day}
          onChange={(e) => {
            setDay(e.target.value);
            onInteract?.();
          }}
          aria-label={`${labels.day} — ${labels.choose}`}
        >
          <option value="">{labels.choose}</option>
          {dayOptions.map((d) => (
            <option key={d} value={String(d)}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="date-field__group">
        <label htmlFor={`${name}-month`} className="date-field__label">
          {labels.month}
        </label>
        <select
          id={`${name}-month`}
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            if (day && Number(day) > daysInMonth(Number(e.target.value), Number(year || min.getFullYear()))) {
              setDay("");
            }
            onInteract?.();
          }}
          aria-label={`${labels.month} — ${labels.choose}`}
        >
          <option value="">{labels.choose}</option>
          {MONTHS_DE.map((label, i) => (
            <option key={label} value={String(i + 1)}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="date-field__group">
        <label htmlFor={`${name}-year`} className="date-field__label">
          {labels.year}
        </label>
        <select
          id={`${name}-year`}
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            onInteract?.();
          }}
          aria-label={`${labels.year} — ${labels.choose}`}
        >
          <option value="">{labels.choose}</option>
          {years.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
