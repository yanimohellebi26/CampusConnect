import type { ReactNode } from 'react';
import { Search } from 'lucide-react';

/** Colonne de filtres, la même sur toutes les listes. Sur téléphone, les choix passent en ligne. */
export function FilterForm({ children }: { children: ReactNode }) {
  return (
    <form className="filter" role="search" onSubmit={(event) => event.preventDefault()}>
      {children}
    </form>
  );
}

export function SearchBox({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="filter__search">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

/** Un choix parmi quelques-uns ; `count` annonce combien de lignes resteraient. */
export function Choices({
  legend,
  name,
  all,
  options,
  value,
  onChange,
  count,
}: {
  legend: string;
  name: string;
  all: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  count: (option: string) => number;
}) {
  return (
    <fieldset className="filter__types">
      <legend>{legend}</legend>
      {['', ...options].map((option) => (
        <label key={option}>
          <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} />
          <span>{option || all}</span>
          <span className="filter__count" aria-hidden="true">
            {count(option)}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export function SelectFilter({
  label,
  all,
  options,
  value,
  onChange,
}: {
  label: string;
  all: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="filter__select">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{all}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
